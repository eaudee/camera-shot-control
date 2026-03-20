# CLAUDE.md

> AI 코딩 어시스턴트를 위한 프로젝트 컨텍스트 및 작업 지침

---

## 프로젝트 개요

**Camera Shot Reference** — 이미지 프롬프트 작성 시 카메라 용어(샷 사이즈, 앵글, 포지션)를 빠르게 참조하고, 드래그 앤 드롭으로 파라미터를 조합해 프롬프트를 자동 생성하는 웹앱.

- **타겟 유저**: AI 이미지/영상 생성 작업자, 애니메이터, 프롬프트 엔지니어
- **배포 형태**: Public URL (로그인 없음, 누구나 접근 가능)
- **스택**: Next.js (App Router) + TypeScript + Tailwind CSS

---

## 기술 스택

```
Frontend   Next.js 14+ (App Router), TypeScript, Tailwind CSS
State      Zustand (전역 파라미터 상태)
DnD        @dnd-kit/core + @dnd-kit/sortable
Animation  Framer Motion (카드 드래그 피드백)
배포        Vercel (정적 + SSR 혼합)
백엔드      없음 — 모든 상태는 클라이언트, URL 파라미터로 공유
```

---

## 디렉토리 구조

```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃, 폰트, 메타
│   ├── page.tsx            # 메인 페이지 (빌더 화면)
│   └── globals.css
├── components/
│   ├── card/
│   │   ├── ShotCard.tsx    # 개별 카메라 용어 카드
│   │   └── CardGrid.tsx    # 카테고리별 카드 그리드
│   ├── builder/
│   │   ├── DropZone.tsx    # 드래그 드롭 수신 영역 (New / Edit 모드)
│   │   ├── ParamRow.tsx    # Rotation/Tilt/Zoom 슬라이더 행
│   │   └── PromptOutput.tsx # 생성된 프롬프트 출력 + 복사 버튼
│   ├── preview/
│   │   └── ImagePreview.tsx # URL 붙여넣기 이미지 미리보기
│   └── ui/
│       ├── Badge.tsx
│       ├── CopyButton.tsx
│       └── TabBar.tsx      # New Image / Edit Image 탭
├── data/
│   └── shots.ts            # 모든 카메라 용어 데이터 (타입 포함)
├── hooks/
│   ├── usePromptBuilder.ts # 선택된 파라미터 → 프롬프트 문자열 생성
│   └── useImagePreview.ts  # 이미지 URL 상태 관리
├── store/
│   └── builderStore.ts     # Zustand 스토어 (드롭존 상태, 선택값)
├── types/
│   └── shot.ts             # ShotCard, Category, BuilderMode 타입
└── utils/
    └── promptFormatter.ts  # 프롬프트 조합 로직
```

---

## 데이터 모델

```typescript
// types/shot.ts

export type Category =
  | 'shot_size'
  | 'angle'
  | 'lens'
  | 'composition'
  | 'special'
  | 'rotation'
  | 'tilt'
  | 'zoom'

export type BuilderMode = 'new' | 'edit'

export interface ShotCard {
  id: string
  abbr?: string          // "CU", "EWS" 등 약어
  name: string           // "Close-Up"
  nameKo: string         // "클로즈업"
  description: string    // 한국어 설명
  category: Category
  promptKeywords: string[]  // 프롬프트에 삽입되는 영어 키워드 배열
  // Angles 2.0 파라미터 (rotation/tilt/zoom 카테고리만 해당)
  rotationDeg?: number
  tiltDeg?: number
  zoomValue?: number
}
```

---

## 핵심 기능 명세

### 1. 카드 브라우저
- 카테고리 탭으로 필터링 (샷사이즈 / 앵글 / 렌즈 / 구도 / 특수 / 포지션)
- 각 카드: 약어 뱃지, 이름, 설명, 프롬프트 키워드 표시
- 카드 클릭 시 즉시 드롭존에 추가 (드래그 없이도 동작)

### 2. 드래그 앤 드롭 빌더
- **두 개의 드롭존**:
  - `New Image` — 새 이미지 생성용 파라미터 조합
  - `Edit Image` — 기존 이미지 수정용 (Rotation/Tilt/Zoom 슬라이더 포함)
- 카드를 드롭존으로 드래그하면 파라미터 추가
- 드롭존 내 카드 순서 재정렬 가능
- 카드 제거: 드롭존 밖으로 드래그 또는 × 버튼

### 3. Edit Image 모드 전용 — Angles 2.0 파라미터
- **Rotation** 슬라이더: 0° ~ 360° (기본 0°)
- **Tilt** 슬라이더: -90° ~ +90° (기본 0°)
- **Zoom** 슬라이더: -10 ~ +10 (기본 0)
- 포지션 카드를 드롭하면 해당 슬라이더 값 자동 세팅
- 슬라이더 값 → 프롬프트 키워드 자동 매핑

### 4. 프롬프트 자동 생성
- 드롭존의 카드 순서대로 `promptKeywords` 조합
- Edit 모드: Angles 파라미터 값도 프롬프트에 포함
- 원클릭 복사 버튼
- URL 파라미터(`?p=...`)로 현재 설정 공유 가능

### 5. 이미지 미리보기
- URL 붙여넣기로 이미지 로드
- Edit 모드에서 이미지 옆에 파라미터 패널 배치
- 이미지 로드 실패 시 graceful fallback

---

## 컴포넌트 규칙

- **Server Component 우선**: 데이터가 정적이면 SC로. 인터랙션 있으면 `'use client'`
- **`shots.ts` 데이터는 절대 컴포넌트 안에 인라인 작성 금지** — 항상 import
- **Tailwind만 사용**: CSS 모듈, styled-components 사용 금지
- **shadcn/ui 사용 가능**: 필요 시 `npx shadcn@latest add [component]`로 추가
- **드래그 상태는 Zustand에**: props drilling 금지

---

## 프롬프트 생성 규칙 (`promptFormatter.ts`)

```typescript
// New Image 모드 예시 출력:
// "low angle shot, close-up portrait, shallow depth of field, rule of thirds"

// Edit Image 모드 예시 출력:
// "three-quarter angle, low angle, close-up, rotation: 45deg, tilt: -30deg"

// 규칙:
// 1. 선택된 카드의 promptKeywords[0] (첫 번째 키워드)를 기본 사용
// 2. Angles 파라미터는 마지막에 추가
// 3. 중복 키워드 자동 제거
// 4. 소문자, 쉼표+공백으로 구분
```

---

## 환경 변수

현재 없음. 추후 이미지 생성 API 연동 시 추가.

```env
# .env.local (미래)
# NEXT_PUBLIC_IMAGE_API_URL=
```

---

## 코딩 컨벤션

- TypeScript strict mode 활성화
- 함수형 컴포넌트 + hooks만 사용
- 파일명: PascalCase (컴포넌트), camelCase (훅/유틸)
- `any` 타입 사용 금지
- 컴포넌트 props는 항상 interface로 명시
- 에러 바운더리: 이미지 미리보기 영역에만 적용
