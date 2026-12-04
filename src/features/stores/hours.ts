import type { DayHours, Weekday } from "./types";

export const DAY_LABELS: Record<Weekday, string> = {
  0: "Dimanche",
  1: "Lundi",
  2: "Mardi",
  3: "Mercredi",
  4: "Jeudi",
  5: "Vendredi",
  6: "Samedi",
};

export const DISPLAY_DAYS: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0];

export function formatHoursRange(slot: DayHours): string {
  if (slot.closed) return "Fermé";
  return `${slot.open} – ${slot.close}`;
}

function toMinutes(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function isOpenAt(hours: readonly DayHours[], date: Date): boolean {
  const slot = hours.find((item) => item.day === date.getDay());
  if (!slot || slot.closed) return false;
  const open = toMinutes(slot.open);
  const close = toMinutes(slot.close);
  if (open === null || close === null || close <= open) return false;
  const current = date.getHours() * 60 + date.getMinutes();
  return current >= open && current < close;
}
