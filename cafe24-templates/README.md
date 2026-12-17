# Cafe24 Design Templates — RITUAL

카페24 디자인센터에 **클린뷰티·스킨케어 D2C용 반응형 스마트디자인**을 판매하기 위한 1호 상품 패키지입니다.

| 항목 | 내용 |
| --- | --- |
| 상품 | **RITUAL** 뷰티 반응형 |
| 채널 | [카페24 디자인센터](https://d.cafe24.com/) 단순복사 |
| 권장가 | 290,000원 (VAT 포함) |
| 스킨 경로 | [`skin/ritual/`](./skin/ritual/) |

## 빠른 시작

```bash
# UI 프리뷰 (카페24 모듈 없이 레이아웃 확인)
python3 -m http.server 8765
# → http://127.0.0.1:8765/preview/index.html
# → http://127.0.0.1:8765/preview/grid8.html  (8px 그리드 고도화 샘플)
```

샘플몰 적용: `skin/ritual/` 전체를 카페24 스마트디자인 스킨으로 업로드 → [`docs/04-qa-checklist.md`](./docs/04-qa-checklist.md) → [`listing/registration-checklist.md`](./listing/registration-checklist.md).

## 문서

| 문서 | 내용 |
| --- | --- |
| [01-niche-benchmark.md](./docs/01-niche-benchmark.md) | 업종 확정·경쟁 벤치 |
| [02-partner-setup.md](./docs/02-partner-setup.md) | 판매자·정산·라이선스 문구 |
| [03-design-spec.md](./docs/03-design-spec.md) | 디자인 스펙·모듈 매핑 |
| [04-qa-checklist.md](./docs/04-qa-checklist.md) | 심사 전 QA |
| [05-ops-playbook.md](./docs/05-ops-playbook.md) | FAQ·CS·환불 |
| [06-ops-manual.md](./docs/06-ops-manual.md) | 구매자 운영 매뉴얼 |
| [listing/product-copy.md](./listing/product-copy.md) | 상품 등록 카피 |
| [listing/registration-checklist.md](./listing/registration-checklist.md) | 등록 클릭 가이드 |

## 스킨 구조

```
skin/ritual/
  layout/     layout.html, search.html
  product/    list.html, detail.html
  member/     login.html, join.html
  order/      basket.html, orderform.html
  board/      list.html, view.html
  myshop/     index.html
  css/        style.css
  js/         config.js, script.js
  snippets/   detail-page.html
  SkinImg/    플레이스홀더 SVG (판매 전 실사진으로 교체)
```

## 계정에서만 가능한 작업

판매자 가입, 정산 심사, 샘플몰 생성, 디자인센터 상품 제출·심사는 **본인 카페24 계정**이 필요합니다. 이 저장소는 그 전에 필요한 스킨·카피·체크리스트를 모두 준비해 둡니다.
