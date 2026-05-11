import { ArrowRight, Blocks, FileCode2, Layers3, WandSparkles } from "lucide-react";

import { AutomationPreview } from "@/components/common/automation-preview";
import { FeatureCard } from "@/components/common/feature-card";
import { SectionContainer } from "@/components/common/section-container";
import { SiteFooter } from "@/components/common/site-footer";
import { SiteHeader } from "@/components/common/site-header";
import { StateControlPanel } from "@/components/common/state-control-panel";
import { TemplateList } from "@/components/common/template-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Next.js 앱 라우터",
    description: "페이지, 레이아웃, 메타데이터를 app 디렉토리 기준으로 관리합니다.",
    icon: Layers3,
  },
  {
    title: "shadcn/ui 기반 UI",
    description: "복사 가능한 컴포넌트 구조로 디자인 시스템을 프로젝트 안에서 직접 소유합니다.",
    icon: Blocks,
  },
  {
    title: "공통 컴포넌트 분리",
    description: "반복되는 헤더, 푸터, 섹션, 카드 컴포넌트를 별도 계층으로 분리했습니다.",
    icon: FileCode2,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <SectionContainer className="grid min-h-[calc(100vh-4rem)] items-center gap-10 py-16 lg:grid-cols-[1fr_0.9fr]">
        <section className="max-w-2xl space-y-7">
          <Badge variant="secondary" className="w-fit">
            웹 사이트 제작 자동화 기본 틀
          </Badge>
          <div className="space-y-5">
            <h1 className="text-4xl font-bold tracking-normal text-foreground sm:text-5xl lg:text-6xl">
              반복 제작을 빠르게 시작하는 Next.js 스타터
            </h1>
            <p className="text-lg leading-8 text-muted-foreground">
              Next.js, shadcn/ui, Tailwind CSS, 공통 컴포넌트 구조를 미리 연결해
              웹 사이트 생성 자동화의 첫 화면과 유지보수 기준을 바로 사용할 수
              있게 구성했습니다.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="gap-2">
              시작 구조 보기
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline">
              문서 확인
            </Button>
          </div>
        </section>

        <AutomationPreview />
      </SectionContainer>

      <SectionContainer className="py-16">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <WandSparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">기본 포함 항목</h2>
            <p className="text-sm text-muted-foreground">
              자동 생성되는 사이트가 공통으로 가져갈 수 있는 최소 구성입니다.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="pb-16">
        <StateControlPanel />
      </SectionContainer>

      <SectionContainer className="pb-16">
        <TemplateList />
      </SectionContainer>

      <SiteFooter />
    </main>
  );
}
