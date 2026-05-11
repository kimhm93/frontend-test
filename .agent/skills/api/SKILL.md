---
name: api
description: Use when adding or changing API clients, TanStack Query hooks, server data fetching, cache keys, or data communication UI in this project.
---

# API Skill

## Objective

TanStack Query 기반 데이터 조회, 캐싱, 에러 처리를 일관되게 구성한다.
검색엔진 노출이 중요한 콘텐츠 데이터는 초기 HTML에 포함되도록 서버 렌더링 또는 정적 렌더링 경로를 우선한다.

## Scope

- `lib/api/`
- `lib/config/`
- `lib/data/`
- `lib/supabase/`
- `hooks/`
- `components/providers/query-provider.tsx`
- 서버 데이터를 표시하는 클라이언트 컴포넌트

## Constraints

- 화면 컴포넌트에서 직접 `fetch`하지 않는다.
- HTTP 공통 처리는 `lib/api/http-client.ts`에 둔다.
- 엔드포인트별 함수와 응답 타입은 `lib/api`에 둔다.
- React Query 훅과 query key는 `hooks/`에 둔다.
- SEO에 중요한 제목, 설명, 상품/서비스 목록, 랜딩 페이지 본문은 클라이언트 전용 TanStack Query에만 의존하지 않는다.
- 검색엔진이 읽어야 하는 데이터는 Server Component, `generateMetadata`, 정적 데이터, 또는 서버 API 경로에서 먼저 가져온다.
- TanStack Query는 로그인 후 관리 화면, 사용자 상호작용 데이터, 실시간성 보강, 클라이언트 캐싱에 우선 사용한다.
- 실제 API 주소는 `NEXT_PUBLIC_API_BASE_URL` 같은 환경 변수로 분리한다.
- 정적 하드코딩 데이터와 Supabase 데이터는 `NEXT_PUBLIC_DATA_SOURCE`로 전환한다.
- 광고용 정적 데이터는 `lib/data`, Supabase 클라이언트는 `lib/supabase`에 둔다.
- 서버 데이터 캐싱은 zustand에 넣지 않는다.
- 데이터 변환, 데이터 소스 분기, API 에러 처리 로직을 바꾸면 테스트를 추가하거나 갱신한다.

## Checklist

- 로딩, 에러, 성공 상태를 모두 처리한다.
- SEO 대상 콘텐츠가 로딩 스피너만 있는 초기 HTML로 남지 않는지 확인한다.
- 페이지별 `metadata` 또는 `generateMetadata`가 데이터 소스와 일관되는지 확인한다.
- fallback 데이터가 있다면 실제 API 연결 방식도 문서화한다.
- 관련 로직 테스트를 `npm run test`로 직접 실행한다.
- `npm run test`
- `npm run lint`
- `npm run build`
