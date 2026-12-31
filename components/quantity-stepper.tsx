import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAX_PER_SERVICE } from "@/lib/stores/cart-store";

type Props = { name: string; quantity: number; onStep: (step: number) => void };

export function QuantityStepper({ name, quantity, onStep }: Props) {
  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        size="icon"
        variant="outline"
        aria-label={`Quitar ${name}`}
        disabled={quantity === 0}
        onClick={() => onStep(-1)}
      >
        <Minus />
      </Button>
      <output aria-label={`Cantidad de ${name}`} className="w-6 text-center font-semibold tabular-nums">
        {quantity}
      </output>
      <Button
        type="button"
        size="icon"
        aria-label={`Agregar ${name}`}
        disabled={quantity === MAX_PER_SERVICE}
        onClick={() => onStep(1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
