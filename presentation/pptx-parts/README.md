# ispark-ui PPTX 파츠

`src/presentation/sections`의 발표 파츠(Vue)를 **PowerPoint 도형으로 그리는 Python 함수**로 옮긴 것입니다.
장표를 만드는 AI는 파츠를 직접 그리지 않습니다. **파츠 id를 고르고 데이터를 채워 `draw()`를 부르기만** 합니다.

- 디자인 원본: Vue 파츠 (Storybook `Presentation / Parts Library`)
- PowerPoint 짝: 이 폴더의 `ispark_pptx` (python-pptx + DrawingML, 모든 도형은 편집 가능한 개체)
- 데이터 형식: `section-catalog.ts`의 `SectionData`와 같습니다. 샘플은 `catalog.json`의 `sample`에 있습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `TEMPLATES.md` | **표지·목차·간지·마무리.** 6계열(왼쪽 사진·상승 화살표·밝은 아이콘·원형 패널·사진 중심·진한 색 바탕)별 추천 표와 고르는 규칙 |
| `PARTS.md` | **먼저 읽을 것.** 파츠 목록, 구현 여부, "이런 레이아웃이면 이 파츠" |
| `gallery/` | **고르기 전에 그림으로 볼 것.** 파츠·템플릿 전부의 실제 모양 (`gallery.py`가 만든다) |
| `catalog.json` | 파츠별 용도·칸 수·글자 한도·샘플 데이터·signals·pptx 구현 여부 |
| `signals.json` | 레이아웃 모양 → 파츠 짝짓기 기준 (손으로 관리) |
| `ispark_pptx/` | 엔진(`core.py`), 본문(`body.py`), 표(`tables.py`), 결론(`closing.py`), 제목(`title.py`) |
| `ispark_pptx/body2.py`, `parts-extra.json` | PPTX 전용 파츠(🆕 st-tabs · condition-pills · evidence-tags · timeline-rows)와 그 샘플·신호. Storybook 에 없는 반복 패턴은 여기에 등록 |
| `templates.json`, `template-signals.json` | 템플릿 정의·샘플 데이터(slide-templates.ts 에서) + 계열 추천 기준 |
| `preview_templates.py` | 구현된 템플릿을 계열별로 그린 확인용 장표 |
| `preview.py` | 구현된 파츠 전부를 샘플 데이터로 그린 확인용 장표 |
| `export_catalog.mjs`, `build_catalog.py` | 카탈로그를 TS에서 다시 뽑고 `catalog.json`·`PARTS.md` 갱신 |

## 쓰는 법

```python
import sys; sys.path.insert(0, r'D:\99.ISPARK\ispark-ui\ispark-ui\presentation\pptx-parts')
from ispark_pptx import Deck, draw, header, sec

D = Deck(theme='주황/차콜')                    # sectionThemes 이름. Deck('layout.pptx', theme=...)도 가능
S = D.slide(notes='원본 발표자 노트')
header(S, '제도와 시스템 사이, 작은 틈까지 맞춥니다', '소제목 …', kicker='ST-02 · 해결책', path='전략 01 · 제도 컨설팅', mark='1단')
sec(S, 0.6, 2.05, 1, '제도 반영 4단계')
draw(S, {'kind': 'step-flow', 'steps': [
    {'icon': 'analysis-search', 'title': '컨설팅 결과 분석', 'body': '…'},
    {'icon': 'integration-puzzle', 'title': '요구사항 연결', 'body': '…'},
    {'icon': 'system-settings', 'title': '설계 반영', 'body': '…'},
    {'icon': 'quality-matte', 'title': '구현 검증', 'body': '…'}]}, 0.6, 2.45, 12.13, 1.9)
sec(S, 0.6, 4.45, 2, '실제 적용 예시')
draw(S, {'kind': 'table', 'head': ['제도 개선 사항', '시스템 반영', '검증 방법'], 'icons': ['people-matte', None, None],
         'rows': [['…', '…', '…'], ['…', '…', '…']]}, 0.6, 4.85, 12.13, 1.1)
draw(S, {'kind': 'closing-arrow', 'num': '3', 'icon': 'deliverable-docs', 'label': '관리 산출물',
         'text': '제도-시스템 반영 매핑표를 통해 …', 'highlight': '제도-시스템 반영 매핑표'}, 0.6, 6.12, 12.13, 0.75)
D.save('out.pptx')
```

