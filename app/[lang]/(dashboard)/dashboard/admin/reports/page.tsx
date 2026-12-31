import type { TextKey } from "@/lib/i18n/translate";
import { getT } from "@/lib/i18n/server";
import { connection } from "next/server";
import { SalesTable } from "@/components/sales-table";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getSalesReport } from "@/lib/data/reports";
import { todayInLaPaz } from "@/lib/format";
import { parseRange } from "@/lib/validation/report";

export default async function ReportsPage({ searchParams }: PageProps<"/[lang]/dashboard/admin/reports">) {
  const t = await getT();
  const params = await searchParams;
  await connection();
  const { range, error } = parseRange(params, todayInLaPaz());
  const report = await getSalesReport(range);

  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Reportes")}</h1>

      {/* Formulario GET: el periodo queda en la dirección y se puede compartir o recargar. */}
      <form key={`${range.from}${range.to}`} className="mt-4 flex flex-wrap items-end gap-3">
        <div className="grid gap-1">
          <Label htmlFor="report-from">{t("Desde")}</Label>
          <Input id="report-from" type="date" name="from" defaultValue={range.from} required />
        </div>
        <div className="grid gap-1">
          <Label htmlFor="report-to">{t("Hasta")}</Label>
          <Input id="report-to" type="date" name="to" defaultValue={range.to} required />
        </div>
        <Button type="submit">{t("Ver")}</Button>
        <a
          href={`/dashboard/admin/reports/export?from=${range.from}&to=${range.to}`}
          className={buttonVariants({ variant: "outline" })}
        >
          {t("Descargar CSV")}
        </a>
      </form>
      {error && <p className="mt-3 text-sm text-destructive">{t("{error}. Se muestra el mes actual.", { error: t(error as TextKey) })}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          [t("Total vendido"), `Bs ${report.total}`],
          [t("Ventas"), String(report.count)],
        ].map(([label, value]) => (
          <Card key={label}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      {report.count === 0 ? (
        <p className="mt-6">{t("No hay ventas en este periodo.")}</p>
      ) : (
        <>
          <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
            <Summary
              title={t("Por servicio")}
              headers={[t("Servicio"), t("Cantidad"), t("Total (Bs)")]}
              rows={report.byService.map((row) => [row.name, row.name, String(row.quantity), row.total])}
            />
            <Summary
              title={t("Por cajero")}
              headers={[t("Cajero"), t("Ventas"), t("Total (Bs)")]}
              rows={report.byCashier.map((row) => [String(row.id), row.id ? row.name : t("En línea"), String(row.count), row.total])}
            />
          </div>
          <h2 className="mt-8 text-lg font-semibold">{t("Ventas del periodo")}</h2>
          {report.truncated && (
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Se muestran las 500 más recientes. Los totales y el CSV incluyen todas.")}
            </p>
          )}
          <SalesTable sales={report.sales} showCustomer />
        </>
      )}
    </>
  );
}

type SummaryProps = {
  title: string;
  headers: string[];
  /** Cada fila: clave, nombre, cantidad y total. */
  rows: [string, string, string, string][];
};

function Summary({ title, headers, rows }: SummaryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((header, index) => (
                <TableHead key={header} className={index ? "text-right" : undefined}>
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(([key, name, quantity, total]) => (
              <TableRow key={key}>
                <TableCell className="whitespace-normal">{name}</TableCell>
                <TableCell className="text-right tabular-nums">{quantity}</TableCell>
                <TableCell className="text-right tabular-nums">{total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
