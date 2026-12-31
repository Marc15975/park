/* eslint-disable @next/next/no-img-element -- el QR es una imagen generada en memoria. */
import { getT } from "@/lib/i18n/server";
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
import { qrDataUrl } from "@/lib/qr";

export default async function ReceiptPage({ params }: PageProps<"/[lang]/dashboard/receipts/[number]">) {
  const t = await getT();
  const sale = await findReceipt((await params).number);
  const qr = await qrDataUrl(sale.verificationUrl);
  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Comprobante de venta N.º {number}", { number: formatSaleNumber(sale.number) })}</h1>
      <dl className="mt-4 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
        <dt className="text-muted-foreground">{t("Fecha")}</dt>
        <dd>{formatDateTime(sale.date)}</dd>
        <dt className="text-muted-foreground">{t("Cliente")}</dt>
        <dd>{sale.customerName}</dd>
        <dt className="text-muted-foreground">{t("Carnet")}</dt>
        <dd>{sale.customerNationalId ?? "—"}</dd>
        <dt className="text-muted-foreground">{sale.online ? t("Canal") : t("Atendido por")}</dt>
        <dd>{sale.online ? t("En línea (pago simulado)") : sale.cashierName}</dd>
      </dl>
      <Table className="mt-6">
        <TableHeader>
          <TableRow>
            <TableHead>{t("Servicio")}</TableHead>
            <TableHead className="text-right">{t("Cantidad")}</TableHead>
            <TableHead className="text-right">{t("Precio (Bs)")}</TableHead>
            <TableHead className="text-right">{t("Descuento %")}</TableHead>
            <TableHead className="text-right">{t("Subtotal (Bs)")}</TableHead>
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
      <p className="mt-4 text-right text-lg font-semibold tabular-nums">{t("Total")}: Bs {sale.total}</p>
      <figure className="mt-6 flex w-fit flex-col items-center gap-2 rounded-md border bg-card p-4">
        {/* Fondo blanco también en modo oscuro: así se puede escanear. */}
        <img src={qr} alt={t("Código QR para verificar este comprobante")} width={176} height={176} className="bg-white" />
        <figcaption className="text-xs text-muted-foreground">
          <a href={sale.verificationUrl} target="_blank" className="hover:underline">
            {t("Escanea para verificar")}
          </a>
        </figcaption>
      </figure>
      <p className="mt-2 text-xs text-muted-foreground">{t("Documento de prueba sin valor fiscal.")}</p>
      {/* Enlace normal: es un archivo, no una página de la aplicación. */}
      <a href={`/dashboard/receipts/${sale.number}/pdf`} target="_blank" className={buttonVariants({ className: "mt-4 self-start" })}>
        {t("Abrir PDF")}
      </a>
    </>
  );
}
