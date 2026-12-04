/// <reference types="jest" />

import { render, screen } from "@testing-library/react-native";
import type { DayHours, Weekday } from "@/features/stores/types";
import { StoreHours } from "./StoreHours";

describe("StoreHours", () => {
  test("indique qu'un magasin est ouvert pendant sa plage horaire", async () => {
    const now = new Date(2026, 11, 2, 12, 0, 0);
    const openDay = now.getDay() as Weekday;
    const closedDay = ((openDay + 1) % 7) as Weekday;
    const hours: DayHours[] = [
      { day: openDay, closed: false, open: "09:00", close: "18:00" },
      { day: closedDay, closed: true, open: "10:00", close: "13:00" },
    ];

    await render(<StoreHours hours={hours} now={now} />);

    expect(screen.getByText("Ouvert")).toBeTruthy();
    expect(screen.getByText("09:00 – 18:00")).toBeTruthy();
    expect(screen.getByText("Fermé")).toBeTruthy();
  });

  test("indique qu'un magasin est fermé en dehors des horaires", async () => {
    const now = new Date(2026, 11, 2, 20, 30, 0);
    const hours: DayHours[] = [
      { day: now.getDay() as Weekday, closed: false, open: "09:00", close: "18:00" },
    ];

    await render(<StoreHours hours={hours} now={now} />);

    expect(screen.getByText("Fermé")).toBeTruthy();
  });
});
