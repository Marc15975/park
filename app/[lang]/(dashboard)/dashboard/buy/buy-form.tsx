"use client";

import { useT } from "@/lib/i18n/client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { QuantityStepper } from "@/components/quantity-stepper";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field";
import { fromCents, subtotalCents } from "@/lib/money";
import { useCart } from "@/lib/stores/use-cart";
import { createOnlineSale } from "./actions";

type Service = { id: number; name: string; price: string };

export function BuyForm({ services }: { services: Service[] }) {
  const t = useT();
  const router = useRouter();
  const { quantities, add, clear, chosen, total } = useCart(services);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState<string>();
  const [pending, startTransition] = useTransition();

  function pay() {
    setConfirming(false);
    startTransition(async () => {
      const result = await createOnlineSale({
        items: chosen.map((item) => ({ serviceId: item.id, quantity: item.quantity })),
        expectedTotal: total,
      });
      setMessage(result.message);
      if (result.number) {
        clear();
        router.push(`/dashboard/receipts/${result.number}`);
      }
    });
  }

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <ul className="divide-y rounded-md border bg-card">
        {services.map((service) => (
          <li key={service.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-medium">{service.name}</p>
              <p className="text-sm text-muted-foreground">Bs {service.price}</p>
            </div>
            <QuantityStepper
              name={service.name}
              quantity={quantities[service.id] ?? 0}
              onStep={(step) => add(service.id, step)}
            />
          </li>
        ))}
      </ul>

      <Card className="lg:sticky lg:top-20">
        <CardHeader>
          <CardTitle>{t("Tu compra")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {chosen.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("Todavía no elegiste nada.")}</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {chosen.map((item) => (
                <li key={item.id} className="flex justify-between gap-3">
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <span className="tabular-nums">
                    {fromCents(subtotalCents(item.price, item.quantity, "0"))}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="flex justify-between border-t pt-3 text-lg font-semibold tabular-nums">
            <span>{t("Total")}</span>
            <span>Bs {total}</span>
          </p>
          {message && <FieldError>{message}</FieldError>}
          <Button
            type="button"
            size="lg"
            className="w-full"
            disabled={pending || chosen.length === 0}
            onClick={() => setConfirming(true)}
          >
            {pending ? t("Procesando…") : t("Pagar (simulado)")}
          </Button>
          <p className="text-xs text-muted-foreground">{t("Es una prueba: no se cobra nada.")}</p>
        </CardContent>
      </Card>

      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("¿Pagar Bs {total}?", { total })}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("El pago es simulado. No se piden datos de tarjeta ni se cobra dinero.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("Cancelar")}</AlertDialogCancel>
            <AlertDialogAction onClick={pay}>{t("Confirmar pago")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
