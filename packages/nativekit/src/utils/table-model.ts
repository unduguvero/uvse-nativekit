export type SortDirection = "asc" | "desc";
export type SortSpec<T extends object> = { key: keyof T & string; direction: SortDirection } | null;
export type TablePage<T> = { rows: readonly T[]; total: number; pages: number; page: number };
function compare(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}
export function sortTableRows<T extends object>(rows: readonly T[], sort: SortSpec<T>): T[] {
  if (!sort) return [...rows];
  return rows.map((row, index) => ({ row, index })).sort((a, b) => {
    const result = compare(a.row[sort.key], b.row[sort.key]);
    return (sort.direction === "asc" ? result : -result) || (a.index - b.index);
  }).map((entry) => entry.row);
}
export function paginateRows<T>(rows: readonly T[], page: number, pageSize: number): TablePage<T> {
  const size = Math.max(1, Math.min(500, Math.trunc(pageSize) || 1));
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const safePage = Math.max(1, Math.min(pages, Math.trunc(page) || 1));
  return { rows: rows.slice((safePage - 1) * size, safePage * size), total: rows.length,
    pages, page: safePage };
}
export function filterTableRows<T>(rows: readonly T[], query: string, searchable: (row: T) => string): T[] {
  const normalized = query.trim().toLocaleLowerCase();
  return normalized ? rows.filter((row) => searchable(row).toLocaleLowerCase().includes(normalized)) : [...rows];
}