- 좌표는 인치, 슬라이드 13.333×7.5. 본문 영역 y 2.05~6.9 (`BODY`).
- 결론 파츠 공통 키: `num`(③ 번호), `highlight`(문장 중 강조할 부분).
- 아이콘 id는 `public/presentation/illustrated/icons`의 파일 이름(테마 색 버전 자동). 없는 id는 오류가 납니다.
- 표 파츠는 선택 키 `cols`(열 너비 비율)를 받습니다.
- 파츠 글자가 작으면 `draw(..., grow=1.2)` — 같은 영역 안에서 도형·글자·선이 같은 비율로 커집니다.
- `D.usage()` — 쪽마다 실제로 부른 파츠·템플릿을 세어 보여 줍니다.

## 표지·목차·간지·마무리

```python
from ispark_pptx import draw_template
draw_template(D, 'cover-photo-dark', {'org': 'ISPARK', 'eyebrow': '…', 'title': ['제도가 화면이 되는', '통합 성과관리 제안'],
              'accent': '통합 성과관리', 'subtitle': '…', 'presenter': 'ISPARK 제안팀', 'date': '2026. 12'},
              photos=[r'C:\...\cover.jpg'], notes='발표자 노트')
draw_template(D, 'toc-panel', {'org': 'ISPARK', 'heading': 'Contents', 'desc': '…', 'items': [{'title': '…', 'sub': ['…'], 'page': '03'}]})
draw_template(D, 'closing-message', {'org': 'ISPARK', 'thanks': 'THANK YOU', 'thanksKo': '감사합니다', 'line': '…', 'presenter': '…', 'contacts': ['…']})
```

- 데이터는 `slide-templates.ts`의 `CoverData` / `TocData` / `ClosingData`와 같습니다(`templates.json`의 `samples`).
- `photos`를 비우면 템플릿 기본 사진(`public/presentation/samples`)을 씁니다. 로컬 사진 경로도 됩니다.
- 간지(전략 구분 장): `draw_template(D, 'divider-photo', {'no': '02', 'total': 5, 'label': '전략 02 · …', 'title': ['…', '…'], 'desc': '…'})` — ispark 에 없어 PPTX 전용으로 계열마다 하나씩 둠.
- **같은 계열의 표지·목차·간지·마무리를 함께 씁니다.** 고르는 기준은 `TEMPLATES.md`.

## 장표 AI 공통 규칙

프롬프트는 짧게 두고, 방법은 여기에 모은다. 레이아웃·장표 디자인 AI 모두 이 절을 따른다.

**고르기**
- 블록(① ② ③)마다 `PARTS.md`의 「이럴 때」와 한도(칸 수·글자 수)를 보고 파츠 id를 고른다. 맞는 ✅ 파츠는 쓴다. `gallery/` 그림으로 모양을 보고 고르고, 칸 수·크기가 안 맞으면 그 파츠를 고쳐 쓴다.
- 맞는 파츠가 없거나 다른 모양이 내용을 더 잘 보여 주면 직접 만든다(자유 블록, 전체의 25%까지). 이유와 모양 설명을 남긴다.
- 표지·목차·간지·마무리는 `TEMPLATES.md`에서 계열 하나를 골라 되도록 같은 계열로 쓴다.

**다양성**
- 같은 파츠는 덱에서 3번까지. 같은 블록 배치(좌우 2단 / 위아래 / 1단 크게 / 3단)가 3장 넘게 이어지지 않게, 좌우 비율(5:5 · 6:4 · 4:6)과 파츠 옵션을 바꿔 쓴다.
- 결론(③)은 `PARTS.md`의 모양 무리가 두 장 연속 같지 않게.

**글**
- 원고·스토리 문장은 바꾸거나 빼지 않는다. 짧은 이름이 필요하면 원문 낱말로만.
- 문장이 파츠 한도보다 길면(⚠ 분량) 글자를 줄이지 않는다: 블록 넓히기 → 칸 넓은 같은 모양 파츠 → 장 나누기.
- 글자 최저선: 본문·표 10pt, 캡션 9pt. 본문은 y 6.9in까지 채운다.

**테마**
- 테마가 있으면 테마 낱말(예: 밭담·밑돌·맞쌓다·1단~5단)이 든 문장을 그대로 두고 제목·결론·간지처럼 눈에 띄는 자리에 둔다. 장 순서 말은 `header(mark=)`, 상단 배경 사진 `header(photo=)`은 덱에서 한 방식으로 — 같은 장(챕터)의 모든 본문 장에 같은 풍경, 또는 장의 첫 장표에만. 테마를 그림으로 보여 주는 블록은 장마다 1곳 이하.
- 테마가 없으면 비유·표식·풍경 사진을 넣지 않는다.

