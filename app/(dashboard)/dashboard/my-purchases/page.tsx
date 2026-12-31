import { SalesTable } from "@/components/sales-table";
import { listMyPurchases } from "@/lib/data/sales";

export default async function MyPurchasesPage() {
  const sales = await listMyPurchases();
  return (
    <>
      <h1 className="text-2xl font-semibold">Mis compras</h1>
      {sales.length === 0 ? <p className="mt-6">Todavía no tienes compras.</p> : <SalesTable sales={sales} />}
    </>
  );
}
