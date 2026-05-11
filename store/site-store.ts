"use client";

import { create } from "zustand";

type SiteMode = "light" | "dark";

type SiteState = {
  mode: SiteMode;
  setMode: (mode: SiteMode) => void;
  toggleMode: () => void;
};

// 사이트 전체 컬러 모드를 전역으로 관리해 모든 화면이 같은 테마를 공유하게 합니다.
export const useSiteStore = create<SiteState>((set) => ({
  mode: "light",
  setMode: (mode) => set({ mode }),
  toggleMode: () =>
    set((state) => ({ mode: state.mode === "dark" ? "light" : "dark" })),
}));
