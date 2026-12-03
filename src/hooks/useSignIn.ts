import { useState } from "react";
import { useRouter } from "next/router";
import { SignInInput } from "aws-amplify/auth";
import { useAuth } from "./useAuth";
import {
  CustomError,
  handleApiError,
} from "../errors/errorHandler";
import { mapAuthErrorCodeToMessage } from "./helpers/signIn.helpers";

interface SignInValues {
  email: string;
  password: string;
}

interface UseSignInResult {
  password: string;
  error: string;
  isPasswordIncorrect: boolean;
  setPassword: (value: string) => void;
  handleSignIn: (data: SignInValues) => Promise<void>;
  handleUserError: (errorCode: string) => string;
  goToForgotPassword: () => void;
  goToSignUp: () => void;
}

export const useSignIn = (): UseSignInResult => {
  const router = useRouter();
  const { login } = useAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isPasswordIncorrect, setIsPasswordIncorrect] = useState(false);

  const handleSignIn = async (data: SignInValues): Promise<void> => {
    try {
      const credentials: SignInInput = {
        username: data.email,
        password,
      };

      await login(credentials);

      if (window.history.length > 1) {
        window.history.back();
        return;
      }

      router.push("/");
    } catch (errorResponse) {
      const handledError: CustomError = handleApiError(errorResponse);
      setError(handledError.name);
      setIsPasswordIncorrect(true);
    }
  };

  const handleUserError = (errorCode: string): string =>
    mapAuthErrorCodeToMessage(errorCode);

  const goToForgotPassword = (): void => {
    router.push("/auth/forgot-password");
  };

  const goToSignUp = (): void => {
    router.push("/auth/signUp");
  };

  return {
    password,
    error,
    isPasswordIncorrect,
    setPassword,
    handleSignIn,
    handleUserError,
    goToForgotPassword,
    goToSignUp,
  };
};
