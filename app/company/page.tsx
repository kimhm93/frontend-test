import { ArrowRight } from "lucide-react";

import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

const links = [
  {
    title: "인사말",
    href: "/company/greeting",
    body: "오랜 경험과 현장 노하우를 바탕으로 신뢰받는 장비 서비스를 제공합니다.",
  },
  {
    title: "오시는길",
    href: "/company/location",
    body: "양주 본점과 포천 지점 위치, 연락처, 방문 안내 정보를 정리합니다.",
  },
];

export default function CompanyPage() {
  return (
    <SubpageShell activePath="/company" eyebrow="회사소개" title="회사소개">
      <SectionHeading
        title="믿고 맡길 수 있는 건설기계 전문 파트너"
        description="회사소개 하위 메뉴로 인사말과 오시는길을 제공합니다. 실제 소개 문구와 지도 정보는 이 틀 안에 확장하면 됩니다."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:border-[#2F7DDE] dark:border-slate-700 dark:bg-[#111C2E]"
          >
            <h3 className="text-xl font-black">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#2F7DDE] dark:text-[#67A8FF]">
              자세히 보기 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </SubpageShell>
  );
}
