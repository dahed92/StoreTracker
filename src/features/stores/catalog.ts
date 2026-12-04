import type { DayHours, Store, Weekday } from "./types";

interface CitySeed {
  name: string;
  postalCode: string;
  latitude: number;
  longitude: number;
}

const CITIES: readonly CitySeed[] = [
  { name: "Paris", postalCode: "75004", latitude: 48.8566, longitude: 2.3522 },
  { name: "Lyon", postalCode: "69002", latitude: 45.764, longitude: 4.8357 },
  { name: "Marseille", postalCode: "13001", latitude: 43.2965, longitude: 5.3698 },
  { name: "Toulouse", postalCode: "31000", latitude: 43.6047, longitude: 1.4442 },
  { name: "Lille", postalCode: "59000", latitude: 50.6292, longitude: 3.0573 },
  { name: "Bordeaux", postalCode: "33000", latitude: 44.8378, longitude: -0.5792 },
  { name: "Nantes", postalCode: "44000", latitude: 47.2184, longitude: -1.5536 },
  { name: "Strasbourg", postalCode: "67000", latitude: 48.5734, longitude: 7.7521 },
  { name: "Rennes", postalCode: "35000", latitude: 48.1173, longitude: -1.6778 },
  { name: "Montpellier", postalCode: "34000", latitude: 43.6108, longitude: 3.8767 },
  { name: "Nice", postalCode: "06000", latitude: 43.7102, longitude: 7.262 },
  { name: "Grenoble", postalCode: "38000", latitude: 45.1885, longitude: 5.7245 },
];

const BRANDS = [
  "Atelier Lumière",
  "Halle Marchande",
  "Comptoir du Nord",
  "Maison Rivage",
  "Galerie Saison",
] as const;

const STREETS = [
  "rue de Rivoli",
  "rue des Archives",
  "avenue Jean Jaurès",
  "place du Marché",
  "quai Saint-Pierre",
  "rue Nationale",
  "boulevard Victor Hugo",
  "rue des Teinturiers",
] as const;

const WEEK: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0];

function createHours(index: number): DayHours[] {
  return WEEK.map((day) => {
    if (day === 0) {
      return index % 2 === 0
        ? { day, closed: true, open: "10:00", close: "13:00" }
        : { day, closed: false, open: "10:00", close: "13:00" };
    }
    return {
      day,
      closed: false,
      open: "09:30",
      close: index % 3 === 0 ? "19:00" : "19:30",
    };
  });
}

function formatPhone(index: number): string {
  const digits = `01${String(10_000_000 + index * 137).slice(-8)}`;
  return digits.replace(/(\d{2})(?=\d)/g, "$1 ").trim();
}

function buildCatalog(): Store[] {
  const stores: Store[] = [];

  CITIES.forEach((city, cityIndex) => {
    BRANDS.forEach((brand, brandIndex) => {
      const index = stores.length;
      const offset = brandIndex - 2;
      stores.push({
        id: `store-${String(index + 1).padStart(3, "0")}`,
        name: `${brand} ${city.name}`,
        address: `${12 + ((index * 3) % 80)} ${STREETS[(cityIndex + brandIndex) % STREETS.length]}`,
        city: city.name,
        postalCode: city.postalCode,
        latitude: city.latitude + offset * 0.012,
        longitude: city.longitude + offset * 0.015,
        phone: formatPhone(index),
        hours: createHours(index),
      });
    });
  });

  return stores;
}

export const STORE_CATALOG: readonly Store[] = buildCatalog();
