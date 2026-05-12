import Image from "next/image";

import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

const items = [
  ["간판 설치", "2024.10.06"],
  ["35/17 굴삭기 집게", "2024.07.24"],
  ["공투굴삭기 집게", "2024.07.24"],
  ["대기중인 장비", "2024.07.24"],
  ["대기장비", "2024.07.24"],
  ["굴삭기대여", "2022.01.24"],
  ["중장비대여", "2022.01.24"],
  ["배송차량", "2021.11.22"],
];

export default function GalleryPage() {
  return (
    <SubpageShell activePath="/gallery" eyebrow="포토갤러리" title="포토갤러리">
      <SectionHeading title="현장과 장비 사진" description="실제 장비 이미지를 정돈된 썸네일 그리드로 보여주는 갤러리 페이지 틀입니다." />
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {items.map(([title, date], index) => (
          <figure key={`${title}-${index}`}>
            <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
              <Image
                src="/design-references/photo-gallery.png"
                alt={`${title} 사진`}
                width={360}
                height={270}
                className="aspect-[4/3] w-full object-cover"
                style={{ objectPosition: `${10 + index * 10}% ${index % 2 === 0 ? "top" : "center"}` }}
              />
            </div>
            <figcaption className="mt-3">
              <strong className="text-sm text-[#2F7DDE] dark:text-[#67A8FF]">{title}</strong>
              <p className="text-xs text-slate-500 dark:text-slate-400">{date}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </SubpageShell>
  );
}
