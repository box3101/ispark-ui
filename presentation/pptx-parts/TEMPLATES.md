# 표지·목차·간지·마무리 템플릿 (자동 생성 — build_catalog.py)

`draw_template(D, id, data, photos=[...])` 로 장 하나를 통째로 그린다. data 는 templates.json 의 samples 와 같은 형식
(cover · toc · tocArrow(toc-arrow-v2 · toc-arrow · toc-icon-right) · divider · closing). photos 를 비우면 기본 사진.

## 1. 계열을 먼저 고른다 — 같은 계열의 표지·목차·간지·마무리를 함께 쓴다

| 계열 | 표지 | 목차 | 간지 | 마무리 | 분위기 | 사진 | 이런 덱이면 |
|---|---|---|---|---|---|---|---|
| **왼쪽 사진** `split` | `cover-split` | `toc-split` | `divider-split` | `closing-split` | 밝은 바탕 · 왼쪽 색 판 위 사진 카드, 가장 차분함 | 각 1 (흐림 없는 선명한 사진) | 밝고 깔끔한 톤 / 사진은 있지만 글이 주인공 / 목차 항목 3~6개 세로 목록 |
| **상승 화살표** `arrow` | `cover-arrow` | `toc-arrow-v2` `toc-arrow` `toc-icon-right` | `divider-arrow` | `closing-arrow` | 진한 바탕 · 입체 상승 화살표 + 막대, 사진 없음 | 0 | 사진이 없거나 시스템·성과·성장 주제 / 성과관리·KPI·혁신처럼 '오른다'가 메시지 / 목차 6개(3열 2줄) |
| **밝은 아이콘** `icon` | `cover-icon-circle` `cover-ring` `cover-wave` `cover-icon-grid` `cover-hero-icon` `cover-big-word` | `toc-timeline` `toc-cards` `toc-rows` | `divider-icon` | `closing-thanks` | 밝은 바탕 · 입체 아이콘이 주인공, 사진 없음 | 0 (cover-ring 만 원 사진 1) | 사진이 없고 밝은 톤 / 시스템·서비스 소개처럼 아이콘으로 말할 수 있는 주제 / 목차를 카드·행·타임라인으로 |
| **원형 패널** `circle` | `cover-circle` | `toc-arc` | `divider-circle` | `closing-circle` | 큰 메인 색 원 + 진한 작은 원, 그래픽형 | 목차 1 (반원 질감) | 사진이 없고 색으로 강하게 / 짧은 덱·내부 보고 |
| **사진 중심** `photo` | `cover-tiles` `cover-photo` `cover-photo-dark` | `toc-panel` `toc-photo` `toc-photo-dark` | `divider-photo` | `closing-message` `closing-photo` `closing-photo-dark` | 사진 타일·배경·어두운 사진 배경 — 사진을 크게 (cover-photo → toc-photo · closing-photo / cover-photo-dark → toc-photo-dark · closing-photo-dark (같은 사진·흐림·글자 자리라 넘겨도 한 벌로 보임)) | 1~2 | 좋은 사진이 여러 장 있음 / 테마 은유가 풍경·장소(돌담·밭담·오름·바다)이고 진한 톤을 원할 때 cover-photo-dark / 현장·장소가 중요한 사업 / 마무리에서 다짐(세 가지 힘)을 말하고 싶을 때 closing-message |
| **진한 색 바탕** `solid` | `cover-solid` | `toc-index` | `divider-solid` | — | 메인 색 그라데이션 + 큰 영문, 선 도형 (마무리는 circle) | 0 | 사진 없이 단색으로 단단하게 / 목차를 2단 인덱스로 |

## 2. 고르는 규칙

