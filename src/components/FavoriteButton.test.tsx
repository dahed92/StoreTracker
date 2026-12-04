/// <reference types="jest" />

import { fireEvent, render, screen } from "@testing-library/react-native";
import { FavoriteButton } from "./FavoriteButton";

describe("FavoriteButton", () => {
  test("propose d'ajouter un magasin qui n'est pas favori", async () => {
    const onPress = jest.fn();
    await render(<FavoriteButton selected={false} onPress={onPress} />);

    await fireEvent.press(screen.getByRole("button", { name: "Ajouter aux favoris" }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test("annonce un favori déjà sélectionné", async () => {
    await render(<FavoriteButton selected onPress={jest.fn()} />);

    expect(screen.getByRole("button", { name: "Retirer des favoris" })).toBeTruthy();
  });

  test("n'appelle pas onPress quand le bouton est désactivé", async () => {
    const onPress = jest.fn();
    await render(<FavoriteButton selected={false} disabled onPress={onPress} />);

    await fireEvent.press(screen.getByRole("button", { name: "Ajouter aux favoris" }));

    expect(onPress).not.toHaveBeenCalled();
  });
});
