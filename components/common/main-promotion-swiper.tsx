"use client";

import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const promotionSlides = [
  {
    title: "현장에 강한 건설기계 파트너",
    eyebrow: "황소건설기계",
    description: "굴삭기, 미니굴삭기, 중장비 대여부터 중고 매매까지 현장 일정에 맞춰 빠르게 상담합니다.",
    image: "/promotion/equipment-line.png",
    position: "center center",
    size: "cover",
    cta: "사업안내 보기",
    href: "/business",
  },
  {
    title: "보유 장비를 한눈에 확인하세요",
    eyebrow: "장비 대여 · 중고 매매",
    description: "실제 장비 사진 기반으로 대여 가능 장비와 매물 현황을 정리해 신뢰감 있게 보여줍니다.",
    image: "/promotion/equipment-yard.png",
    position: "center center",
    size: "cover",
    cta: "중고매매 보기",
    href: "/used-equipment",
  },
  {
    title: "상담부터 장비 배송까지 꼼꼼하게",
    eyebrow: "예약문의안내",
    description: "1800-1514 대표번호로 문의하시면 작업 조건에 맞는 장비와 절차를 친절하게 안내합니다.",
    image: "/promotion/service-guide.png",
    position: "center center",
    size: "cover",
    cta: "온라인상담 하기",
    href: "/consultation",
  },
];

const quickLinks = [
  { label: "건설 기계", href: "/business" },
  { label: "굴삭기 대여", href: "/business" },
  { label: "중장비 대여", href: "/business" },
  { label: "미니굴삭기대여", href: "/business" },
  { label: "중고 매매", href: "/used-equipment" },
];

export function MainPromotionSwiper() {
  return (
    <section className="relative w-full bg-slate-950">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        loop
        navigation
        pagination={{ clickable: true }}
        className="h-[620px] w-full [&_.swiper-button-next]:text-white [&_.swiper-button-prev]:text-white [&_.swiper-pagination-bullet-active]:bg-[#FFE500]"
      >
        {promotionSlides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div
              className="relative flex h-[620px] items-end bg-cover"
              style={{
                backgroundImage: `url('${slide.image}')`,
                backgroundPosition: slide.position,
                backgroundSize: slide.size,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/50 to-slate-950/15" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#08111F] dark:via-[#08111F]/80" />

              <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pb-20 md:px-8">
                <div className="max-w-2xl text-white">
                  <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-[#FFE500] px-3 py-1 text-sm font-black text-[#10243A]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    {slide.eyebrow}
                  </p>
                  <h1 className="text-4xl font-black leading-tight tracking-normal [word-break:keep-all] md:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-xl text-base font-medium leading-7 text-blue-50 md:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={slide.href}
                      className="inline-flex items-center gap-2 rounded-md bg-[#2F7DDE] px-5 py-3 text-sm font-black text-white shadow-lg hover:bg-[#0B5FA5]"
                    >
                      {slide.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="tel:1800-1514"
                      className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/12 px-5 py-3 text-sm font-black text-white backdrop-blur hover:bg-white/20"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      1800-1514
                    </a>
                  </div>
                </div>

              
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