- 표지를 고르면 되도록 같은 계열의 목차·간지·마무리를 쓴다 (계열을 섞지 않는다). 계열에 없는 종류만 그 계열의 '짝' 계열에서 가져온다. 내용·항목 수가 맞는 템플릿이 없으면 억지로 끼우지 말고 같은 디자인 언어로 직접 만든다
- 사진이 없으면 arrow · icon · circle · solid, 사진이 있으면 split · photo 중에서
- 목차 항목 수는 3장 목록의 「항목」 열을 지킨다. 7개 이상이면 toc-rows · toc-index · toc-panel · toc-split (최대 10). 맞는 목차 템플릿이 없으면 고른 계열 느낌으로 직접 만들고 이유를 보고한다
- 본문 장 배경이 밝으면 split · icon 이 자연스럽게 이어지고, 진한 간지를 쓰면 photo · arrow · solid 가 어울린다
- 간지(divider-*)는 전략·장 구분에만 쓴다. data: {no, total, label, title:[줄], desc}

## 3. 전체 목록 (✅ PPTX 있음 · ⬜ Storybook 에만 있음)

| | id | 종류 | 계열 | 항목 | 이름 | 설명 |
|---|---|---|---|---|---|---|
| ✅ | `cover-tiles` | 표지 | photo |  | 사진 타일형 | 왼쪽 제목, 오른쪽 사진·색 타일 모자이크 |
| ✅ | `cover-photo` | 표지 | photo |  | 사진 배경형 | 사진 위에 흐려지는 제목 영역 |
| ✅ | `cover-photo-dark` | 표지 | photo |  | 어두운 사진 배경형 | 사진 배경형의 어두운 버전 · 왼쪽이 어둡게 흐려지고 흰 제목 |
| ✅ | `cover-icon-circle` | 표지 | icon |  | 아이콘 원형 | 오른쪽 큰 원 안 아이콘만 바꿔 주제에 맞춤 · 위아래 흐린 원 · 알약 라벨 |
| ✅ | `cover-split` | 표지 | split |  | 왼쪽 사진형 | 왼쪽 사진 카드 · 오른쪽 제안 제목과 발표 정보 |
| ✅ | `cover-ring` | 표지 | icon |  | 링 궤도형 | 사진 원 둘레에 키워드 아이콘 |
| ✅ | `cover-arrow` | 표지 | arrow |  | 상승 화살표형 | 진한 바탕 + 막대 그래프 실루엣 + 입체 상승 화살표 · 두 줄 제목(둘째 줄 강조) |
| ✅ | `cover-wave` | 표지 | icon |  | 물결 라인형 | 두 줄 제목 + 영문 줄 + 흐르는 물결 |
| ✅ | `cover-icon-grid` | 표지 | icon |  | 아이콘 격자형 | 원형 격자 속 아이콘 + 아래 연락처 띠 |
| ✅ | `cover-circle` | 표지 | circle |  | 원형 패널형 | 점 무늬 바탕 위 큰 원 패널에 제목 · 포인트 원 · ◀◀◀ 장식 · 배경은 오른쪽에서 (사진 배경도 가능) |
| ✅ | `cover-hero-icon` | 표지 | icon |  | 대표 아이콘형 | 큰 입체 아이콘을 받침 위에 |
| ✅ | `cover-big-word` | 표지 | icon |  | 큰 영문형 | 큰 영문 단어 + 한글 제목 + 강조 알약 |
| ✅ | `cover-solid` | 표지 | solid |  | 진한 바탕형 | 메인 컬러 전면 + 선 도형 |
| ✅ | `toc-panel` | 목차 | photo | 3~10 | 떠 있는 패널형 | 왼쪽 Contents, 오른쪽 진한 목록 패널, 아래 사진 띠 |
| ✅ | `toc-timeline` | 목차 | icon | 3~9 | 세로 타임라인형 | 왼쪽 대표 아이콘, 오른쪽 선으로 이은 목록 |
| ✅ | `toc-photo` | 목차 | photo |  | 사진 배경형 | 사진 배경형 표지와 같은 사진·흐림 · 왼쪽 제목 아래 번호 목록 |
| ✅ | `toc-photo-dark` | 목차 | photo |  | 어두운 사진 배경형 | 어두운 사진 배경형 표지와 같은 배치 · 왼쪽이 어둡게 흐려지고 흰 목록 |
| ✅ | `toc-split` | 목차 | split | 3~10 | 왼쪽 사진형 | 왼쪽 사진 카드 · 오른쪽 번호 목록 · 첫 장은 말풍선 배지로 강조 |
| ✅ | `toc-arrow-v2` | 목차 | arrow | 4~6 | 상승 화살표형 | 표지의 곡선 화살표와 막대를 왼쪽 아래에 배치한 목차 |
| ✅ | `toc-arrow` | 목차 | arrow | 4~6 | 대표 아이콘형 | 왼쪽 아래 대표 아이콘을 선택하고 오른쪽에 목차를 3열로 배치 |
| ✅ | `toc-icon-right` | 목차 | arrow | 4~6 | 대표 아이콘형 (오른쪽) | 왼쪽에 목차를 3열로 배치하고 오른쪽 아래 대표 아이콘을 선택 |
| ✅ | `toc-index` | 목차 | solid | 3~10 | 인덱스 2단형 | 왼쪽 진한 기둥, 오른쪽 번호 4칸 |
| ✅ | `toc-arc` | 목차 | circle | 3~7 | 반원 목차형 | 왼쪽 반원 속 사진(바꿀 수 있음) 위로 메인 색 · 원호를 따라 번호 원 · 항목 3~6개 |
| ✅ | `toc-cards` | 목차 | icon | 4~6 | 아이콘 카드형 | 챕터마다 아이콘 카드 |
| ✅ | `toc-rows` | 목차 | icon | 3~10 | 큰 번호 행형 | 큰 번호 + 챕터 + 세부 칩 |
| ✅ | `closing-photo` | 마무리 | photo |  | 사진 배경형 | 사진 배경형 표지와 같은 자리에 THANK YOU 알약 · 감사합니다 · 한 줄 · 연락처 |
| ✅ | `closing-photo-dark` | 마무리 | photo |  | 어두운 사진 배경형 | 어두운 사진 배경형 표지와 같은 배치의 마무리 · 흰 글자 |
| ✅ | `closing-split` | 마무리 | split |  | 왼쪽 사진형 | 왼쪽 사진 카드 · 오른쪽 감사 인사와 연락처 |
| ✅ | `closing-arrow` | 마무리 | arrow |  | 상승 화살표형 | 감사 인사와 연락처 옆으로 표지의 입체 화살표가 올라가는 마무리 |
| ✅ | `closing-thanks` | 마무리 | icon |  | 아이콘 중앙 정렬형 | 가운데 큰 「감사합니다」 + 대표 아이콘 + 연락처 알약 |
| ✅ | `closing-circle` | 마무리 | circle |  | 원형 패널형 | 점 무늬 바탕 위 큰 원 패널에 THANK YOU · 포인트 원 · 배경은 오른쪽에서 (사진 배경도 가능) |
| ✅ | `closing-message` | 마무리 | photo |  | 메시지형 | 사진 전면 + 「마치며…」 · 세 가지 힘 · 다짐 · 슬로건 |
| ✅ | `divider-photo` | 간지 | photo |  | 사진 간지 | 사진 중심 계열의 전략 구분 장, 어두운 사진 배경 (PPTX 전용) |
| ✅ | `divider-split` | 간지 | split |  | 왼쪽 사진 간지 | 왼쪽 사진 계열의 전략 구분 장, 밝은 바탕 (PPTX 전용) |
| ✅ | `divider-arrow` | 간지 | arrow |  | 화살표 간지 | 상승 화살표 계열의 전략 구분 장, 사진 없음 (PPTX 전용) |
| ✅ | `divider-icon` | 간지 | icon |  | 아이콘 간지 | 밝은 아이콘 계열의 전략 구분 장, 큰 입체 아이콘 (PPTX 전용) |
| ✅ | `divider-circle` | 간지 | circle |  | 원형 간지 | 원형 패널 계열의 전략 구분 장 (PPTX 전용) |
| ✅ | `divider-solid` | 간지 | solid |  | 단색 간지 | 진한 색 바탕 계열의 전략 구분 장 (PPTX 전용) |
