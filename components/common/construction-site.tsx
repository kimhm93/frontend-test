import {
  Building2,
  ChevronDown,
  Home,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";

export const mainNavItems = [
  {
    label: "회사소개",
    href: "/company",
    children: [
      { label: "인사말", href: "/company/greeting" },
      { label: "오시는길", href: "/company/location" },
    ],
  },
  { label: "사업안내", href: "/business" },
  { label: "온라인상담", href: "/consultation" },
  { label: "중고매매", href: "/used-equipment" },
  { label: "포토갤러리", href: "/gallery" },
];

type ConstructionHeaderProps = {
  activePath?: string;
};

export function ConstructionHeader({ activePath = "/" }: ConstructionHeaderProps) {
  return (
    <header className="relative z-40 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#08111F]">
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-4 px-5 py-2 text-xs text-slate-500 dark:text-slate-400 md:px-8">
        <a href="/" className="inline-flex items-center gap-1 hover:text-[#2F7DDE]">
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
          홈
        </a>
        <a href="/consultation" className="hover:text-[#2F7DDE]">로그인</a>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 pb-5 pt-2 md:flex-row md:px-8">
        <a href="/" className="flex items-center gap-3" aria-label="메인 페이지로 이동">
          <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-[#0B5FA5] bg-[#FFE500] text-[#0B5FA5] shadow-sm">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <span>
            <strong className="block text-2xl font-black leading-7 tracking-normal text-slate-950 dark:text-slate-50">
              황소건설기계
            </strong>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Bulls Construction Machinery Co., Ltd.
            </span>
          </span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#EAF3FF] px-3 py-2 font-bold text-[#0B5FA5] dark:bg-[#123B66] dark:text-[#67A8FF]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            1800-1514
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#2F7DDE]" aria-hidden="true" />
            경기 양주시 평화로 1800
          </span>
        </div>
      </div>

      <nav className="bg-[#2F7DDE] text-white shadow-sm dark:bg-[#0B5FA5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center px-5 md:px-8">
          {mainNavItems.map((item) => {
            const isActive =
              activePath === item.href || activePath.startsWith(`${item.href}/`);

            return (
              <div key={item.label} className="group relative">
                <a
                  href={item.href}
                  className={cn(
                    "flex h-12 min-w-32 items-center justify-center gap-1 px-5 text-sm font-bold hover:bg-[#0B5FA5] dark:hover:bg-[#084B82]",
                    isActive && "bg-[#0B5FA5] dark:bg-[#084B82]",
                  )}
                >
                  {item.label}
                  {item.children ? <ChevronDown className="h-4 w-4" aria-hidden="true" /> : null}
                </a>
                {item.children ? (
                  <div className="absolute left-0 top-12 hidden min-w-40 overflow-hidden rounded-b-md border border-slate-200 bg-white text-slate-700 shadow-lg group-hover:block dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-100">
                    {item.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-3 text-sm font-semibold hover:bg-[#EAF3FF] hover:text-[#0B5FA5] dark:hover:bg-[#123B66] dark:hover:text-[#67A8FF]"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

export function ConstructionFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#F2F4F6] text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0B1626] dark:text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[1fr_1.4fr_0.8fr] md:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#0B5FA5] bg-[#FFE500] text-[#0B5FA5]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <strong className="text-slate-950 dark:text-slate-50">황소건설기계</strong>
        </div>
        <div className="space-y-1">
          <p>경기 양주시 평화로 1800 / 경기 포천시 소흘읍 호국로 564</p>
          <p>TEL : 1800-1514, 031-858-4545, 031-543-0660 / HP : 010-5266-0626</p>
          <p>Copyright © Hwangso Construction Machinery. All Rights reserved.</p>
        </div>
        <div className="flex items-center md:justify-end">
          <a href="/consultation" className="rounded-md bg-[#2F7DDE] px-4 py-2 font-bold text-white hover:bg-[#0B5FA5]">
            상담 바로가기
          </a>
        </div>
      </div>
    </footer>
  );
}

type PageHeroProps = {
  title: string;
  eyebrow: string;
  activePath: string;
};

export function PageHero({ title, eyebrow, activePath }: PageHeroProps) {
  return (
    <>
      <ConstructionHeader activePath={activePath} />
      <section className="border-b border-[#084B82] bg-[#0B5FA5] dark:border-[#123B66] dark:bg-[#0B1626]">
        <div className="mx-auto flex min-h-48 max-w-7xl flex-col justify-center px-5 py-12 md:px-8">
          <p className="mb-3 text-sm font-black text-[#FFE500]">{eyebrow}</p>
          <h1 className="text-4xl font-black tracking-normal text-white [word-break:keep-all] md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm font-medium leading-6 text-blue-100 dark:text-slate-300">
            신뢰할 수 있는 장비 상담과 현장 중심 서비스를 빠르게 확인하세요.
          </p>
        </div>
      </section>
    </>
  );
}

type SubpageShellProps = {
  activePath: string;
  children: React.ReactNode;
  eyebrow: string;
  title: string;
};

export function SubpageShell({ activePath, children, eyebrow, title }: SubpageShellProps) {
  return (
    <main className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-[#08111F] dark:text-slate-100">
      <PageHero activePath={activePath} eyebrow={eyebrow} title={title} />
      <div className="w-full flex-1 bg-white dark:bg-[#08111F]">
        <div className="mx-auto grid h-full max-w-7xl gap-8 px-5 py-12 md:grid-cols-[240px_1fr] md:px-8">
          <aside className="h-fit border-t-4 border-[#2F7DDE] bg-[#F7FAFD] p-5 dark:border-[#67A8FF] dark:bg-[#111C2E]">
            <h2 className="mb-4 text-lg font-black">{eyebrow}</h2>
            <div className="space-y-2">
              {mainNavItems.map((item) => (
                <div key={item.href}>
                  <a
                    href={item.href}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm font-bold text-slate-600 hover:bg-white hover:text-[#0B5FA5] dark:text-slate-300 dark:hover:bg-slate-950 dark:hover:text-[#67A8FF]",
                      activePath === item.href && "bg-white text-[#0B5FA5] shadow-sm dark:bg-slate-950 dark:text-[#67A8FF]",
                    )}
                  >
                    {item.label}
                  </a>
                  {item.children ? (
                    <div className="mt-1 space-y-1 pl-3">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          className="block rounded-md px-3 py-2 text-xs font-bold text-slate-500 hover:bg-white hover:text-[#0B5FA5] dark:text-slate-400 dark:hover:bg-slate-950 dark:hover:text-[#67A8FF]"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-md bg-slate-900 p-4 text-white dark:bg-slate-950">
              <p className="flex items-center gap-2 text-sm font-black">
                <MessageSquareText className="h-4 w-4 text-[#FFE500]" aria-hidden="true" />
                예약문의안내
              </p>
              <p className="mt-3 text-2xl font-black leading-tight">1800-1514</p>
              <p className="mt-2 text-sm text-slate-300">031-858-4545</p>
              <p className="text-sm text-slate-300">031-543-0660</p>
            </div>
          </aside>
          <section className="min-w-0">{children}</section>
        </div>
      </div>
      <ConstructionFooter />
    </main>
  );
}

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 border-b border-slate-200 pb-5 dark:border-slate-800">
      <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-[#2F7DDE] dark:text-[#67A8FF]">
        <Building2 className="h-4 w-4" aria-hidden="true" />
        황소건설기계
      </p>
      <h2 className="text-3xl font-black tracking-normal text-slate-950 dark:text-slate-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      ) : null}
    </div>
  );
}
