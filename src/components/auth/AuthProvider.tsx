"use client";

import { createContext, useContext, ReactNode } from "react";
import { useAuthSession, signOut } from "@/lib/auth-client";
import type { AuthUser, AuthSession } from "@/types/auth";

interface AuthContextValue {
  user: AuthUser | undefined;
  session: AuthSession | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { data: session, isPending, user } = useAuthSession();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const value: AuthContextValue = {
    user: user as AuthUser | undefined,
    session: session as AuthSession | null,
    isLoading: isPending,
    isAuthenticated: !!session,
    signOut: handleSignOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}