**만들기**
- 표지·목차·간지·마무리는 `draw_template()`, 본문은 `header()` → `sec()` → `draw()`. 데이터는 `catalog.json` sample 형식. 아이콘은 `public/presentation/illustrated/icons`에 있는 id만.
- 직접 그리는 것도 같은 디자인 언어(흰~옅은 그라데이션 카드, 알약, 흰 원 받침 아이콘)로, 색은 `P.xxx`, 개체마다 이름을 붙인다.
- 모든 요소는 PowerPoint 개체(텍스트·아이콘·배경을 따로 옮길 수 있게). 그림은 사진·아이콘뿐. 장표마다 따로 그리는 함수로 만들어 한 장씩 다시 뽑을 수 있게 한다.
- AI 느낌 금지: 카드 위 색 띠, 왼쪽 두꺼운 바, 제목 밑줄, 유리 반짝임, 네온, 무지개 그라데이션.

**확인·보고**
- `render.ps1`로 전 장 PNG를 뽑아 넘침·겹침·단어 중간 줄바꿈을 고친다. 원문 문장이 결과물(노트 포함)에 모두 있는지 스크립트로 대조한다.
- 보고: 장별 사용 파츠, 바꾸거나 직접 그린 곳과 이유, 라이브러리 문제, 파츠 등록 후보(직접 커밋하지 않는다).

## 파츠 추가·수정

파츠는 Vue(웹 화면)와 PPTX(PowerPoint 객체) 두 벌입니다. 같은 id·같은 데이터로 이어지므로 **추가할 때는 아래 순서를 한 번에** 끝냅니다. 하나라도 빠지면 장표 AI가 못 고르거나 두 쪽 모양이 어긋납니다.

1. **Vue 모양** — `src/presentation/sections/section-catalog.ts`에 `SectionData` 타입 + 카탈로그 항목(샘플 포함), `SectionTemplate.vue`에 마크업·CSS. Storybook 「새로 추가」 탭에 보이도록 `PartsLibrary.vue`의 `recent`에 id 추가.
2. **Storybook 확인** — 파랑·주황 테마 둘 다. 모양은 여기서 확정합니다.
3. **PPTX 그리기** — 같은 id로 `ispark_pptx/body*.py`(결론은 `closing.py`)에 `@part`. 새 파일이면 `__init__.py` import 에 추가. 결론 파츠면 `build_catalog.py` 머리말과 `closing.py` 설명의 색 무리(진한·메인·밝은)에도 넣기.
4. **고르는 기준** — `signals.json`에 「언제 쓰는지」 2~3줄.
5. **목록 갱신** — `node export_catalog.mjs && python build_catalog.py`. 경고(⚠)가 나오면 고칩니다.
6. **PPTX 확인** — `python preview.py 주황/차콜 out.pptx <id,id>` → `render.ps1`로 그림 확인 → `validate.py` 통과 → `python gallery.py`로 그림 카탈로그 갱신.
7. **두 쪽 비교** — Vue 화면과 PPTX 그림을 나란히 놓고 모양·색·순서가 같은지 봅니다. 한쪽만 고쳤으면 다른 쪽도 고칩니다.

PPTX가 급하지 않은 파츠는 1·2·4·5 만 하고 미구현(⬜)으로 두어도 됩니다. 자주 쓰이는 것부터 PPTX 로 옮깁니다.

```bash
node export_catalog.mjs      # section-catalog.ts 가 바뀌었을 때
python build_catalog.py      # catalog.json, PARTS.md 갱신
python preview.py 주황/차콜 preview.pptx   # 파츠 확인용 장표
python gallery.py            # 그림 카탈로그 gallery/*.jpg 다시 만들기 (PowerPoint 필요)
python preview_templates.py 주황/차콜        # 템플릿 확인용 장표 (셋째 인자로 id,id 만 골라 그리기)
```

새 템플릿은 `templates.py`·`templates2.py`에 `@template('id', 'cover'|'toc'|'divider'|'closing', '계열')` + `def fn(S, data, photos)`. 새 계열이면 `template-signals.json`의 families 에도 추가.

크기가 0 이하인 도형은 자동으로 최소 크기로 막고 경고(`ispark_pptx.core.WARNINGS`, stderr)를 남깁니다 — 경고가 나오면 그 파츠의 h·w 를 키우세요.

새 파츠 함수 형식: `@part('kind')` + `def fn(S, data, x, y, w, h)` — 영역 안에 그리고, 색은 항상 `P.xxx`(테마)에서 읽는다.
`P.HERO`(메인 강조 그라데이션), `P.DARK`(진한 패널), `P.POINT`/`P.pt`(포인트), `P.CARD`, `P.SOFT`, `P.tint`, `P.line` 등은 `core.py`의 `Palette` 참고.
