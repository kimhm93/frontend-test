import type { SiteTemplate } from "@/lib/api/site-api";

export const staticSiteTemplates: SiteTemplate[] = [
  {
    id: "landing",
    name: "랜딩 페이지",
    description: "서비스 소개와 전환 버튼 중심의 기본 사이트",
    sectionCount: 5,
  },
  {
    id: "portfolio",
    name: "포트폴리오",
    description: "프로젝트와 프로필을 보여주는 개인 사이트",
    sectionCount: 6,
  },
  {
    id: "dashboard",
    name: "대시보드",
    description: "지표와 작업 목록을 확인하는 운영형 화면",
    sectionCount: 4,
  },
];
