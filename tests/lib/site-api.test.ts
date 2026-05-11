import { afterEach, describe, expect, it, vi } from "vitest";

describe("getSiteTemplates", () => {
  afterEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  it("static 모드에서는 하드코딩 템플릿 데이터를 반환한다", async () => {
    vi.stubEnv("NEXT_PUBLIC_DATA_SOURCE", "static");
    const { getSiteTemplates } = await import("@/lib/api/site-api");

    const templates = await getSiteTemplates();

    expect(templates).toHaveLength(3);
    expect(templates[0]).toMatchObject({
      id: "landing",
      name: "랜딩 페이지",
      sectionCount: 5,
    });
  });
});
