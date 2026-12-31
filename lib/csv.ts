/**
 * Una celda que empieza por = + - @ se ejecutaría como fórmula en una hoja de cálculo:
 * se le antepone un apóstrofo.
 */
function cell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[";\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

/** Separado por «;» y con BOM, para que Excel en español lo abra con tildes y columnas. */
export const toCsv = (rows: string[][]) =>
  "\uFEFF" + rows.map((row) => row.map(cell).join(";")).join("\r\n") + "\r\n";

/** Excel en español espera coma decimal. */
export const csvAmount = (amount: string) => amount.replace(".", ",");
