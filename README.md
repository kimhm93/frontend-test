# fontend-templete

Next.js와 shadcn/ui를 기반으로 웹 사이트 제작 자동화를 시작하기 위한 기본 틀입니다.
공통 컴포넌트를 분리해 반복 제작 시 유지보수하기 쉽게 구성했습니다.

## 기술 스택

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui 방식의 로컬 UI 컴포넌트
- zustand 전역 상태 관리
- TanStack Query 데이터 통신
- Supabase 선택형 데이터 저장소
- Vitest 로직 테스트

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.
Codex 인앱 브라우저처럼 외부 호스트 바인딩이 필요하면 아래 명령을 사용합니다.

```bash
npm run dev:host
```

이 경우 브라우저에서 `http://localhost:3001`로 접속합니다.

## 폴더 구조

- `app/`: Next.js 라우트, 레이아웃, 전역 스타일
- `components/ui/`: shadcn/ui 기반 기본 UI 컴포넌트
- `components/common/`: 여러 페이지에서 재사용하는 공통 컴포넌트
- `components/providers/`: 전역 Provider 컴포넌트
- `hooks/`: TanStack Query 같은 재사용 훅
- `lib/`: 공통 유틸 함수
- `lib/api/`: API 요청 함수와 데이터 타입
- `lib/config/`: 프로젝트 동작 방식을 바꾸는 설정 유틸
- `lib/data/`: 하드코딩 정적 데이터
- `lib/supabase/`: Supabase 클라이언트
- `store/`: zustand 기반 전역 테마 상태 관리
- `tests/`: 로직과 컴포넌트 테스트
- `.agent/skills/`: 작업 영역별 아키텍처 규칙
- `docs/`: 프로젝트 운영과 구조 설명 문서

## 경로 별칭

TypeScript 설정에서 `@/*` 별칭을 프로젝트 루트로 연결했습니다.
파일을 가져올 때 상대 경로 대신 아래처럼 사용할 수 있습니다.

```tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSiteStore } from "@/store/site-store";
import { useSiteTemplates } from "@/hooks/use-site-templates";
```

## 반응형 기준

Tailwind 기본 breakpoint를 [tailwind.config.ts](/Users/mongtak/Desktop/project/ai-test/test-2/tailwind.config.ts)에 명시해 사용합니다.

```txt
sm: 640px 이상
md: 768px 이상
lg: 1024px 이상
xl: 1280px 이상
2xl: 1536px 이상
```

예를 들어 `sm:text-5xl`은 화면 너비가 640px 이상일 때 적용됩니다.

## 데이터 소스 선택

이 템플릿은 두 가지 방식으로 데이터를 사용할 수 있습니다.

- `static`: 광고용 랜딩 페이지처럼 코드에 포함된 하드코딩 데이터를 사용합니다.
- `supabase`: Supabase `templates` 테이블에서 데이터를 조회합니다.

프로젝트 루트에 `.env.local`을 만들고 원하는 방식을 선택합니다.

```bash
NEXT_PUBLIC_DATA_SOURCE=static
```

Supabase를 사용할 때는 아래처럼 설정합니다.

```bash
NEXT_PUBLIC_DATA_SOURCE=supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Supabase에는 예시 기준으로 `templates` 테이블이 필요합니다.

```sql
create table templates (
  id text primary key,
  name text not null,
  description text not null,
  section_count integer not null
);
```

## 유지보수 원칙

- 페이지는 조립 역할에 집중합니다.
- 반복되는 UI는 `components/common` 또는 `components/ui`로 이동합니다.
- 디자인 토큰은 `app/globals.css`와 `tailwind.config.ts`에서 관리합니다.
- 라이트/다크 모드는 `store/`의 zustand store에서 관리하고 `ThemeProvider`가 HTML 클래스에 반영합니다.
- 서버 데이터 조회와 캐싱은 TanStack Query 훅으로 분리해 `hooks/`에서 관리합니다.
- 작업을 시작하기 전 관련 `.agent/skills/*/SKILL.md`를 읽고 영역별 규칙을 따릅니다.
- 중요한 기능에는 간단한 주석을 남겨 다음 작업자가 빠르게 의도를 파악할 수 있게 합니다.

## 테스트

로직 검증은 Vitest를 사용합니다.
로직을 추가하거나 수정할 때는 관련 테스트를 함께 추가하거나 갱신하고 직접 실행합니다.

```bash
npm run test
```

개발 중 변경 사항을 계속 감시하려면 아래 명령을 사용합니다.

```bash
npm run test:watch
```

기본 테스트는 zustand 테마 상태, 데이터 소스 설정, static 템플릿 조회 로직을 검증합니다.

테스트, 린트, 빌드를 한 번에 확인하려면 아래 명령을 사용합니다.

```bash
npm run verify
```

## API 연결

데이터 조회는 `lib/api`에서 담당하고, 화면은 `hooks`의 TanStack Query 훅을 통해 데이터를 사용합니다.
저장소가 `static`에서 `supabase`로 바뀌어도 화면 컴포넌트는 같은 훅을 사용합니다.

## SEO와 데이터 통신

검색엔진 노출이 중요한 페이지는 핵심 콘텐츠가 초기 HTML에 포함되도록 구성합니다.

- 랜딩 페이지의 제목, 설명, 주요 섹션 문구는 Server Component 또는 정적 데이터로 먼저 렌더링합니다.
- Supabase 데이터를 쓰는 상세/목록 페이지는 가능하면 서버에서 먼저 조회하고 `generateMetadata`에 같은 데이터를 반영합니다.
- TanStack Query는 관리 화면, 필터링, 사용자 상호작용, 클라이언트 캐싱에 우선 사용합니다.
- 검색엔진이 읽어야 하는 본문을 클라이언트 로딩 이후에만 표시하지 않습니다.

## 스타일 문제 해결

개발 서버를 켠 상태에서 `npm run build`를 실행하면 `.next` 산출물이 프로덕션 빌드 기준으로 덮이면서 개발 서버의 CSS 경로가 일시적으로 깨질 수 있습니다.
이때는 개발 서버를 종료한 뒤 다시 실행합니다.

```bash
npm run dev:host
```

VS Code에서 `Unknown at rule @tailwind` 경고가 보이면 워크스페이스 설정인 `.vscode/settings.json`이 적용되는지 확인합니다.
이 프로젝트는 Tailwind 전용 at-rule을 정상 문법으로 사용하므로 CSS 기본 린터의 unknown at-rule 경고를 끄도록 설정했습니다.
