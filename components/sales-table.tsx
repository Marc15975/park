import { getT } from "@/lib/i18n/server";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { formatDateTime, formatSaleNumber } from "@/lib/format";

type Sale = { number: number; date: Date; customerName: string; total: string };

export async function SalesTable({ sales, showCustomer = false }: { sales: Sale[]; showCustomer?: boolean }) {
  const t = await getT();
  return (
    <DataTable
      columns={[
        { label: "N.º", className: "tabular-nums" },
        { label: "Fecha" },
        ...(showCustomer ? [{ label: "Cliente" }] : []),
        { label: "Total (Bs)", className: "text-right tabular-nums" },
        { label: "Comprobante" },
      ]}
      rows={sales.map((sale) => ({
        id: sale.number,
        search: `${formatSaleNumber(sale.number)} ${formatDateTime(sale.date)} ${sale.customerName}`,
        cells: {
          "N.º": formatSaleNumber(sale.number),
          Fecha: formatDateTime(sale.date),
          ...(showCustomer && { Cliente: sale.customerName }),
          "Total (Bs)": sale.total,
          Comprobante: (
            <Link
              href={`/dashboard/receipts/${sale.number}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {t("Ver")}
            </Link>
          ),
        },
      }))}
    />
  );
}
