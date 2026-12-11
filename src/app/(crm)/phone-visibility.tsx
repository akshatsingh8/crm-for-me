"use client";

import { createContext, useContext } from "react";

const PhoneVisibilityContext = createContext<boolean>(false);

export function PhoneVisibilityProvider({
  showPhones,
  children,
}: {
  showPhones: boolean;
  children: React.ReactNode;
}) {
  return (
    <PhoneVisibilityContext.Provider value={showPhones}>
      {children}
    </PhoneVisibilityContext.Provider>
  );
}

export function usePhoneVisibility() {
  return useContext(PhoneVisibilityContext);
}
