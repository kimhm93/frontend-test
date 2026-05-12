import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  ClipboardList,
  ImageIcon,
  LayoutGrid,
  ListFilter,
  MessageSquareText,
  Search,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";

import { DesignGuideThemeToggle } from "@/components/common/design-guide-theme-toggle";
import { Button } from "@/components/ui/button";

const conceptCards: Array<{
  title: string;
  body: string;
  icon: LucideIcon;
}> = [
  {
    title: "현장감",
    body: "장비 사진을 크게 쓰고, 과도한 장식보다 실제 보유 장비의 존재감을 우선합니다.",
    icon: ImageIcon,
  },
  {
    title: "신뢰감",
    body: "파랑 내비게이션, 정돈된 표, 명확한 연락처 영역으로 업체 사이트다운 안정감을 만듭니다.",
    icon: BadgeCheck,
  },
  {
    title: "정보성",
    body: "렌탈 절차, 중고 매매 목록, 갤러리처럼 탐색과 문의로 이어지는 정보 구조가 중요합니다.",
    icon: ClipboardList,
  },
];

const references = [
  {
    title: "메인",
    image: "/design-references/main-page.png",
    note: "장비 사진을 첫 화면에 크게 배치하고, 주요 서비스 버튼을 강한 블루 패널로 묶습니다.",
  },
  {
    title: "사업안내",
    image: "/design-references/information.png",
    note: "흰 정보지를 중심에 두고 라벨형 제목으로 긴 안내 콘텐츠를 정리합니다.",
  },
  {
    title: "중고매매",
    image: "/design-references/selling.png",
    note: "표, 검색, 페이지네이션은 얇은 라인과 회색 텍스트로 실무형 목록감을 유지합니다.",
  },
  {
    title: "포토갤러리",
    image: "/design-references/photo-gallery.png",
    note: "실제 장비 이미지를 균일한 썸네일 그리드로 보여주는 것이 신뢰감을 만듭니다.",
  },
];

const colors = [
  { name: "Construction Blue", value: "#2F7DDE", usage: "주요 내비게이션, 버튼, 섹션 타이틀" },
  { name: "Deep Work Blue", value: "#0B5FA5", usage: "헤더 강조, 포커스, 액티브 상태" },
  { name: "Safety Yellow", value: "#FFE500", usage: "로고 영역, 주의/강조 배지" },
  { name: "Machine Orange", value: "#E95F23", usage: "장비 사진과 어울리는 보조 포인트" },
  { name: "Equipment Teal", value: "#1598A8", usage: "서비스 구분, 사진 위 보조 라벨" },
  { name: "Concrete Gray", value: "#F2F4F6", usage: "페이지 배경, 표 헤더, 구획 배경" },
  { name: "Steel Line", value: "#D7DDE3", usage: "표 라인, 카드 경계, 입력창" },
  { name: "Ink Black", value: "#23272B", usage: "본문 제목, 주요 정보 텍스트" },
];

const darkColors = [
  { name: "Night Foundation", value: "#08111F", usage: "다크 모드 페이지 배경" },
  { name: "Raised Steel", value: "#111C2E", usage: "카드, 표, 폼의 표면 색" },
  { name: "Signal Blue", value: "#67A8FF", usage: "다크 모드 링크, 포커스, 주요 강조" },
  { name: "Safety Glow", value: "#FFE85A", usage: "어두운 배경에서 로고/주의 요소 강조" },
];

const typeScale = [
  { role: "Page Title", size: "32 / 42", weight: "700", sample: "고객만족을 위해 늘 최선을 다하겠습니다." },
  { role: "Section Title", size: "24 / 34", weight: "700", sample: "Special Service" },
  { role: "Sub Title", size: "18 / 28", weight: "700", sample: "렌탈방법안내" },
  { role: "Body", size: "15 / 26", weight: "400-500", sample: "오랜 경험과 노하우로 친절한 상담을 제공합니다." },
  { role: "Caption", size: "12 / 18", weight: "400", sample: "2024.07.24" },
];

const spacing = [
  ["4", "아주 작은 내부 여백, 아이콘 간격"],
  ["8", "버튼 내부 요소 간격, 라벨 주변"],
  ["12", "폼 필드 사이, 리스트 행 내부"],
  ["16", "카드 내부 기본 여백"],
  ["24", "섹션 내부 그룹 간격"],
  ["40", "주요 섹션 간격"],
  ["64", "상하 큰 여백, 히어로 하단"],
];

