import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../lib/auth/password";
import { canAccess, sectionsFor } from "../lib/auth/roles";
import { loginSchema, registerSchema } from "../lib/validation/auth";

describe("contraseñas", () => {
  it("verifica la correcta y rechaza otra", async () => {
    const hash = await hashPassword("clave-de-prueba");
    expect(hash).not.toContain("clave-de-prueba");
    expect(await verifyPassword("clave-de-prueba", hash)).toBe(true);
    expect(await verifyPassword("otra-clave", hash)).toBe(false);
  });

  it("usa una sal distinta cada vez", async () => {
    expect(await hashPassword("igual1234")).not.toBe(await hashPassword("igual1234"));
  });

  it("rechaza un hash con formato desconocido", async () => {
    expect(await verifyPassword("x", "no-es-un-hash")).toBe(false);
  });
});

describe("permisos", () => {
  it("cada rol ve solo lo suyo y el admin ve todo", () => {
    expect(sectionsFor("CUSTOMER")).toEqual(["/dashboard/my-purchases"]);
    expect(sectionsFor("CASHIER")).toEqual(["/dashboard/cashier"]);
    expect(sectionsFor("ADMIN")).toHaveLength(3);
  });

  it("rechaza accesos ajenos", () => {
    expect(canAccess("CUSTOMER", "/dashboard/cashier")).toBe(false);
    expect(canAccess("CUSTOMER", "/dashboard/admin")).toBe(false);
    expect(canAccess("CASHIER", "/dashboard/admin")).toBe(false);
  });
});

describe("validación", () => {
  const valid = {
    firstName: "María José",
    lastName: "Núñez",
    email: " Maria@Example.com ",
    password: "clave-segura",
    confirmation: "clave-segura",
  };

  it("normaliza el correo y descarta el rol enviado", () => {
    const data = registerSchema.parse({ ...valid, role: "ADMIN" });
    expect(data.email).toBe("maria@example.com");
    expect(data).not.toHaveProperty("role");
  });

  it.each([
    { firstName: "R2D2" },
    { email: "sin-arroba" },
    { password: "corta", confirmation: "corta" },
    { confirmation: "distinta-123" },
  ])("rechaza %o", (change) => {
    expect(registerSchema.safeParse({ ...valid, ...change }).success).toBe(false);
  });

  it("exige contraseña al iniciar sesión", () => {
    expect(loginSchema.safeParse({ email: "a@example.com", password: "" }).success).toBe(false);
  });
});
