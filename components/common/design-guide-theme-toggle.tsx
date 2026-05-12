"use client";

import { Moon, Sun } from "lucide-react";

import { useSiteStore } from "@/store/site-store";

export function DesignGuideThemeToggle() {
  const mode = useSiteStore((state) => state.mode);
  const toggleMode = useSiteStore((state) => state.toggleMode);
  const isDark = mode === "dark";

  return (
    <button
      type="button"
      onClick={toggleMode}
      className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-bold text-slate-700 shadow-sm hover:border-[#2F7DDE] hover:text-[#0B5FA5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#67A8FF] dark:hover:text-[#67A8FF]"
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
