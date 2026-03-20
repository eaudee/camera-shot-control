# plan.md

> Camera Shot Reference 앱 개발 계획

---

## 목표 요약

카메라 용어 레퍼런스 카드를 드래그 앤 드롭으로 조합해 AI 이미지 프롬프트를 자동 생성하는 웹앱. New Image / Edit Image 두 모드로 나뉘며, Edit 모드는 Hailuo Angles 2.0과 동일한 Rotation · Tilt · Zoom 파라미터를 슬라이더로 제어한다.

---

## Phase 1 — 기반 세팅
**목표**: 프로젝트 뼈대 완성, 데이터 정의, 카드 UI 구현

### 1-1. 프로젝트 초기화
- [ ] `npx create-next-app@latest` (TypeScript, Tailwind, App Router)
- [ ] 디렉토리 구조 생성 (`components/`, `data/`, `hooks/`, `store/`, `types/`, `utils/`)
- [ ] `@dnd-kit/core`, `@dnd-kit/sortable`, `zustand`, `framer-motion` 설치
- [ ] Tailwind 설정 확인, 기본 폰트/색상 토큰 설정

### 1-2. 데이터 레이어
- [ ] `types/shot.ts` — `ShotCard`, `Category`, `BuilderMode` 타입 정의
- [ ] `data/shots.ts` — 전체 카메라 용어 데이터 작성
  - 샷 사이즈 9개 (EWS, WS, MWS, MS, MCU, CU, ECU, OTS, 2S)
  - 앵글 9개 (Bird's Eye, High, Eye Level, Low, Worm's, Dutch, POV, Canted, Shoulder)
  - 렌즈 6개 (Wide, Telephoto, Macro, Tilt-Shift, Bokeh, Deep Focus)
  - 구도 6개 (Rule of Thirds, Symmetrical, Leading Lines, Framing, Negative Space, Foreground)
  - 특수 9개 (Aerial, Tracking, Handheld, Dolly Zoom, Establishing, Insert, Cutaway, Silhouette, Reflection)
  - 포지션-Rotation 6개 (0° / 45° / 90° / 135° / 180° / 315°)
  - 포지션-Tilt 5개 (+90° / +45° / 0° / -45° / -90°)
  - 포지션-Zoom 3개 (Out / Neutral / In)

### 1-3. 카드 컴포넌트
- [ ] `ShotCard.tsx` — 뱃지, 이름(KO/EN), 설명, 키워드 칩 표시
- [ ] `CardGrid.tsx` — 카테고리별 그리드 렌더링
- [ ] `TabBar.tsx` — 카테고리 필터 탭 (상단 수평 스크롤)
- [ ] 카드 hover 상태, 선택됨 상태 스타일

**완료 기준**: 모든 카드가 카테고리 탭으로 필터링되어 화면에 표시됨

---

## Phase 2 — 드래그 앤 드롭 빌더
**목표**: DnD 기반 파라미터 조합 인터페이스 완성

### 2-1. Zustand 스토어
- [ ] `builderStore.ts` 구현
  ```
  - mode: 'new' | 'edit'
  - droppedCards: ShotCard[]  (드롭존에 있는 카드들)
  - rotationDeg: number
  - tiltDeg: number
  - zoomValue: number
  - actions: addCard, removeCard, reorderCards, setAngles, setMode
  ```

### 2-2. 드롭존 구현
- [ ] `DropZone.tsx` — `@dnd-kit` DnD context, sortable 리스트
- [ ] 카드 → 드롭존 드래그 이벤트 처리
- [ ] 드롭존 내 카드 순서 변경 (sortable)
- [ ] 드롭존 밖 드래그 시 카드 제거
- [ ] 카드 클릭으로도 드롭존에 추가되는 fallback

### 2-3. Angles 파라미터 패널 (Edit 모드 전용)
- [ ] `ParamRow.tsx` — Rotation / Tilt / Zoom 슬라이더 3개
- [ ] 포지션 카드 드롭 시 슬라이더 값 자동 세팅
- [ ] 슬라이더 수동 조작 시 스토어 업데이트
- [ ] 각도 값 시각화 (미니 원형 다이어그램, 선택 시)

### 2-4. New / Edit 탭 전환
- [ ] 탭 전환 시 모드 변경, 드롭존 초기화 여부 선택 가능
- [ ] Edit 모드: Angles 패널 표시, 이미지 미리보기 패널 활성화
- [ ] New 모드: Angles 패널 숨김

**완료 기준**: 카드를 드래그해 드롭존에 추가/제거/재정렬 가능. Edit 모드에서 슬라이더 조작 가능

---

## Phase 3 — 프롬프트 생성 & 출력
**목표**: 드롭존 상태 → 프롬프트 문자열 자동 변환 및 복사

### 3-1. 프롬프트 포매터
- [ ] `utils/promptFormatter.ts` 구현
  - 카드 배열 → `promptKeywords` 추출
  - Edit 모드: Rotation/Tilt/Zoom 값 텍스트 변환 후 append
  - 중복 제거, 소문자 통일, 쉼표 구분
- [ ] `hooks/usePromptBuilder.ts` — 스토어 구독 → 실시간 프롬프트 생성

