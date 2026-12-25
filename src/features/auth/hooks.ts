import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import type { LoginFormData } from "./types";
import supabase from "../../lib/supabase";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

export const useSignIn = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const res = await supabase.auth.signInWithPassword(data);

      if (res.error) {
        throw res.error;
      }
    },
    onSuccess: () => {
      navigate("/");
    },
  });

  return mutation;
};

export const useSignUp = () => {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const res = await supabase.auth.signUp(data);

      if (res.error) {
        throw res.error;
      }
    },
    onSuccess: () => {
      navigate("/");
    },
  });

  return mutation;
};

export const useSignOut = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await supabase.auth.signOut();
      if (res.error) {
        throw res.error;
      }
    },
    onSuccess: () => {
      queryClient.clear();
      navigate("/login");
    },
  });

  return mutation;
};

export const useAuthSubscription = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const subscription = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => {
      subscription.data.subscription.unsubscribe();
    };
  }, []);

  return { user, isLoading };
};
