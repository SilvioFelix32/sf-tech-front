import { SignInInput } from "aws-amplify/auth";
import { User } from "./IUser";

export interface AuthState {
  user: User | null;
  loading: boolean;
  checked: boolean;
  login: (credentials: SignInInput) => Promise<void>;
  logOut: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setChecked: (checked: boolean) => void;
}