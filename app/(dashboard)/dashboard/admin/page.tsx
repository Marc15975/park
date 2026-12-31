import { requireAccess } from "@/lib/auth/dal";

export default async function AdminPage() {
  await requireAccess("/dashboard/admin");
  return (
    <>
      <h1 className="text-2xl font-semibold">Administración</h1>
      <p className="mt-2">Aquí irán las categorías, los servicios y los usuarios.</p>
    </>
  );
}
