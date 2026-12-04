export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface DayHours {
  day: Weekday;
  closed: boolean;
  open: string;
  close: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  phone: string;
  hours: DayHours[];
}

export interface StorePage {
  items: Store[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

export interface StoreQuery {
  query: string;
  page: number;
  pageSize: number;
}

const WEEKDAYS = new Set<number>([0, 1, 2, 3, 4, 5, 6]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isDayHours(value: unknown): value is DayHours {
  if (!isRecord(value)) return false;
  return (
    typeof value.day === "number" &&
    WEEKDAYS.has(value.day) &&
    typeof value.closed === "boolean" &&
    typeof value.open === "string" &&
    typeof value.close === "string"
  );
}

export function isStore(value: unknown): value is Store {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    typeof value.address === "string" &&
    typeof value.city === "string" &&
    typeof value.postalCode === "string" &&
    typeof value.latitude === "number" &&
    Number.isFinite(value.latitude) &&
    typeof value.longitude === "number" &&
    Number.isFinite(value.longitude) &&
    typeof value.phone === "string" &&
    Array.isArray(value.hours) &&
    value.hours.every(isDayHours)
  );
}

export function isStorePage(value: unknown): value is StorePage {
  if (!isRecord(value)) return false;
  return (
    Array.isArray(value.items) &&
    value.items.every(isStore) &&
    typeof value.page === "number" &&
    typeof value.pageSize === "number" &&
    typeof value.total === "number" &&
    typeof value.hasMore === "boolean"
  );
}
