"use client";

import { useEffect } from "react";

import { useSiteStore } from "@/store/site-store";

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const mode = useSiteStore((state) => state.mode);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", mode === "dark");
    root.style.colorScheme = mode === "dark" ? "dark" : "light";
  }, [mode]);

  return children;
}
