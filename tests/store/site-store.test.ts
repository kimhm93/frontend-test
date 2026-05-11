import { beforeEach, describe, expect, it } from "vitest";

import { useSiteStore } from "@/store/site-store";

describe("useSiteStore", () => {
  beforeEach(() => {
    useSiteStore.setState({ mode: "light" });
  });

  it("기본 테마 모드는 light이다", () => {
    expect(useSiteStore.getState().mode).toBe("light");
  });

  it("setMode로 dark 모드를 설정할 수 있다", () => {
    useSiteStore.getState().setMode("dark");

    expect(useSiteStore.getState().mode).toBe("dark");
  });

  it("toggleMode는 light와 dark를 번갈아 전환한다", () => {
    useSiteStore.getState().toggleMode();
    expect(useSiteStore.getState().mode).toBe("dark");

    useSiteStore.getState().toggleMode();
    expect(useSiteStore.getState().mode).toBe("light");
  });
});
