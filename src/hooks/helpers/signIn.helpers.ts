import { ErrorTypes } from "../../errors/errorHandler";

export const mapAuthErrorCodeToMessage = (errorCode: string): string => {
  switch (errorCode) {
    case ErrorTypes.UserNotFoundException:
      return "Usuário não encontrado";
    case ErrorTypes.UserAlreadyAuthenticatedException:
      return "Usuário já autenticado";
    case ErrorTypes.NotAuthorizedException:
      return "Usuário ou senha incorretos";
    default:
      return "Erro de autenticação.";
  }
};
