import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateTime, formatSaleNumber } from "@/lib/format";

type Sale = { number: number; date: Date; customerName: string; total: string };

export function SalesTable({ sales, showCustomer = false }: { sales: Sale[]; showCustomer?: boolean }) {
  return (
    <Table className="mt-6">
      <TableHeader>
        <TableRow>
          <TableHead>N.º</TableHead>
          <TableHead>Fecha</TableHead>
          {showCustomer && <TableHead>Cliente</TableHead>}
          <TableHead className="text-right">Total (Bs)</TableHead>
          <TableHead>Comprobante</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sales.map((sale) => (
          <TableRow key={sale.number}>
            <TableCell className="tabular-nums">{formatSaleNumber(sale.number)}</TableCell>
            <TableCell>{formatDateTime(sale.date)}</TableCell>
            {showCustomer && <TableCell>{sale.customerName}</TableCell>}
            <TableCell className="text-right tabular-nums">{sale.total}</TableCell>
            <TableCell>
              <Link href={`/dashboard/receipts/${sale.number}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                Ver
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
