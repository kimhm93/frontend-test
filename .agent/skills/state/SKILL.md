---
name: state
description: Use when adding or changing Zustand global state, shared UI state, or cross-component state actions in this project.
---

# State Skill

## Objective

zustand 기반 전역 상태를 작고 명확한 단위로 관리한다.
현재 `store/site-store.ts`의 `mode`는 `"light"` 또는 `"dark"` 테마 전환 값으로 사용한다.

## Scope

- `store/`
- 전역 상태를 사용하는 클라이언트 컴포넌트

## Constraints

- 여러 컴포넌트가 공유해야 하는 UI 상태만 `store/`에 둔다.
- 테마 모드는 `mode: "light" | "dark"` 형태를 유지한다.
- 단일 컴포넌트 안에서만 쓰는 값은 로컬 state로 유지한다.
- store에는 상태 값과 상태를 바꾸는 명확한 action을 함께 정의한다.
- store 파일은 클라이언트에서 쓰이므로 `"use client"`를 명시한다.
- 서버 데이터 캐싱은 zustand가 아니라 TanStack Query를 사용한다.
- 상태 값이나 action을 바꾸면 관련 store 테스트를 추가하거나 갱신한다.

## Checklist

- selector를 사용해 필요한 상태만 구독한다.
- 관련 store 테스트를 `npm run test`로 직접 실행한다.
- `npm run test`
- `npm run lint`
- `npm run build`
