import { CheckCircle2, Code2, LayoutTemplate, Palette } from "lucide-react";

const steps = [
  {
    title: "요구사항 분석",
    description: "사이트 목적과 필요한 섹션을 구조화합니다.",
    icon: LayoutTemplate,
  },
  {
    title: "컴포넌트 조립",
    description: "공통 UI와 shadcn/ui 컴포넌트를 재사용합니다.",
    icon: Code2,
  },
  {
    title: "스타일 적용",
    description: "Tailwind 토큰 기반으로 테마를 일관되게 적용합니다.",
    icon: Palette,
  },
];

export function AutomationPreview() {
  return (
    <aside className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between border-b pb-4">
        <div>
          <p className="text-sm font-medium">자동화 플로우</p>
          <p className="text-xs text-muted-foreground">기본 제작 파이프라인 예시</p>
        </div>
        <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                {index < steps.length - 1 ? (
                  <div className="my-2 h-8 w-px bg-border" />
                ) : null}
              </div>
              <div className="pb-3">
                <p className="font-medium">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
