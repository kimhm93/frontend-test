---
name: docs
description: Use when adding or changing README, architecture docs, setup guides, or project Markdown documentation in this project.
---

# Docs Skill

## Objective

프로젝트 문서를 한글로 작성하고, 새 기능의 사용 방법과 유지보수 기준을 빠르게 이해할 수 있게 한다.

## Scope

- `README.md`
- `docs/`
- 기타 프로젝트 Markdown 문서

## Constraints

- Markdown 문서는 한글로 작성한다.
- 새 계층이나 라이브러리를 추가하면 폴더 구조와 사용 예시를 문서에 반영한다.
- 데이터 통신 방식을 추가하거나 바꾸면 SEO에 영향을 주는 데이터와 클라이언트 전용 데이터를 구분해 문서화한다.
- 실행 명령은 복사해서 바로 쓸 수 있는 코드 블록으로 제공한다.
- 구현 세부 설명은 길게 늘리지 말고 유지보수에 필요한 기준을 우선한다.

## Checklist

- 새 기능의 목적, 위치, 사용 방법이 문서에 들어갔는지 확인한다.
- 검색엔진 노출이 중요한 페이지에서 어떤 데이터 소스를 서버 렌더링에 사용할지 설명했는지 확인한다.
- `npm run lint`
- `npm run build`