### 3-2. 프롬프트 출력 UI
- [ ] `PromptOutput.tsx`
  - 생성된 프롬프트 텍스트 박스 (monospace, 선택 가능)
  - 원클릭 복사 버튼 (복사 완료 피드백 애니메이션)
  - 프롬프트 직접 편집 가능 (textarea)
- [ ] 드롭존이 비어있을 때 빈 상태 메시지

### 3-3. URL 공유
- [ ] 드롭존 상태를 URL 파라미터로 직렬화 (`?p=base64encoded`)
- [ ] 페이지 로드 시 URL 파라미터 → 스토어 복원
- [ ] 공유 버튼 (URL 복사)

**완료 기준**: 카드 선택 시 프롬프트가 실시간 업데이트. 복사 버튼 동작. URL 공유 가능

---

## Phase 4 — 이미지 미리보기
**목표**: Edit 모드에서 이미지 + 파라미터 패널 나란히 배치

### 4-1. 이미지 미리보기 컴포넌트
- [ ] `ImagePreview.tsx`
  - URL 입력 필드 (붙여넣기로 이미지 로드)
  - 로드 성공: 이미지 표시 (object-fit: contain)
  - 로드 실패: fallback UI ("이미지를 불러올 수 없습니다")
  - 로딩 스켈레톤
- [ ] `hooks/useImagePreview.ts` — URL 상태, 로딩/에러 상태 관리
- [ ] Error Boundary 적용

### 4-2. Edit 모드 레이아웃
- [ ] 데스크탑: 이미지(좌) + 파라미터 패널(우) 2열 레이아웃
- [ ] 모바일: 이미지(상) + 파라미터 패널(하) 1열 레이아웃
- [ ] 이미지 영역 비율 유지 (16:9 또는 원본 비율)

**완료 기준**: URL 붙여넣기로 이미지 표시. 파라미터 조작이 옆에서 가능

---

## Phase 5 — 마무리 & 배포
**목표**: 반응형 완성, 성능 최적화, Vercel 배포

### 5-1. 반응형 & 접근성
- [ ] 모바일 breakpoint 전체 점검 (375px~)
- [ ] 키보드 내비게이션 (탭, 엔터로 카드 선택)
- [ ] 드래그 불가 환경 대응 (터치 또는 클릭 전용 모드)
- [ ] `aria-label`, `role` 속성 주요 인터랙티브 요소에 추가

### 5-2. 성능
- [ ] 카드 데이터 정적 생성 (빌드 타임)
- [ ] 이미지 미리보기 lazy load
- [ ] 불필요한 리렌더 방지 (`memo`, `useCallback` 적용)

### 5-3. 배포
- [ ] `vercel.json` 설정 (필요 시)
- [ ] OG 태그, 메타 설명 작성
- [ ] Vercel 배포, 커스텀 도메인 연결 (선택)
- [ ] Lighthouse 점수 확인 (Performance 90+)

**완료 기준**: Vercel URL로 접근 가능, 전체 기능 동작 확인

---

## 화면 구성 (와이어프레임 개요)

```
┌─────────────────────────────────────────────────────┐
│  [로고/타이틀]                    [New Image] [Edit Image] │
├─────────────────────────────────────────────────────┤
│  [카테고리 탭 바: 샷사이즈 | 앵글 | 렌즈 | 구도 | 특수 | 포지션] │
│                                                     │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐     │
│  │카드  │ │카드  │ │카드  │ │카드  │ │카드  │     │  ← 카드 그리드
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘     │
├─────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────┐  │
│  │  드롭존 (카드를 여기로 드래그)                   │  │  ← 드롭존
│  │  [선택된카드] [선택된카드] [+]                  │  │
│  └───────────────────────────────────────────────┘  │
│                                                     │
│  [Edit 모드만]  Rotation ─────●──── 45°             │
│               Tilt      ──●──────  -30°             │
│               Zoom      ──────●──  +2               │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │ low angle, three-quarter view, close-up ... │ 📋 │  ← 프롬프트 출력
│  └─────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘

[Edit 모드 - 이미지 미리보기 활성화시]
┌────────────────────┬────────────────────────────────┐
│                    │  파라미터 패널                   │
│   이미지 미리보기   │  [드롭존]                       │
│   (URL 붙여넣기)   │  [Angles 슬라이더]               │
│                    │  [프롬프트 출력]                  │
└────────────────────┴────────────────────────────────┘
```

---

## 우선순위 & 타임라인

| Phase | 내용 | 예상 소요 |
|-------|------|---------|
| Phase 1 | 기반 세팅 + 카드 UI | 1~2일 |
| Phase 2 | DnD 빌더 | 2~3일 |
| Phase 3 | 프롬프트 생성 | 1일 |
| Phase 4 | 이미지 미리보기 | 1일 |
| Phase 5 | 마무리 + 배포 | 1일 |
| **합계** | | **6~8일** |

---

## 향후 확장 가능 기능 (v2)

- [ ] 즐겨찾기 조합 저장 (localStorage)
- [ ] 프리셋 템플릿 (영웅샷, 인물 초상화, 풍경 등)
- [ ] Hailuo / Kling / Runway 등 툴별 프롬프트 포맷 분기
- [ ] 커뮤니티 프리셋 공유 (Supabase 연동)
- [ ] 다국어 지원 (EN / KO 토글)
