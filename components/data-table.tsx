"use client";

import type { TextKey } from "@/lib/i18n/translate";
import { useT } from "@/lib/i18n/client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { paginate } from "@/lib/search";

const PAGE_SIZE = 10;

type Props = {
  columns: { label: string; className?: string }[];
  /**
   * `search` es el texto por el que se busca; `cells` tiene una entrada por columna, con su etiqueta.
   * Es un objeto y no una lista para que cada elemento no necesite su propia clave.
   */
  rows: { id: number; search: string; cells: Record<string, React.ReactNode> }[];
};

export function DataTable({ columns, rows }: Props) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const view = paginate(rows, query, page, PAGE_SIZE);

  return (
    <div className="mt-6 rounded-xl border bg-card p-3 shadow-sm">
      <Input
        type="search"
        aria-label={t("Buscar en la tabla")}
        placeholder={t("Buscar…")}
        className="mb-3 max-w-xs"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(1);
        }}
      />
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.label} className={column.className}>
                {t(column.label as TextKey)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {view.rows.map((row) => (
            <TableRow key={row.id}>
              {columns.map((column) => (
                <TableCell key={column.label} className={column.className}>
                  {row.cells[column.label]}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {view.total === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center text-muted-foreground">
                {t("Sin resultados.")}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>
          {view.total} {view.total === 1 ? t("registro") : t("registros")} ·{" "}
          {t("página {page} de {pages}", { page: view.page, pages: view.pages })}
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={view.page === 1}
            onClick={() => setPage(view.page - 1)}
          >
            {t("Anterior")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={view.page === view.pages}
            onClick={() => setPage(view.page + 1)}
          >
            {t("Siguiente")}
          </Button>
        </div>
      </div>
    </div>
  );
}
