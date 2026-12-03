import { mapAuthErrorCodeToMessage } from "../../src/hooks/helpers/signIn.helpers";
import { ErrorTypes } from "../../src/errors/errorHandler";

describe("useSignIn helpers", () => {
  it("maps not authorized error", () => {
    expect(mapAuthErrorCodeToMessage(ErrorTypes.NotAuthorizedException)).toBe(
      "Usuário ou senha incorretos",
    );
  });

  it("maps unknown errors to fallback", () => {
    expect(mapAuthErrorCodeToMessage("UNKNOWN")).toBe("Erro de autenticação.");
  });
});
