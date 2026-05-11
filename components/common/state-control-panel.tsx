"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSiteStore } from "@/store/site-store";

export function StateControlPanel() {
  const mode = useSiteStore((state) => state.mode);
  const setMode = useSiteStore((state) => state.setMode);
  const toggleMode = useSiteStore((state) => state.toggleMode);
  const isDark = mode === "dark";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">테마 상태 예시</CardTitle>
        <CardDescription>
          zustand store의 mode 값으로 화면 색상 대비를 전환합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            variant={mode === "light" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setMode("light")}
          >
            <Sun className="h-4 w-4" aria-hidden="true" />
            라이트 모드
          </Button>
          <Button
            variant={mode === "dark" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setMode("dark")}
          >
            <Moon className="h-4 w-4" aria-hidden="true" />
            다크 모드
          </Button>
        </div>

        <div className="rounded-md border bg-muted/40 p-4">
          <p className="text-sm text-muted-foreground">현재 색상 모드</p>
          <p className="mt-1 text-2xl font-semibold">
            {isDark ? "Dark" : "Light"}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            배경, 카드, 텍스트, 버튼 색상이 shadcn/ui 토큰 기준으로 함께
            전환됩니다.
          </p>
        </div>

        <Button variant="secondary" className="w-full gap-2" onClick={toggleMode}>
          {isDark ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
          {isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
        </Button>
      </CardContent>
    </Card>
  );
}
