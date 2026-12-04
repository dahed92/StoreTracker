export const STORE_CARD_HEIGHT = 88;
export const LIST_GAP = 10;

export function contentPadding(width: number): number {
  if (width >= 900) return Math.max(24, (width - 760) / 2);
  return 16;
}

export function mapHeight(width: number): number {
  return Math.min(320, Math.max(220, Math.round(width * 0.5)));
}
