export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

export function formatStoreCount(total: number): string {
  if (total <= 0) return "Aucun magasin";
  if (total === 1) return "1 magasin";
  return `${total} magasins`;
}
