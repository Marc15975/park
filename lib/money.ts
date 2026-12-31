// Los importes se calculan en centavos enteros: sin errores de coma flotante.
const HUNDRED = BigInt(100);
const FULL = BigInt(10000);

/** Convierte "10", "10.5" o "10.50" a centavos. */
export function toCents(amount: string) {
  const [units, decimals = ""] = amount.split(".");
  return BigInt(units) * HUNDRED + BigInt(decimals.padEnd(2, "0").slice(0, 2));
}

export const fromCents = (cents: bigint) =>
  `${cents / HUNDRED}.${String(cents % HUNDRED).padStart(2, "0")}`;

/** cantidad × precio × (1 − descuento / 100), redondeando la mitad hacia arriba. */
export function subtotalCents(price: string, quantity: number, discount: string) {
  const amount = toCents(price) * BigInt(quantity) * (FULL - toCents(discount));
  return (amount + FULL / BigInt(2)) / FULL;
}

export const sumCents = (values: bigint[]) => values.reduce((sum, value) => sum + value, BigInt(0));
