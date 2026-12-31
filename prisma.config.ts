import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Sin `env()`: así `prisma generate` funciona aunque no haya DATABASE_URL.
    url: process.env.DATABASE_URL ?? "",
  },
});
