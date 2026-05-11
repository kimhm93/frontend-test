"use client";

import { DatabaseZap, Loader2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSiteTemplates } from "@/hooks/use-site-templates";
import { getDataSourceLabel } from "@/lib/config/data-source";

export function TemplateList() {
  const { data: templates, isLoading, isError } = useSiteTemplates();
  const dataSourceLabel = getDataSourceLabel();

  return (
    <Card>
      <CardHeader>
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <DatabaseZap className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {dataSourceLabel}
          </span>
        </div>
        <CardTitle className="text-lg">데이터 통신 예시</CardTitle>
        <CardDescription>
          설정된 데이터 소스에서 사이트 템플릿 목록을 조회합니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            템플릿을 불러오는 중입니다.
          </div>
        ) : null}

        {isError ? (
          <p className="text-sm text-destructive">
            템플릿 데이터를 불러오지 못했습니다.
          </p>
        ) : null}

        {templates ? (
          <div className="grid gap-3 md:grid-cols-3">
            {templates.map((template) => (
              <article key={template.id} className="rounded-md border p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium">{template.name}</h3>
                  <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                    {template.sectionCount}개 섹션
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {template.description}
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
