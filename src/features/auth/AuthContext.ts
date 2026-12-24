import type { User } from "@supabase/supabase-js";
import { createContext } from "react";

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

//make provider
