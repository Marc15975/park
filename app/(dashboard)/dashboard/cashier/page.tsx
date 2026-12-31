import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { requireAccess } from "@/lib/auth/dal";

export default async function CashierPage() {
  await requireAccess("/dashboard/cashier");
  return (
    <>
      <h1 className="text-2xl font-semibold">Caja</h1>
      <div className="mt-4 flex gap-2">
        <Link href="/dashboard/cashier/sales" className={buttonVariants()}>
          Ventas
        </Link>
        <Link href="/dashboard/cashier/customers" className={buttonVariants({ variant: "outline" })}>
          Clientes
        </Link>
      </div>
    </>
  );
}
