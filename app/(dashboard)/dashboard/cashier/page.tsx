import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireAccess } from "@/lib/auth/dal";

export default async function CashierPage() {
  await requireAccess("/dashboard/cashier");
  return (
    <>
      <h1 className="text-2xl font-semibold">Caja</h1>
      <Link href="/dashboard/cashier/customers" className={buttonVariants({ variant: "outline", className: "mt-4" })}>
        Clientes
      </Link>
      <p className="mt-4 text-sm">El registro de ventas llegará en la próxima fase.</p>
    </>
  );
}
