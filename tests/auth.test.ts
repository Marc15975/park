import { describe, expect, it } from "vitest";
import { cifrarPassword, verificarPassword } from "../lib/auth/password";
import { puedeAcceder, seccionesDe } from "../lib/auth/roles";
import { esquemaLogin, esquemaRegistro } from "../lib/validation/auth";

describe("contraseñas", () => {
  it("verifica la correcta y rechaza otra", async () => {
    const hash = await cifrarPassword("clave-de-prueba");
    expect(hash).not.toContain("clave-de-prueba");
    expect(await verificarPassword("clave-de-prueba", hash)).toBe(true);
    expect(await verificarPassword("otra-clave", hash)).toBe(false);
  });

  it("usa una sal distinta cada vez", async () => {
    expect(await cifrarPassword("igual1234")).not.toBe(await cifrarPassword("igual1234"));
  });

  it("rechaza un hash con formato desconocido", async () => {
    expect(await verificarPassword("x", "no-es-un-hash")).toBe(false);
  });
});

describe("permisos", () => {
  it("cada rol ve solo lo suyo y el admin ve todo", () => {
    expect(seccionesDe("CLIENTE")).toEqual(["/dashboard/my-purchases"]);
    expect(seccionesDe("CAJERO")).toEqual(["/dashboard/cashier"]);
    expect(seccionesDe("ADMIN")).toHaveLength(3);
  });

  it("rechaza accesos ajenos", () => {
    expect(puedeAcceder("CLIENTE", "/dashboard/cashier")).toBe(false);
    expect(puedeAcceder("CLIENTE", "/dashboard/admin")).toBe(false);
    expect(puedeAcceder("CAJERO", "/dashboard/admin")).toBe(false);
  });
});

describe("validación", () => {
  const valido = {
    nombre: "María José",
    apellido: "Núñez",
    email: " Maria@Example.com ",
    password: "clave-segura",
    confirmacion: "clave-segura",
  };

  it("normaliza el correo y descarta el rol enviado", () => {
    const datos = esquemaRegistro.parse({ ...valido, rol: "ADMIN" });
    expect(datos.email).toBe("maria@example.com");
    expect(datos).not.toHaveProperty("rol");
  });

  it.each([
    { nombre: "R2D2" },
    { email: "sin-arroba" },
    { password: "corta", confirmacion: "corta" },
    { confirmacion: "distinta-123" },
  ])("rechaza %o", (cambio) => {
    expect(esquemaRegistro.safeParse({ ...valido, ...cambio }).success).toBe(false);
  });

  it("exige contraseña al iniciar sesión", () => {
    expect(esquemaLogin.safeParse({ email: "a@example.com", password: "" }).success).toBe(false);
  });
});
