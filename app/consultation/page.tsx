import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

export default function ConsultationPage() {
  return (
    <SubpageShell activePath="/consultation" eyebrow="온라인상담" title="온라인상담">
      <SectionHeading
        title="빠르고 친절한 상담을 도와드리겠습니다."
        description="사용자가 장비 종류, 연락처, 문의 내용을 남길 수 있는 온라인 상담 폼 틀입니다."
      />
      <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
        <div className="grid gap-4 md:grid-cols-2">
          {["이름", "전화번호", "희망 장비", "희망 지역"].map((label) => (
            <label key={label} className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">{label}</span>
              <input className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#2F7DDE] focus:ring-2 focus:ring-[#2F7DDE]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
          ))}
        </div>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">문의내용</span>
          <textarea className="min-h-40 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-[#2F7DDE] focus:ring-2 focus:ring-[#2F7DDE]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
        </label>
        <div className="mt-5 flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input type="checkbox" className="h-4 w-4" />
            개인정보 수집에 동의합니다.
          </label>
          <button type="button" className="rounded-md bg-[#2F7DDE] px-6 py-3 text-sm font-black text-white hover:bg-[#0B5FA5]">
            상담신청
          </button>
        </div>
      </form>
    </SubpageShell>
  );
}
