import Image from "next/image";

import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

export default function GreetingPage() {
  return (
    <SubpageShell activePath="/company" eyebrow="회사소개" title="인사말">
      <SectionHeading
        title="고객만족을 위해 늘 최선을 다하겠습니다."
        description="오랜 경험과 노하우, 친절한 상담, 정확한 장비 안내를 핵심 메시지로 구성한 인사말 페이지입니다."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Image
          src="/design-references/information.png"
          alt="사업 안내 레퍼런스"
          width={720}
          height={480}
          className="h-80 w-full rounded-lg border border-slate-200 object-cover object-top dark:border-slate-700"
        />
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
          <p className="text-lg font-bold leading-8 text-slate-950 dark:text-slate-50">
            황소건설기계는 건설기계 대여, 중장비 대여, 미니굴삭기 대여,
            중고 매매까지 현장에서 필요한 장비 서비스를 신속하고 정확하게 제공합니다.
          </p>
          <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
            고객의 작업 환경과 일정에 맞는 장비를 안내하고, 상담부터 배송,
            사후 관리까지 책임감 있게 대응하는 것을 기본 원칙으로 삼고 있습니다.
          </p>
          <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
            앞으로도 믿음과 신용을 지키며 작은 일에도 정성을 다하는 업체가 되겠습니다.
          </p>
        </div>
      </div>
    </SubpageShell>
  );
}
