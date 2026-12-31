import { requireUser } from "@/lib/auth/dal";

export default async function DashboardPage() {
  const user = await requireUser();
  return <h1 className="text-2xl font-semibold">Hola, {user.firstName}</h1>;
}
