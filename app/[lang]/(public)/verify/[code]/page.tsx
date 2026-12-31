import { getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCheck, CircleX } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { findPublicSale } from "@/lib/data/verification";
import { formatDateTime, formatSaleNumber } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: `${t("Verificar comprobante")} · Monte Mayor`, robots: { index: false, follow: false } };
}

export default async function VerifyPage({ params }: PageProps<"/[lang]/verify/[code]">) {
  const t = await getT();
  return (
    <>
      <header className="bg-[#171231] px-4 pt-36 pb-20 text-center text-white">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("Verificar comprobante")}</h1>
      </header>
      <div className="mx-auto -mt-8 max-w-md px-4 pb-24">
        <Card>
          <CardContent>
            <Suspense fallback={<p className="py-6 text-center">{t("Comprobando…")}</p>}>
              <Result params={params} />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

async function Result({ params }: Pick<PageProps<"/[lang]/verify/[code]">, "params">) {
  const t = await getT();
  const sale = await findPublicSale((await params).code);

  if (!sale) {
    return (
      <div className="py-6 text-center">
        <CircleX className="mx-auto size-12 text-destructive" />
        <p className="mt-3 text-lg font-semibold">{t("Comprobante no encontrado")}</p>
        <p className="mt-1 text-sm text-muted-foreground">{t("El código no corresponde a ninguna venta.")}</p>
      </div>
    );
  }

  return (
    <>
      <div className="text-center">
        <BadgeCheck className="mx-auto size-12 text-primary" />
        <p className="mt-3 text-lg font-semibold">{t("Comprobante válido")}</p>
        <p className="text-sm text-muted-foreground">
          N.º {formatSaleNumber(sale.number)} · {formatDateTime(sale.date)}
        </p>
      </div>
      <ul className="mt-6 space-y-2 border-t pt-4 text-sm">
        {sale.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4">
            <span>
              {item.quantity} × {item.serviceName}
            </span>
            <span className="tabular-nums">Bs {item.subtotal}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between border-t pt-4 text-lg font-semibold tabular-nums">
        <span>{t("Total")}</span>
        <span>Bs {sale.total}</span>
      </p>
      <p className="mt-4 text-center text-xs text-muted-foreground">{t("Documento de prueba sin valor fiscal.")}</p>
    </>
  );
}
