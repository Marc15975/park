/** Sin tildes ni mayúsculas, para que «montana» encuentre «Montaña». */
export const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Filtra por texto y devuelve la página pedida, ajustada a las que existan. */
export function paginate<T extends { search: string }>(rows: T[], query: string, page: number, size: number) {
  const wanted = normalize(query.trim());
  const found = wanted ? rows.filter((row) => normalize(row.search).includes(wanted)) : rows;
  const pages = Math.max(1, Math.ceil(found.length / size));
  const current = Math.min(Math.max(page, 1), pages);
  return { rows: found.slice((current - 1) * size, current * size), page: current, pages, total: found.length };
}
