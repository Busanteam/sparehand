# RITUAL 디자인 스펙 (Figma 대체 시안)

Figma 파일 대신 **모듈로 구현 가능한 레이아웃만** 명시한 시안입니다.  
로컬 비주얼 확인: `preview/index.html` · `preview/detail.html` · `preview/mobile.html`

## 디자인 토큰

### 8px 그리드 (고도화)

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `--u` | `8px` | 베이스 유닛 |
| `--space-1` … `--space-12` | 8…96 | 여백·갭·컴포넌트 높이 |
| `--grid-cols` | `12` | 콘텐츠 컬럼 |
| `--grid-gutter` | `16` (`space-2`) | 컬럼/카드 간격 |
| `--grid-margin` | `32` / 모바일 `24` | 좌우 마진 |
| `--max` | `1200px` | 콘텐츠 폭 (150×8) |

샘플·오버레이: [`preview/grid8.html`](../preview/grid8.html) (`body.is-grid`로 8px 베이스라인 표시)

### 컬러·타이포

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `--bg` | `#F7F4EF` | 페이지 바탕 (따뜻한 오프화이트, 보라/크림 AI 클리셰 회피) |
| `--ink` | `#1A1A1A` | 본문 |
| `--muted` | `#6B6560` | 보조 문구 |
| `--line` | `#E4DFD6` | 구분선 |
| `--accent` | `#2F5D50` | CTA·강조 (딥 포레스트) |
| `--accent-soft` | `#E8F0ED` | 뱃지 배경 |
| `--danger` | `#B42318` | 할인/알림 |
| `--radius` | `0` | 카드/버튼 (둥근 pill 지양) |
| `--font-display` | `"Fraunces", Georgia, serif` | 브랜드·히어로 |
| `--font-body` | `"Pretendard", system-ui, sans-serif` | UI·본문 (카페24에서 CDN) |

모션(2~3개만): 히어로 페이드 슬라이드, sticky 헤더 그림자, 스크롤 시 섹션 fade-up.

## 화면 구성 (모듈 매핑)

### 1) 공통 레이아웃 `layout/layout.html`

| 영역 | UI | 카페24 모듈/방식 |
| --- | --- | --- |
| Top bar | 무료배송 기준 문구 | `config.js` → `#ritual-topbar` |
| Header | 로고 / 카테고리 / 검색 / 장바구니·마이 | `Layout_LogoTop`, `Layout_category`, `Layout_SearchHeader`, `Layout_orderBasket` 등 |
| Footer | 고객센터·사업자·약관 링크 | `Layout_footer` + 쇼핑몰 정보 변수 |

### 2) 메인 `index.html`

| 섹션 | 내용 | 구현 |
| --- | --- | --- |
| Hero | 풀블리드 이미지 + 브랜드명 + 한 줄 + CTA | 배너 모듈 또는 고정 HTML + 관리자 배너 이미지 |
| Concern chips | 수분·진정·각질·탄력·모공 | 링크 칩 → 분류 URL (`config.js`) |
| Ritual steps | 씻기 → 정돈 → 보습 3단 | 정적 마크업 + 분류/상품 링크 |
| Best / New tabs | 탭 전환 상품 그리드 | `product_listmain` 등 메인진열 모듈 2그룹 |
| Story | 제형 사진 + 짧은 브랜드 문장 | 배너/HTML |
| Reviews strip | 포토 후기 가로 스크롤 | 게시판 모듈 또는 후기 모듈 |

히어로에 통계·일정·주소·플로팅 뱃지 올리지 않음 (브랜드 + 헤드라인 + 문장 + CTA + 이미지).

### 3) 상품 목록 `product/list.html`

- 2/3/4열 반응형 그리드
- 카드: 썸네일, 이름, 가격, 할인율, 장바구니 아이콘
- hover 시 추가이미지(제형) 전환 — `product_list` 내 추가이미지 변수 활용

### 4) 상품 상세 `product/detail.html`

| 블록 | 내용 |
| --- | --- |
| Gallery | 대표 + 추가 이미지 |
| Buy box | 상품명, 가격, 옵션, 수량, 장바구니/바로구매 |
| Info boxes | 피부고민 / 핵심성분 / 제형 / 사용법 — 상품 추가항목 |
| Sticky bar (모바일) | 가격 + 구매 버튼 |
| Tabs | 상세설명 / 후기 / 문의 |

### 5) 모바일 (≤768px)

- 헤더: 햄버거 + 로고 + 카트
- 히어로 세로비 4:5
- 칩 가로 스크롤
- 루틴 스텝 세로 스택
- 상세 sticky 구매바 하단 고정

## 구현 금지 (카페24 심사·정책)

- iframe
- 저작권·연예인·타 브랜드 로고 이미지
- 썸네일에 테두리/라벨/GIF/상품명 텍스트 오버레이
- 심사 후 소스 교체를 전제로 한 “나중에 고치기”
