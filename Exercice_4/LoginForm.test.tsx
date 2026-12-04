/// <reference types="jest" />

import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { LoginForm } from "./LoginForm";

const EMAIL = "ada@wshop.fr";
const PASSWORD = "secret";

async function fillAndSubmit(
  email = EMAIL,
  password = PASSWORD,
): Promise<void> {
  await fireEvent.changeText(screen.getByTestId("email-input"), email);
  await fireEvent.changeText(screen.getByTestId("password-input"), password);
  await fireEvent.press(screen.getByTestId("submit-btn"));
}

describe("LoginForm", () => {
  test.each([
    { email: "", password: "", label: "les deux champs sont vides" },
    { email: EMAIL, password: "", label: "le mot de passe est vide" },
    { email: "", password: PASSWORD, label: "l'email est vide" },
  ])(
    "affiche une erreur et n'appelle pas onSubmit quand $label",
    async ({ email, password }) => {
      const onSubmit = jest.fn(async () => {});
      await render(<LoginForm onSubmit={onSubmit} />);

      if (email)
        await fireEvent.changeText(screen.getByTestId("email-input"), email);
      if (password) {
        await fireEvent.changeText(
          screen.getByTestId("password-input"),
          password,
        );
      }
      await fireEvent.press(screen.getByTestId("submit-btn"));

      expect(screen.getByTestId("error-msg")).toHaveTextContent(
        "Champs obligatoires",
      );
      expect(onSubmit).not.toHaveBeenCalled();
      expect(screen.queryByTestId("loader")).toBeNull();
    },
  );

  test("soumet les identifiants et n'affiche pas d'erreur", async () => {
    const onSubmit = jest.fn(async () => {});
    await render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit();

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit).toHaveBeenCalledWith(EMAIL, PASSWORD);
    expect(screen.queryByTestId("error-msg")).toBeNull();
    expect(screen.queryByTestId("loader")).toBeNull();
  });

  test("affiche une erreur quand l'API rejette la connexion", async () => {
    const onSubmit = jest.fn(async () => {
      throw new Error("401");
    });
    await render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit(EMAIL, "mauvais");

    expect(await screen.findByTestId("error-msg")).toHaveTextContent(
      "Identifiants incorrects",
    );
    expect(onSubmit).toHaveBeenCalledWith(EMAIL, "mauvais");
    expect(screen.queryByTestId("loader")).toBeNull();
  });

  test("affiche le loader pendant la requête puis le retire", async () => {
    let loaderVisibleDuringRequest = false;
    let errorDuringRequest = false;

    const onSubmit = jest.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
      loaderVisibleDuringRequest = screen.queryByTestId("loader") != null;
      errorDuringRequest = screen.queryByTestId("error-msg") != null;
    });
    await render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit();

    expect(onSubmit).toHaveBeenCalledWith(EMAIL, PASSWORD);
    expect(loaderVisibleDuringRequest).toBe(true);
    expect(errorDuringRequest).toBe(false);
    expect(screen.queryByTestId("loader")).toBeNull();
    expect(screen.queryByTestId("error-msg")).toBeNull();
  });
});
