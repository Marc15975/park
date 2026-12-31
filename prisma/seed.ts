// Datos ficticios. Se puede ejecutar varias veces sin duplicar.
// Los usuarios no tienen contraseña: se define en la fase de acceso.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient, Role } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Falta la variable de entorno DATABASE_URL");

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const usuarios = [
  { email: "admin@example.com", nombre: "Ada", apellido: "Admin", rol: Role.ADMIN },
  { email: "cajero@example.com", nombre: "Carlos", apellido: "Caja", rol: Role.CAJERO },
  { email: "cliente@example.com", nombre: "Clara", apellido: "Cliente", ci: "0000001", rol: Role.CLIENTE },
];

const catalogo = [
  {
    nombre: "Juegos mecánicos",
    servicios: [
      { nombre: "Montaña rusa", precio: "25.00" },
      { nombre: "Carrusel", precio: "10.50" },
    ],
  },
  {
    nombre: "Entradas",
    servicios: [
      { nombre: "Entrada general", precio: "30.00" },
      { nombre: "Entrada niño", precio: "15.00" },
    ],
  },
];

// Ventas de prueba: [nombre del servicio, cantidad, descuento %]
const ventas: [string, number, number][][] = [
  [["Entrada general", 2, 0], ["Carrusel", 3, 10]],
  [["Montaña rusa", 1, 0]],
];

async function main() {
  for (const usuario of usuarios) {
    await db.user.upsert({ where: { email: usuario.email }, update: {}, create: usuario });
  }

  for (const { nombre, servicios } of catalogo) {
    const categoria = await db.category.upsert({
      where: { nombre },
      update: {},
      create: { nombre },
    });
    for (const servicio of servicios) {
      await db.service.upsert({
        where: { nombre: servicio.nombre },
        update: {},
        create: { ...servicio, categoriaId: categoria.id },
      });
    }
  }

  if ((await db.sale.count()) > 0) return;

  const cajero = await db.user.findUniqueOrThrow({ where: { email: "cajero@example.com" } });
  const cliente = await db.user.findUniqueOrThrow({ where: { email: "cliente@example.com" } });

  // Todas las ventas en una transacción: o se crean todas o ninguna.
  await db.$transaction(async (tx) => {
    for (const lineas of ventas) {
      const detalles = [];
      for (const [nombre, cantidad, descuento] of lineas) {
        const servicio = await tx.service.findUniqueOrThrow({ where: { nombre } });
        const subtotal = servicio.precio
          .mul(cantidad)
          .mul(100 - descuento)
          .div(100)
          .toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);
        detalles.push({
          servicioId: servicio.id,
          servicioNombre: servicio.nombre,
          precioUnitario: servicio.precio,
          cantidad,
          descuento,
          subtotal,
        });
      }

      await tx.sale.create({
        data: {
          cajeroId: cajero.id,
          clienteId: cliente.id,
          clienteNombre: `${cliente.nombre} ${cliente.apellido}`,
          clienteCi: cliente.ci,
          total: detalles.reduce((suma, d) => suma.add(d.subtotal), new Prisma.Decimal(0)),
          detalles: { create: detalles },
        },
      });
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
