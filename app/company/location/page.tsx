import { MapPin, Phone } from "lucide-react";
import dynamic from "next/dynamic";

import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

const NaverMapView = dynamic(
  () => import("@/components/common/naver-location-map").then((module) => module.NaverMapView),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[420px] items-center justify-center bg-slate-100 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">
        네이버 지도를 불러오는 중입니다.
      </div>
    ),
  },
);

const locations = [
  {
    name: "황소건설기계 양주 본점",
    address: "경기 양주시 평화로 1800",
    lat: 37.849632751638,
    lng: 127.0550152849,
  },
  {
    name: "황소건설기계 포천 지점",
    address: "경기 포천시 소흘읍 호국로 564",
    lat: 37.8225432,
    lng: 127.1394184,
  },
];

export default function LocationPage() {
  return (
    <SubpageShell activePath="/company" eyebrow="회사소개" title="오시는길">
      <SectionHeading
        title="찾아오시는 길"
        description="방문 전 전화 상담을 주시면 장비 확인과 상담 일정을 더 빠르게 안내해 드립니다."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
          <NaverMapView height={460} locations={locations} zoom={12} />
        </div>
        <div className="space-y-4">
          {[
            ["양주 본점", "경기 양주시 평화로 1800"],
            ["포천 지점", "경기 포천시 소흘읍 호국로 564"],
          ].map(([title, address]) => (
            <article key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <h3 className="flex items-center gap-2 text-lg font-black">
                <MapPin className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
                {title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{address}</p>
            </article>
          ))}
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
            <h3 className="flex items-center gap-2 text-lg font-black">
              <Phone className="h-5 w-5 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
              전화문의
            </h3>
            <p className="mt-3 text-2xl font-black">1800-1514</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">031-858-4545 / 031-543-0660</p>
          </article>
        </div>
      </div>
    </SubpageShell>
  );
}
