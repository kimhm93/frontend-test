import Image from "next/image";
import { ArrowRight, ClipboardList, MapPin, MessageSquareText, Truck } from "lucide-react";

import { ConstructionFooter, ConstructionHeader } from "@/components/common/construction-site";
import { MainPromotionSwiper } from "@/components/common/main-promotion-swiper";

const galleryItems = [
  ["간판 설치", "2024.10.06"],
  ["35/17 굴삭기 집게", "2024.07.24"],
  ["공투굴삭기 집게", "2024.07.24"],
  ["대기중인 장비", "2024.07.24"],
];

const notices = [
  "2018 구보다 KX-57 미니굴삭기 판매합니다.",
  "2017 구보다 KX-57 미니굴삭기 판매합니다.",
  "2020 구보다 U-35 미니굴삭기 판매합니다.",
  "57 굴삭기 중고매매",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-[#08111F] dark:text-slate-100">
      <ConstructionHeader activePath="/" />

      <MainPromotionSwiper />

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold text-[#2F7DDE] dark:text-[#67A8FF]">Special Service</p>
          <h2 className="mt-2 text-3xl font-black tracking-normal">장비 대여부터 중고 매매까지 한 번에</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {galleryItems.map(([title, date], index) => (
            <a key={title} href="/gallery" className="group block">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
                <Image
                  src="/design-references/photo-gallery.png"
                  alt={`${title} 예시 이미지`}
                  width={360}
                  height={240}
                  className="h-40 w-full object-cover transition-transform group-hover:scale-105"
                  style={{ objectPosition: `${20 + index * 18}% top` }}
                />
                <div className="p-4">
                  <strong className="text-[#2F7DDE] dark:text-[#67A8FF]">{title}</strong>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{date}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#F7FAFD] py-14 dark:bg-[#0B1626]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 md:px-8">
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
            <Truck className="h-8 w-8 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-black">회사소개</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              고객 만족을 위해 늘 최선을 다하는 건설기계 전문 업체입니다.
            </p>
            <a href="/company/greeting" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#2F7DDE]">
              바로가기 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
            <ClipboardList className="h-8 w-8 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-black">공지사항</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {notices.map((notice) => (
                <li key={notice} className="truncate border-b border-slate-100 pb-2 last:border-b-0 dark:border-slate-800">
                  {notice}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
            <MessageSquareText className="h-8 w-8 text-[#2F7DDE] dark:text-[#67A8FF]" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-black">예약문의안내</h3>
            <p className="mt-4 text-3xl font-black leading-tight">1800-1514</p>
            <p className="mt-2 text-lg font-bold text-slate-600 dark:text-slate-300">031-858-4545</p>
            <p className="text-lg font-bold text-slate-600 dark:text-slate-300">031-543-0660</p>
            <a href="/consultation" className="mt-5 inline-flex rounded-md bg-[#2F7DDE] px-4 py-2 text-sm font-bold text-white">
              상담신청
            </a>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
          <div className="flex items-center gap-2 bg-[#2F7DDE] px-6 py-4 font-black text-white">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            경기 양주시 평화로 1800
          </div>
          <div className="flex min-h-72 items-center justify-center bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            지도 영역
          </div>
        </div>
      </section>

      <ConstructionFooter />
    </main>
  );
}
