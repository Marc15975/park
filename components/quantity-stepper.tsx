import { useT } from "@/lib/i18n/client";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAX_PER_SERVICE } from "@/lib/stores/cart-store";

type Props = { name: string; quantity: number; onStep: (step: number) => void };

export function QuantityStepper({ name, quantity, onStep }: Props) {
  const t = useT();
  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        size="icon"
        variant="outline"
        aria-label={t("Quitar {name}", { name })}
        disabled={quantity === 0}
        onClick={() => onStep(-1)}
      >
        <Minus />
      </Button>
      <output aria-label={t("Cantidad de {name}", { name })} className="w-6 text-center font-semibold tabular-nums">
        {quantity}
      </output>
      <Button
        type="button"
        size="icon"
        aria-label={t("Agregar {name}", { name })}
        disabled={quantity === MAX_PER_SERVICE}
        onClick={() => onStep(1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
