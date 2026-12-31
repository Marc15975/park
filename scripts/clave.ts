// Pone o cambia la contraseña de un usuario: pnpm usuario:clave correo@ejemplo.com
import "dotenv/config";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { cifrarPassword } from "../lib/auth/password";
import { password as esquemaPassword } from "../lib/validacion/auth";

/** Pregunta sin mostrar lo que se escribe. */
function preguntarOculto(pregunta: string) {
  process.stdout.write(pregunta);
  const mudo = new Writable({ write: (_datos, _codificacion, listo) => listo() });
  const lector = createInterface({ input: process.stdin, output: mudo, terminal: true });
  return new Promise<string>((resolve) => {
    lector.question("", (respuesta) => {
      lector.close();
      process.stdout.write("\n");
      resolve(respuesta);
    });
  });
}

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) throw new Error("Uso: pnpm usuario:clave correo@ejemplo.com");
  if (!process.stdin.isTTY) throw new Error("Ejecútalo en una terminal interactiva");
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Falta la variable de entorno DATABASE_URL");

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  try {
    const usuario = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (!usuario) throw new Error(`No existe un usuario con el correo ${email}`);

    const nueva = esquemaPassword.safeParse(await preguntarOculto("Contraseña nueva: "));
    if (!nueva.success) throw new Error(nueva.error.issues[0].message);
    if ((await preguntarOculto("Repítela: ")) !== nueva.data) {
      throw new Error("Las contraseñas no coinciden");
    }

    await db.$transaction([
      db.user.update({
        where: { id: usuario.id },
        data: { passwordHash: await cifrarPassword(nueva.data) },
      }),
      db.session.deleteMany({ where: { usuarioId: usuario.id } }),
    ]);
    console.log("Contraseña actualizada.");
  } finally {
    await db.$disconnect();
  }
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
