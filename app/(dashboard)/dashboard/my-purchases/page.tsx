import { requireAccess } from "@/lib/auth/dal";

export default async function MyPurchasesPage() {
  await requireAccess("/dashboard/my-purchases");
  return (
    <>
      <h1 className="text-2xl font-semibold">Mis compras</h1>
      <p className="mt-2">Aquí aparecerán tus compras y comprobantes.</p>
    </>
  );
}
