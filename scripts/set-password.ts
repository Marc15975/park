// Pone o cambia la contraseña de un usuario: pnpm user:password correo@ejemplo.com
import "dotenv/config";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { hashPassword } from "../lib/auth/password";
import { passwordSchema } from "../lib/validation/auth";

/** Pregunta sin mostrar lo que se escribe. */
function askHidden(question: string) {
  process.stdout.write(question);
  const muted = new Writable({ write: (_chunk, _encoding, done) => done() });
  const reader = createInterface({ input: process.stdin, output: muted, terminal: true });
  return new Promise<string>((resolve) => {
    reader.question("", (answer) => {
      reader.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) throw new Error("Uso: pnpm user:password correo@ejemplo.com");
  if (!process.stdin.isTTY) throw new Error("Ejecútalo en una terminal interactiva");
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Falta la variable de entorno DATABASE_URL");

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  try {
    const user = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) throw new Error(`No existe un usuario con el correo ${email}`);

    const password = passwordSchema.safeParse(await askHidden("Contraseña nueva: "));
    if (!password.success) throw new Error(password.error.issues[0].message);
    if ((await askHidden("Repítela: ")) !== password.data) {
      throw new Error("Las contraseñas no coinciden");
    }

    await db.$transaction([
      db.user.update({
        where: { id: user.id },
        data: { passwordHash: await hashPassword(password.data) },
      }),
      db.session.deleteMany({ where: { userId: user.id } }),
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
