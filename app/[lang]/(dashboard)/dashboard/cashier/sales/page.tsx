import { getT } from "@/lib/i18n/server";
import Link from "next/link";
import { ModalButton } from "@/components/modals/modal-button";
import { SalesTable } from "@/components/sales-table";
import { getSaleOptions, listCashierSales } from "@/lib/data/sales";

export default async function SalesPage() {
  const t = await getT();
  const [sales, options] = await Promise.all([listCashierSales(), getSaleOptions()]);
  const ready = options.customers.length > 0 && options.services.length > 0;

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("Ventas")}</h1>
        {ready && <ModalButton modal={{ type: "sale-form", ...options }}>{t("Nueva venta")}</ModalButton>}
      </div>
      {!ready && (
        <p className="mt-6">
          {t("Para vender hace falta al menos un")}{" "}
          <Link href="/dashboard/cashier/customers" className="underline">
            {t("cliente")}
          </Link>{" "}
          {t("activo y un servicio activo.")}
        </p>
      )}
      {sales.length === 0 ? (
        <p className="mt-6">{t("Todavía no hay ventas.")}</p>
      ) : (
        <SalesTable sales={sales} showCustomer />
      )}
    </>
  );
}
