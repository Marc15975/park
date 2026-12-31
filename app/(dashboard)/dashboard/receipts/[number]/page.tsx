import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { findReceipt } from "@/lib/data/sales";
import { formatDateTime, formatSaleNumber } from "@/lib/format";

export default async function ReceiptPage({ params }: PageProps<"/dashboard/receipts/[number]">) {
  const sale = await findReceipt((await params).number);
  return (
    <>
      <h1 className="text-2xl font-semibold">Comprobante de venta N.º {formatSaleNumber(sale.number)}</h1>
      <dl className="mt-4 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Fecha</dt>
        <dd>{formatDateTime(sale.date)}</dd>
        <dt className="text-muted-foreground">Cliente</dt>
        <dd>{sale.customerName}</dd>
        <dt className="text-muted-foreground">Carnet</dt>
        <dd>{sale.customerNationalId ?? "—"}</dd>
        <dt className="text-muted-foreground">{sale.online ? "Canal" : "Atendido por"}</dt>
        <dd>{sale.online ? "En línea (pago simulado)" : sale.cashierName}</dd>
      </dl>
      <Table className="mt-6">
        <TableHeader>
          <TableRow>
            <TableHead>Servicio</TableHead>
            <TableHead className="text-right">Cantidad</TableHead>
            <TableHead className="text-right">Precio (Bs)</TableHead>
            <TableHead className="text-right">Descuento %</TableHead>
            <TableHead className="text-right">Subtotal (Bs)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sale.items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.serviceName}</TableCell>
              <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
              <TableCell className="text-right tabular-nums">{item.unitPrice}</TableCell>
              <TableCell className="text-right tabular-nums">{item.discount}</TableCell>
              <TableCell className="text-right tabular-nums">{item.subtotal}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-4 text-right text-lg font-semibold tabular-nums">Total: Bs {sale.total}</p>
      <p className="mt-2 text-xs text-muted-foreground">Documento de prueba sin valor fiscal.</p>
      {/* Enlace normal: es un archivo, no una página de la aplicación. */}
      <a href={`/dashboard/receipts/${sale.number}/pdf`} target="_blank" className={buttonVariants({ className: "mt-4" })}>
        Abrir PDF
      </a>
    </>
  );
}
