import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCheck, CircleX } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { findPublicSale } from "@/lib/data/verification";
import { formatDateTime, formatSaleNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Verificar comprobante · Monte Mayor",
  robots: { index: false, follow: false },
};

export default function VerifyPage({ params }: PageProps<"/verify/[code]">) {
  return (
    <>
      <header className="bg-[#171231] px-4 pt-36 pb-20 text-center text-white">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Verificar comprobante</h1>
      </header>
      <div className="mx-auto -mt-8 max-w-md px-4 pb-24">
        <Card>
          <CardContent>
            <Suspense fallback={<p className="py-6 text-center">Comprobando…</p>}>
              <Result params={params} />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

async function Result({ params }: Pick<PageProps<"/verify/[code]">, "params">) {
  const sale = await findPublicSale((await params).code);

  if (!sale) {
    return (
      <div className="py-6 text-center">
        <CircleX className="mx-auto size-12 text-destructive" />
        <p className="mt-3 text-lg font-semibold">Comprobante no encontrado</p>
        <p className="mt-1 text-sm text-muted-foreground">El código no corresponde a ninguna venta.</p>
      </div>
    );
  }

  return (
    <>
      <div className="text-center">
        <BadgeCheck className="mx-auto size-12 text-primary" />
        <p className="mt-3 text-lg font-semibold">Comprobante válido</p>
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
        <span>Total</span>
        <span>Bs {sale.total}</span>
      </p>
      <p className="mt-4 text-center text-xs text-muted-foreground">Documento de prueba sin valor fiscal.</p>
    </>
  );
}
