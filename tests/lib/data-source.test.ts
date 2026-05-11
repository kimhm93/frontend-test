import { afterEach, describe, expect, it, vi } from "vitest";

describe("data source config", () => {
  afterEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  it("환경변수가 없으면 static 데이터 소스를 사용한다", async () => {
    vi.stubEnv("NEXT_PUBLIC_DATA_SOURCE", "");
    const { getDataSource, getDataSourceLabel } = await import(
      "@/lib/config/data-source"
    );

    expect(getDataSource()).toBe("static");
    expect(getDataSourceLabel()).toBe("하드코딩 데이터");
  });

  it("NEXT_PUBLIC_DATA_SOURCE가 supabase면 Supabase를 사용한다", async () => {
    vi.stubEnv("NEXT_PUBLIC_DATA_SOURCE", "supabase");
    const { getDataSource, getDataSourceLabel } = await import(
      "@/lib/config/data-source"
    );

    expect(getDataSource()).toBe("supabase");
    expect(getDataSourceLabel()).toBe("Supabase");
  });

  it("알 수 없는 값은 안전하게 static으로 처리한다", async () => {
    vi.stubEnv("NEXT_PUBLIC_DATA_SOURCE", "unknown");
    const { getDataSource } = await import("@/lib/config/data-source");

    expect(getDataSource()).toBe("static");
  });
});
