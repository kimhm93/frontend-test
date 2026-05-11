---
name: frontend
description: Use when changing Next.js App Router pages, layouts, providers, or reusable frontend composition in this project.
---

# Frontend Skill

## Objective

Next.js App Router 기준으로 페이지와 레이아웃을 안정적으로 구성하고, 화면 조립 책임을 명확히 분리한다.
검색엔진 노출이 중요한 페이지는 초기 HTML만으로도 핵심 콘텐츠와 메타데이터를 이해할 수 있게 만든다.

## Scope

- `app/`
- `components/common/`
- `components/providers/`
- `hooks/`

## Constraints

- 페이지 컴포넌트는 섹션 조립과 콘텐츠 전달에 집중한다.
- 랜딩 페이지, 상세 페이지, 목록 페이지처럼 SEO가 중요한 화면은 Server Component를 우선 사용한다.
- SEO 핵심 콘텐츠를 `"use client"` 컴포넌트 안에서만 비동기 조회하지 않는다.
- 페이지 제목, 설명, canonical, Open Graph 같은 메타데이터는 `metadata` 또는 `generateMetadata`로 관리한다.
- 반복되는 UI는 `components/common`으로 분리한다.
- 앱 전체 Provider는 `components/providers`에 두고 `app/layout.tsx`에서 연결한다.
- 프로젝트 내부 import는 `@/` alias를 사용한다.
- 클라이언트 훅이나 브라우저 상태를 쓰는 컴포넌트에는 `"use client"`를 명시한다.
- UI 로직, Provider 동작, 사용자 상호작용 로직을 바꾸면 Testing Library 또는 순수 로직 테스트를 추가하거나 갱신한다.

## Checklist

- 새 UI가 모바일과 데스크톱에서 레이아웃을 깨지 않는지 확인한다.
- SEO 대상 페이지의 핵심 텍스트가 서버 렌더링 HTML에 포함되는지 확인한다.
- 관련 로직 테스트를 `npm run test`로 직접 실행한다.
- `npm run test`
- `npm run lint`
- `npm run build`
