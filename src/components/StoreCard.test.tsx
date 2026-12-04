/// <reference types="jest" />

import { fireEvent, render, screen } from "@testing-library/react-native";
import type { Store } from "@/features/stores/types";
import { StoreCard } from "./StoreCard";

const store: Store = {
  id: "store-001",
  name: "Atelier Lumière Paris",
  address: "12 rue de Rivoli",
  city: "Paris",
  postalCode: "75004",
  latitude: 48.8566,
  longitude: 2.3522,
  phone: "01 42 00 00 01",
  hours: [],
};

describe("StoreCard", () => {
  test("affiche le magasin et transmet le clic", async () => {
    const onPress = jest.fn();
    await render(<StoreCard store={store} onPress={onPress} />);

    expect(screen.getByText("Atelier Lumière Paris")).toBeTruthy();
    expect(screen.getByText("75004 Paris")).toBeTruthy();

    await fireEvent.press(screen.getByRole("button", { name: "Atelier Lumière Paris, 75004 Paris" }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledWith(store);
  });
});
