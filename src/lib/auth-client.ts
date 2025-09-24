"use client";

import { createAuthClient } from "better-auth/react";
import type { AuthSession, AuthUser } from "@/types/auth";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  getSession,
} = authClient;

// Type-safe hooks
export const useAuthSession = () => {
  const session = useSession();
  return {
    ...session,
    data: session.data as AuthSession | null,
    user: session.data?.user as AuthUser | undefined,
  };
};

// Social auth helper (Better Auth exposes social under signIn on the client)
export const signInWithSocial = (provider: "google" | "github") => {
  // Using any here due to upstream typings not exposing .social on signIn
  return (authClient as any).signIn.social({ provider });
};
