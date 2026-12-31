// Datos ficticios. Se puede ejecutar varias veces sin duplicar.
// Las cuentas de demostración quedan con la contraseña de `lib/demo.ts`. Volver a
// ejecutarlo las restaura, aunque alguien las haya cambiado o desactivado.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient, Role } from "../generated/prisma/client";
import { hashPassword } from "../lib/auth/password";
import { DEMO_PASSWORD } from "../lib/demo";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Falta la variable de entorno DATABASE_URL");

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const users = [
  { email: "admin@example.com", firstName: "Ada", lastName: "Admin", role: Role.ADMIN },
  { email: "cajero@example.com", firstName: "Carlos", lastName: "Caja", role: Role.CASHIER },
  { email: "cliente@example.com", firstName: "Clara", lastName: "Cliente", nationalId: "0000001", role: Role.CUSTOMER },
];

const catalog = [
  {
    name: "Juegos mecánicos",
    services: [
      { name: "Montaña rusa", price: "25.00" },
      { name: "Carrusel", price: "10.50" },
    ],
  },
  {
    name: "Entradas",
    services: [
      { name: "Entrada general", price: "30.00" },
      { name: "Entrada niño", price: "15.00" },
    ],
  },
];

// Ventas de prueba: [nombre del servicio, cantidad, descuento %]
const sales: [string, number, number][][] = [
  [["Entrada general", 2, 0], ["Carrusel", 3, 10]],
  [["Montaña rusa", 1, 0]],
];

async function main() {
  for (const user of users) {
    const account = { ...user, active: true, passwordHash: await hashPassword(DEMO_PASSWORD) };
    const { id } = await db.user.upsert({ where: { email: user.email }, update: account, create: account });
    await db.session.deleteMany({ where: { userId: id } });
  }

  for (const { name, services } of catalog) {
    const category = await db.category.upsert({ where: { name }, update: {}, create: { name } });
    for (const service of services) {
      await db.service.upsert({
        where: { name: service.name },
        update: {},
        create: { ...service, categoryId: category.id },
      });
    }
  }

  if ((await db.sale.count()) > 0) return;

  const cashier = await db.user.findUniqueOrThrow({ where: { email: "cajero@example.com" } });
  const customer = await db.user.findUniqueOrThrow({ where: { email: "cliente@example.com" } });

  // Todas las ventas en una transacción: o se crean todas o ninguna.
  await db.$transaction(async (tx) => {
    for (const lines of sales) {
      const items = [];
      for (const [name, quantity, discount] of lines) {
        const service = await tx.service.findUniqueOrThrow({ where: { name } });
        const subtotal = service.price
          .mul(quantity)
          .mul(100 - discount)
          .div(100)
          .toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);
        items.push({
          serviceId: service.id,
          serviceName: service.name,
          unitPrice: service.price,
          quantity,
          discount,
          subtotal,
        });
      }

      await tx.sale.create({
        data: {
          cashierId: cashier.id,
          customerId: customer.id,
          customerName: `${customer.firstName} ${customer.lastName}`,
          customerNationalId: customer.nationalId,
          total: items.reduce((sum, item) => sum.add(item.subtotal), new Prisma.Decimal(0)),
          items: { create: items },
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
