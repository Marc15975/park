"use client";

import { useT } from "@/lib/i18n/client";
import { startTransition, useRef, useState } from "react";
import { useModalAction } from "@/components/modals/use-modal-action";
import { FormActions } from "@/components/modals/form-actions";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { fromCents, subtotalCents, sumCents } from "@/lib/money";
import type { SaleModal } from "@/lib/stores/modal-store";
import { MAX_LINES, MAX_QUANTITY, saleSchema } from "@/lib/validation/sale";
import { createSale } from "./actions";

type Line = { key: number; serviceId: string; quantity: string; discount: string };

export function SaleForm({ customers, services }: Omit<SaleModal, "type">) {
  const t = useT();
  const [state, action, pending] = useModalAction(createSale);
  const nextKey = useRef(1);
  const [lines, setLines] = useState<Line[]>([{ key: 0, serviceId: "", quantity: "1", discount: "0" }]);

  const change = (key: number, field: keyof Line, value: string) =>
    setLines((current) => current.map((line) => (line.key === key ? { ...line, [field]: value } : line)));

  // Vista previa. El importe que se guarda lo calcula el servidor.
  const preview = (line: Line) => {
    const service = services.find((item) => String(item.id) === line.serviceId);
    const item = saleSchema.shape.items.element.safeParse(line);
    return service && item.success
      ? subtotalCents(service.price, item.data.quantity, item.data.discount)
      : null;
  };
  const total = sumCents(lines.map((line) => preview(line) ?? BigInt(0)));

  return (
    <form
      // Sin `action`: así React no vacía el formulario cuando el servidor devuelve un error.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <Field>
          <FieldLabel htmlFor="sale-customer">{t("Cliente")}</FieldLabel>
          <NativeSelect id="sale-customer" name="customerId" className="w-full" required defaultValue="">
            <NativeSelectOption value="" disabled>
              {t("Elige un cliente")}
            </NativeSelectOption>
            {customers.map((customer) => (
              <NativeSelectOption key={customer.id} value={customer.id}>
                {customer.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{t("Columnas: servicio, cantidad, descuento % y subtotal.")}</p>
          {lines.map((line, index) => {
            const subtotal = preview(line);
            const number = index + 1;
            return (
              <div key={line.key} className="grid grid-cols-2 gap-2 border-b pb-3 sm:grid-cols-[1fr_5rem_5rem_6rem_auto]">
                <NativeSelect
                  aria-label={`${t("Servicio")} ${number}`}
                  name="serviceId"
                  className="col-span-2 w-full sm:col-span-1"
                  required
                  value={line.serviceId}
                  onChange={(event) => change(line.key, "serviceId", event.target.value)}
                >
                  <NativeSelectOption value="" disabled>
                    {t("Elige un servicio")}
                  </NativeSelectOption>
                  {services.map((service) => (
                    <NativeSelectOption key={service.id} value={service.id}>
                      {service.name} · Bs {service.price}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                <Input
                  aria-label={`${t("Cantidad")} ${number}`}
                  name="quantity"
                  type="number"
                  min={1}
                  max={MAX_QUANTITY}
                  required
                  value={line.quantity}
                  onChange={(event) => change(line.key, "quantity", event.target.value)}
                />
                <Input
                  aria-label={`${t("Descuento %")} ${number}`}
                  title={t("Descuento %")}
                  name="discount"
                  type="number"
                  min={0}
                  max={100}
                  step="0.01"
                  value={line.discount}
                  onChange={(event) => change(line.key, "discount", event.target.value)}
                />
                <output className="self-center text-right text-sm tabular-nums">
                  {subtotal === null ? "—" : fromCents(subtotal)}
                </output>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={lines.length === 1}
                  onClick={() => setLines((current) => current.filter((item) => item.key !== line.key))}
                >
                  {t("Quitar")}
                </Button>
              </div>
            );
          })}
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={lines.length >= MAX_LINES}
            onClick={() =>
              setLines((current) => [
                ...current,
                { key: nextKey.current++, serviceId: "", quantity: "1", discount: "0" },
              ])
            }
          >
            {t("Agregar servicio")}
          </Button>
        </div>

        <p className="text-right text-lg font-semibold tabular-nums">Total: Bs {fromCents(total)}</p>
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
