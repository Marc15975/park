import "server-only";
import { requireAccess } from "@/lib/auth/dal";
import { db } from "@/lib/db";

const LIMIT = 100;
const fullName = (user: { firstName: string; lastName: string | null }) =>
  `${user.firstName} ${user.lastName ?? ""}`.trim();

export async function listShifts() {
  await requireAccess("/dashboard/admin");
  const shifts = await db.shift.findMany({
    orderBy: [{ endDate: "desc" }, { startDate: "desc" }],
    take: LIMIT,
    include: {
      user: { select: { firstName: true, lastName: true } },
      service: { select: { name: true } },
    },
  });
  return shifts.map((shift) => ({
    id: shift.id,
    userId: shift.userId,
    userName: fullName(shift.user),
    serviceId: shift.serviceId,
    serviceName: shift.service.name,
    startDate: shift.startDate.toISOString().slice(0, 10),
    endDate: shift.endDate.toISOString().slice(0, 10),
  }));
}

/** Personal activo y servicios activos que se pueden asignar. */
export async function getShiftOptions() {
  await requireAccess("/dashboard/admin");
  const [staff, services] = await Promise.all([
    db.user.findMany({
      where: { role: { in: ["ADMIN", "CASHIER"] }, active: true },
      orderBy: [{ firstName: "asc" }, { lastName: "asc" }],
      select: { id: true, firstName: true, lastName: true },
    }),
    db.service.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);
  return { staff: staff.map((user) => ({ id: user.id, name: fullName(user) })), services };
}
