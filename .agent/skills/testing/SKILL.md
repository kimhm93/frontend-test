---
name: testing
description: Use when adding or changing Vitest tests, test setup, mocks, logic verification, or regression tests in this project.
---

# Testing Skill

## Objective

Vitest 기반 테스트로 핵심 로직과 상태 전환을 빠르게 검증한다.
로직을 추가하거나 수정할 때는 테스트 코드도 함께 추가 또는 갱신하고, 직접 테스트 명령을 실행한다.

## Scope

- `tests/`
- `vitest.config.ts`
- 테스트 대상 로직이 있는 `store/`, `lib/`, `hooks/`, `components/`

## Constraints

- 테스트 파일은 `tests/**/*.test.ts` 또는 `tests/**/*.test.tsx` 형태로 둔다.
- 순수 로직은 DOM 없이 검증하고, React 컴포넌트는 Testing Library로 사용자 관점에서 검증한다.
- 환경변수 의존 로직은 `vi.stubEnv`와 `vi.unstubAllEnvs`로 테스트 간 상태를 분리한다.
- 모듈 캐시가 영향을 주는 테스트는 `vi.resetModules`를 사용한다.
- 네트워크 요청은 실제 외부 API를 호출하지 않고 mock 또는 static 모드로 검증한다.
- 로직 변경, 상태 변경, 데이터 변환, 환경변수 분기, API 어댑터 변경에는 관련 테스트를 반드시 추가하거나 갱신한다.
- 버그를 고칠 때는 먼저 실패를 재현하는 회귀 테스트를 추가한 뒤 수정한다.
- 테스트를 생략해야 하는 경우에는 이유와 남은 위험을 명확히 남긴다.

## Checklist

- 변경한 로직을 검증하는 테스트가 있는지 확인한다.
- `npm run test`
- `npm run lint`
- `npm run build`
- 전체 확인이 필요하면 `npm run verify`
