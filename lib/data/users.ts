import "server-only";
import { requireAccess, requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";

// Nunca se selecciona `passwordHash` para la interfaz.
const person = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  nationalId: true,
  phone: true,
  birthDate: true,
  role: true,
  active: true,
} as const;

type Row = { lastName: string | null; birthDate: Date | null };

const toView = <T extends Row>(user: T) => ({
  ...user,
  lastName: user.lastName ?? "",
  birthDate: user.birthDate?.toISOString().slice(0, 10) ?? null,
});

export async function listStaff() {
  const me = await requireAccess("/dashboard/admin");
  const users = await db.user.findMany({
    where: { role: { in: ["ADMIN", "CASHIER"] } },
    orderBy: [{ active: "desc" }, { firstName: "asc" }],
    select: person,
  });
  return { myId: me.id, users: users.map(toView) };
}

export async function listCustomers() {
  const me = await requireAccess("/dashboard/cashier");
  const users = await db.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: [{ active: "desc" }, { firstName: "asc" }],
    select: person,
  });
  return { isAdmin: me.role === "ADMIN", users: users.map(toView) };
}

export async function getProfile() {
  const me = await requireUser();
  const user = await db.user.findUniqueOrThrow({ where: { id: me.id }, select: person });
  return toView(user);
}
