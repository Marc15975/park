import { getT } from "@/lib/i18n/server";
import { SalesTable } from "@/components/sales-table";
import { listMyPurchases } from "@/lib/data/sales";

export default async function MyPurchasesPage() {
  const t = await getT();
  const sales = await listMyPurchases();
  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Mis compras")}</h1>
      {sales.length === 0 ? <p className="mt-6">{t("Todavía no tienes compras.")}</p> : <SalesTable sales={sales} />}
    </>
  );
}
