"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { AuthMeUser } from "@/types/api/auth";

const DashboardAuthContext = createContext<AuthMeUser | null>(null);

type DashboardAuthProviderProps = {
  user: AuthMeUser;
  children: ReactNode;
};

export function DashboardAuthProvider({
  user,
  children,
}: DashboardAuthProviderProps) {
  return (
    <DashboardAuthContext.Provider value={user}>
      {children}
    </DashboardAuthContext.Provider>
  );
}

export function useDashboardUser(): AuthMeUser | null {
  return useContext(DashboardAuthContext);
}