const boardRows = [
  ["17", "2018 구보다 KX-57 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "72"],
  ["16", "2017 구보다 KX-57 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "46"],
  ["15", "2013 구보다 KX-57 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "39"],
  ["14", "2020 구보다 U-35 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "49"],
];

const galleryItems = [
  ["간판 설치", "2024.10.06", "from-blue-400 to-yellow-300"],
  ["35/17 굴삭기 집게", "2024.07.24", "from-orange-500 to-stone-300"],
  ["공투굴삭기 집게", "2024.07.24", "from-red-500 to-slate-300"],
  ["대기중인 장비", "2024.07.24", "from-orange-400 to-sky-200"],
];

function GuideSection({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-slate-200 py-14 dark:border-slate-800">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-semibold text-[#2F7DDE] dark:text-[#67A8FF]">{eyebrow}</p>
        <h2 className="text-2xl font-bold tracking-normal text-slate-950 dark:text-slate-50 md:text-3xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export default function DesignGuidePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-[#08111F] dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-[#08111F]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="홈으로 이동">
            <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#0B5FA5] bg-[#FFE500] text-[#0B5FA5]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <strong className="block text-base leading-5">황소건설기계</strong>
              <span className="text-xs text-slate-500 dark:text-slate-400">Design Guide</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
            <a href="#concept" className="hover:text-[#0B5FA5] dark:hover:text-[#67A8FF]">컨셉</a>
            <a href="#color" className="hover:text-[#0B5FA5] dark:hover:text-[#67A8FF]">색상</a>
            <a href="#components" className="hover:text-[#0B5FA5] dark:hover:text-[#67A8FF]">컴포넌트</a>
            <a href="#screens" className="hover:text-[#0B5FA5] dark:hover:text-[#67A8FF]">화면 규칙</a>
          </nav>
          <div className="flex items-center gap-2">
            <DesignGuideThemeToggle />
            <Button asChild size="sm" className="hidden bg-[#2F7DDE] hover:bg-[#0B5FA5] sm:inline-flex">
              <a href="/">프로젝트 홈</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="border-b border-slate-200 bg-[#F7FAFD] dark:border-slate-800 dark:bg-[#0B1626]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-[#FFE500] px-3 py-1 text-sm font-bold text-[#10243A]">
              <Truck className="h-4 w-4" aria-hidden="true" />
              Construction Machinery Web Identity
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-normal text-slate-950 [word-break:keep-all] dark:text-slate-50 md:text-5xl">
              실제 장비 사진과 선명한 블루로 신뢰를 만드는 산업형 웹 디자인
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              제공된 캡처의 기존 무드를 유지하되, 색상 토큰과 타이포그래피,
              게시판, 갤러리, 상담 폼까지 재사용 가능한 기준으로 정리했습니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="gap-2 bg-[#2F7DDE] hover:bg-[#0B5FA5]">
                디자인 토큰 보기
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" className="border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">
                컴포넌트 예시 확인
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="h-8 bg-[#2F7DDE]" />
            <div
              className="flex min-h-[320px] items-end bg-cover bg-center p-6"
              style={{ backgroundImage: "url('/design-references/main-page.png')" }}
            >
              <div className="w-full rounded-md border-4 border-[#0B5FA5] bg-white/90 p-5 text-center shadow-lg dark:border-[#67A8FF] dark:bg-slate-950/90">
                <p className="text-3xl font-bold text-slate-950 dark:text-slate-50">구보다건설기계</p>
                <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5">
                  {["건설 기계", "굴삭기 대여", "중장비 대여", "미니굴삭기대여", "중고 매매"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-md bg-[#0B7C96] px-3 py-3 text-sm font-bold text-white"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <GuideSection id="concept" eyebrow="01. Visual Direction" title="캡처에서 읽은 핵심 컨셉">
          <div className="grid gap-5 md:grid-cols-3">
            {conceptCards.map(({ title, body, icon: Icon }) => (
              <article key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#EAF3FF] text-[#2F7DDE] dark:bg-[#123B66] dark:text-[#67A8FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {references.map((item) => (
              <figure key={item.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
                <Image
                  src={item.image}
                  alt={`${item.title} 캡처`}
                  width={420}
                  height={280}
                  className="h-44 w-full object-cover object-top"
                />
                <figcaption className="p-4">
                  <strong className="text-sm text-slate-950 dark:text-slate-50">{item.title}</strong>
                  <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{item.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </GuideSection>

        <GuideSection id="color" eyebrow="02. Color System" title="산업용 신뢰감을 위한 색상 토큰">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {colors.map((color) => (
              <article key={color.name} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
                <div className="h-24" style={{ backgroundColor: color.value }} />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <strong className="text-sm text-slate-950 dark:text-slate-50">{color.name}</strong>
                    <code className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-300">{color.value}</code>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{color.usage}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 bg-[#F2F4F6] p-6 dark:border-slate-700 dark:bg-[#111C2E]">
            <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">권장 배색 비율</h3>
            <div className="mt-5 grid overflow-hidden rounded-md border border-slate-200 dark:border-slate-700 md:grid-cols-[52%_22%_10%_8%_8%]">
              <div className="bg-white p-5 text-sm font-semibold dark:bg-slate-950 dark:text-slate-100">White / Concrete 52%</div>
              <div className="bg-[#2F7DDE] p-5 text-sm font-semibold text-white">Blue 22%</div>
              <div className="bg-[#FFE500] p-5 text-sm font-semibold text-slate-950">Yellow</div>
              <div className="bg-[#E95F23] p-5 text-sm font-semibold text-white">Orange</div>
              <div className="bg-[#1598A8] p-5 text-sm font-semibold text-white">Teal</div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {darkColors.map((color) => (
              <article key={color.name} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
                <div className="h-20" style={{ backgroundColor: color.value }} />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <strong className="text-sm text-slate-950 dark:text-slate-50">{color.name}</strong>
                    <code className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-300">{color.value}</code>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{color.usage}</p>
                </div>
              </article>
            ))}
          </div>
        </GuideSection>

        <GuideSection id="type" eyebrow="03. Typography" title="읽기 쉬운 한국어 정보형 타이포그래피">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <p className="text-sm font-semibold text-[#2F7DDE] dark:text-[#67A8FF]">Font Recommendation</p>
              <h3 className="mt-3 text-3xl font-bold text-slate-950 dark:text-slate-50">Pretendard 또는 Noto Sans KR</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                기존 캡처처럼 정보량이 많은 사이트에는 장식적인 폰트보다 숫자,
                한글, 영문 회사명이 모두 안정적으로 보이는 고딕 계열이 적합합니다.
              </p>
            </div>
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              {typeScale.map((item) => (
                <div key={item.role} className="grid gap-3 border-b border-slate-100 p-5 last:border-b-0 dark:border-slate-800 md:grid-cols-[140px_120px_100px_1fr]">
                  <span className="text-sm font-bold text-slate-950 dark:text-slate-50">{item.role}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{item.size}px</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{item.weight}</span>
                  <span className="text-sm text-slate-700 dark:text-slate-300">{item.sample}</span>
                </div>
              ))}
            </div>
          </div>
        </GuideSection>

        <GuideSection id="components" eyebrow="04. Components" title="버튼, 폼, 게시판, 갤러리 기본 규칙">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
                <LayoutGrid className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                Buttons
              </h3>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-md bg-[#2F7DDE] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B5FA5]">
                  바로가기
                </button>
                <button className="rounded-md border border-[#2F7DDE] bg-white px-5 py-3 text-sm font-bold text-[#2F7DDE] hover:bg-[#EAF3FF] dark:bg-slate-950 dark:text-[#67A8FF] dark:hover:bg-[#123B66]">
                  목록
                </button>
                <button className="rounded-md bg-[#FFE500] px-5 py-3 text-sm font-bold text-slate-950 hover:bg-[#F6D700]">
                  강조 문의
                </button>
                <button className="rounded-md bg-slate-700 px-5 py-3 text-sm font-bold text-white hover:bg-slate-900">
                  TOP
                </button>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                버튼 반경은 6-8px로 유지하고, 주요 CTA는 파랑, 전화/즉시문의처럼
                시선을 끌어야 하는 요소에는 노랑을 제한적으로 사용합니다.
              </p>
            </article>

            <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
                <MessageSquareText className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                Consultation Form
              </h3>
              <div className="space-y-3">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">이름</span>
                  <input className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#2F7DDE] focus:ring-2 focus:ring-[#2F7DDE]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">문의사항</span>
                  <textarea className="min-h-20 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#2F7DDE] focus:ring-2 focus:ring-[#2F7DDE]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
                </label>
                <button className="w-full rounded-md bg-[#2F7DDE] px-5 py-3 text-sm font-bold text-white">
                  상담신청
                </button>
              </div>
            </article>

            <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E] lg:col-span-2">
              <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <ListFilter className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                  Board List
                </h3>
                <div className="flex gap-2">
                  <select className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
                    <option>제목+내용</option>
                  </select>
                  <div className="flex h-10 overflow-hidden rounded-md border border-slate-300 dark:border-slate-700">
                    <input className="w-44 bg-white px-3 text-sm outline-none dark:bg-slate-950 dark:text-slate-100" aria-label="검색어" />
                    <button className="flex w-10 items-center justify-center bg-slate-700 text-white dark:bg-[#2F7DDE]" aria-label="검색">
                      <Search className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-[70px_1fr_130px_90px_70px] bg-slate-50 px-4 py-3 text-center text-sm font-bold text-slate-800 dark:bg-slate-950 dark:text-slate-100">
                  <span>번호</span>
                  <span>제목</span>
                  <span>작성자</span>
                  <span>등록일</span>
                  <span>조회</span>
                </div>
                {boardRows.map((row) => (
                  <div key={row[0]} className="grid grid-cols-[70px_1fr_130px_90px_70px] border-t border-slate-100 px-4 py-3 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {row.map((cell, index) => (
                      <span key={`${row[0]}-${cell}`} className={index === 1 ? "text-left text-slate-700 dark:text-slate-200" : ""}>
                        {cell}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E] lg:col-span-2">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
                <ImageIcon className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                Gallery Cards
              </h3>
              <div className="grid gap-4 md:grid-cols-4">
                {galleryItems.map(([title, date, gradient]) => (
                  <figure key={title}>
                    <div className={`aspect-[4/3] rounded-md bg-gradient-to-br ${gradient} p-3`}>
                      <div className="h-full rounded border border-white/60 bg-white/20" />
                    </div>
                    <figcaption className="mt-3">
                      <strong className="text-sm text-[#2F7DDE] dark:text-[#67A8FF]">{title}</strong>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{date}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </article>
          </div>
        </GuideSection>

        <GuideSection id="layout" eyebrow="05. Layout Rules" title="간격, 라운드, 그림자 기준">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <h3 className="text-lg font-bold">Spacing Scale</h3>
              <div className="mt-5 space-y-3">
                {spacing.map(([size, usage]) => (
                  <div key={size} className="grid grid-cols-[60px_1fr] items-center gap-4">
                    <code className="text-sm text-slate-500 dark:text-slate-400">{size}px</code>
                    <div className="flex items-center gap-3">
                      <span className="block h-5 rounded-sm bg-[#2F7DDE]" style={{ width: `${Number(size) * 2}px` }} />
                      <span className="text-sm text-slate-600 dark:text-slate-300">{usage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <h3 className="text-lg font-bold">Shape & Elevation</h3>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {[
                  "카드와 버튼은 6-8px radius를 기본으로 사용합니다.",
                  "목록과 표는 그림자보다 얇은 라인으로 정돈합니다.",
                  "안내문처럼 긴 콘텐츠는 흰 문서 패널과 은은한 그림자를 사용합니다.",
                  "히어로 이미지는 화면 폭을 넓게 쓰고, 텍스트는 별도 패널로 명확히 분리합니다.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <h3 className="text-lg font-bold">Main Fill Rule</h3>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {[
                  "공통 페이지 셸은 flex min-h-screen flex-col을 사용합니다.",
                  "히어로 아래 본문 band는 w-full flex-1로 전체 폭과 남은 높이를 채웁니다.",
                  "내용이 짧은 페이지도 푸터 위에 빈 공간이 남지 않게 합니다.",
                  "실제 콘텐츠 폭만 max-w-7xl mx-auto로 제한합니다.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GuideSection>

        <GuideSection id="screens" eyebrow="06. Screen Patterns" title="화면별 적용 방향">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["메인 페이지", "장비 사진 풀폭 히어로, 중앙 서비스 퀵버튼, 공지/상담/지도 섹션으로 구성합니다."],
              ["사업안내", "큰 대표 사진 아래 흰 문서형 패널을 두고, 파란 라벨로 절차와 특징을 나눕니다."],
              ["중고매매", "검색 영역과 표를 상단에 붙이고, 행 높이를 일정하게 유지해 빠른 스캔을 돕습니다."],
              ["포토갤러리", "4열 썸네일을 기본으로, 제목은 파랑 링크 스타일, 날짜는 작은 회색 캡션으로 둡니다."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950 dark:text-slate-50">
                  <Building2 className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
                <a href="#concept" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#2F7DDE] dark:text-[#67A8FF]">
                  레퍼런스 확인
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </GuideSection>
      </div>
    </main>
  );
}
