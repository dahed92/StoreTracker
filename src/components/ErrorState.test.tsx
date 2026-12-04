/// <reference types="jest" />

import { fireEvent, render, screen } from "@testing-library/react-native";
import { ErrorState } from "./ErrorState";

describe("ErrorState", () => {
  test("affiche le message et relance l'action", async () => {
    const onRetry = jest.fn();
    await render(<ErrorState message="Le service est indisponible." onRetry={onRetry} />);

    expect(screen.getByText("Le service est indisponible.")).toBeTruthy();

    await fireEvent.press(screen.getByRole("button", { name: "Réessayer" }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
