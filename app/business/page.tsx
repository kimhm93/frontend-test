import { Check } from "lucide-react";

import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

const sections: Array<[string, string[]]> = [
  ["렌탈방법안내", ["상담 및 조건 결정", "계약서 작성", "필요서류 교부", "렌탈비용 입금", "장비 배송"]],
  ["렌탈기간", ["1일", "1주일", "10일", "15일", "1개월"]],
  ["렌탈특징", ["국내 최저가 대여료", "손정부분 사용", "장비 순회 정비 서비스", "기계적 결함 발생시 동일내 장비 교환", "보험가입은 별도"]],
  ["구비서류", ["신분증 사본", "굴삭기 면허증 사본", "자동이체 통장 사본", "사업자등록증"]],
];

export default function BusinessPage() {
  return (
    <SubpageShell activePath="/business" eyebrow="사업안내" title="사업안내">
      <SectionHeading
        title="장비 대여와 현장 지원 절차"
        description="렌탈 절차, 기간, 특징, 구비서류를 한눈에 확인할 수 있는 사업안내 페이지 틀입니다."
      />
      <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
        <h3 className="text-2xl font-black">오랜 경험과 노하우로 친절하게 상담합니다.</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {sections.map(([title, items]) => (
            <article key={title} className="rounded-md border border-slate-200 p-5 dark:border-slate-700">
              <h4 className="inline-flex rounded-md bg-[#2F7DDE] px-4 py-2 text-sm font-black text-white">
                {title}
              </h4>
              <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </SubpageShell>
  );
}
