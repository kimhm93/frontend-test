import { Search } from "lucide-react";

import { SectionHeading, SubpageShell } from "@/components/common/construction-site";

const rows = [
  ["17", "2018 구보다 KX-57 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "72"],
  ["16", "2017 구보다 KX-57 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "46"],
  ["15", "2013 구보다 KX-57 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "39"],
  ["14", "2020 구보다 U-35 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "49"],
  ["13", "2018 구보다 U-35 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "38"],
  ["12", "2020 구보다 U-30 미니굴삭기 판매합니다....", "황소건설기계", "02.06", "51"],
];

export default function UsedEquipmentPage() {
  return (
    <SubpageShell activePath="/used-equipment" eyebrow="중고매매" title="중고매매">
      <SectionHeading title="중고 장비 매물 목록" description="검색, 목록, 페이지네이션을 배치한 중고매매 게시판 틀입니다." />
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#111C2E]">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">총게시물 : 17건 [1/2 Page]</p>
          <div className="flex gap-2">
            <select className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950">
              <option>제목+내용</option>
            </select>
            <div className="flex h-10 overflow-hidden rounded-md border border-slate-300 dark:border-slate-700">
              <input className="w-44 bg-white px-3 outline-none dark:bg-slate-950" aria-label="검색어" />
              <button className="flex w-10 items-center justify-center bg-slate-700 text-white dark:bg-[#2F7DDE]" aria-label="검색">
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[760px] overflow-hidden rounded-md border border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-[80px_1fr_140px_100px_80px] bg-slate-50 px-4 py-3 text-center text-sm font-black dark:bg-slate-950">
              <span>번호</span><span>제목</span><span>작성자</span><span>등록일</span><span>조회</span>
            </div>
            {rows.map((row) => (
              <div key={row[0]} className="grid grid-cols-[80px_1fr_140px_100px_80px] border-t border-slate-100 px-4 py-3 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <span>{row[0]}</span>
                <span className="text-left text-slate-800 dark:text-slate-100">{row[1]}</span>
                <span>{row[2]}</span>
                <span>{row[3]}</span>
                <span>{row[4]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
