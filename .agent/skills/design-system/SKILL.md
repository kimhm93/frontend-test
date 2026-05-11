---
name: design-system
description: Use when changing shadcn/ui components, Tailwind CSS tokens, shared visual components, or styling rules in this project.
---

# Design System Skill

## Objective

shadcn/ui와 Tailwind CSS 기반 디자인 시스템을 일관되게 유지한다.

## Scope

- `components/ui/`
- `components/common/`
- `app/globals.css`
- `tailwind.config.ts`
- `components.json`

## Constraints

- shadcn/ui 기반 원자 컴포넌트는 `components/ui`에 둔다.
- 여러 화면에서 재사용되는 조합 컴포넌트는 `components/common`에 둔다.
- 색상, radius, 공통 토큰은 `app/globals.css`와 `tailwind.config.ts`에서 관리한다.
- Tailwind breakpoint는 기본값이어도 `tailwind.config.ts`에 명시된 값을 기준으로 사용한다.
- Tailwind가 클래스를 감지해야 하는 새 계층을 만들면 `tailwind.config.ts`의 `content`에 추가한다.
- CSS 전역 변경은 최소화하고, 가능한 컴포넌트 클래스 조합으로 해결한다.

## Checklist

- `@tailwind`, `@layer`, `@apply`는 Tailwind 전용 문법이므로 제거하지 않는다.
- `npm run lint`
- `npm run build`
