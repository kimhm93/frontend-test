"use client";

import { useQuery } from "@tanstack/react-query";

import { getSiteTemplates } from "@/lib/api/site-api";

export const siteTemplateKeys = {
  all: ["site-templates"] as const,
};

// 템플릿 목록 조회 규칙을 한 곳에 모아 화면 컴포넌트의 데이터 의존성을 단순화합니다.
export function useSiteTemplates() {
  return useQuery({
    queryKey: siteTemplateKeys.all,
    queryFn: getSiteTemplates,
  });
}
