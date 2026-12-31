import { describe, expect, it } from "vitest";
import { customerSchema, staffSchema } from "../lib/validation/user";

const base = { firstName: "Ana", lastName: "Paz", nationalId: "", phone: "", birthDate: "", password: "" };

describe("usuarios", () => {
  it("guarda los opcionales vacíos como null y no cambia la contraseña", () => {
    expect(customerSchema.parse({ ...base, email: "" })).toMatchObject({
      email: null,
      nationalId: null,
      phone: null,
      birthDate: null,
      password: undefined,
    });
  });

  it("descarta un rol enviado al crear un cliente", () => {
    expect(customerSchema.parse({ ...base, email: "", role: "ADMIN" })).not.toHaveProperty("role");
  });

  it("el personal necesita correo y un rol de personal", () => {
    expect(staffSchema.safeParse({ ...base, email: "", role: "CASHIER" }).success).toBe(false);
    expect(staffSchema.safeParse({ ...base, email: "a@example.com", role: "CUSTOMER" }).success).toBe(false);
    expect(staffSchema.safeParse({ ...base, email: "a@example.com", role: "CASHIER" }).success).toBe(true);
  });

  it.each([
    { birthDate: "2999-01-01" },
    { birthDate: "2001-02-30" },
    { phone: "abc" },
    { nationalId: "1" },
    { password: "corta" },
  ])("rechaza %o", (change) => {
    expect(customerSchema.safeParse({ ...base, email: "", ...change }).success).toBe(false);
  });
});
