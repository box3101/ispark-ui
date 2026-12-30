import { defineComponent as S, computed as $, ref as ee, watch as Be, openBlock as t, createElementBlock as l, normalizeStyle as x, normalizeClass as Z, unref as P, createCommentVNode as y, createElementVNode as a, toDisplayString as n, createTextVNode as A, Fragment as m, renderList as v, inject as ve, createVNode as M, useId as we, createBlock as H, createStaticVNode as ze, provide as Ce, watchEffect as Se, onMounted as Ee, onBeforeUnmount as qe, resolveDynamicComponent as De, mergeProps as Pe } from "vue";
import { _ as E, U as Fe } from "./UiIcon-DHbhOFWZ.js";
let ke;
function ps(e) {
  ke = e;
}
function R(e, s = ke ?? "/") {
  return e.startsWith("/presentation/") ? `${s.replace(/\/$/, "")}/${e.slice(1)}` : e;
}
const je = {
  colors: {
    navy900: "#092E49",
    navy700: "#124568",
    blue600: "#006FBD",
    blue500: "#0290D5",
    blue300: "#76B1E1",
    blue100: "#DFEDF6",
    taupe500: "#918976",
    orange700: "#B85610",
    orange500: "#D9641A",
    orange400: "#F58220",
    orange100: "#FDE3CA",
    gray900: "#1F2937",
    gray500: "#6B7684",
    gray200: "#E5E8EB",
    white: "#FFFFFF"
  }
}, X = {
  canvas: { width: 1040, height: 720 },
  type: { display: 56, title: 40, result: 26, heading: 26, body: 24, supporting: 20, label: 18, source: 12, step: 32, metric: 48, detail: 16, micro: 14 },
  colors: je.colors
}, Oe = {
  ...Object.fromEntries(Object.entries(X.colors).map(([e, s]) => [`--ds-${e}`, s])),
  ...Object.fromEntries(Object.entries(X.type).map(([e, s]) => [`--ds-${e}`, `${s}px`]))
}, Te = ["src"], Re = {
  key: 1,
  class: "image-shade"
}, Ne = {
  key: 2,
  class: "geometry",
  "aria-hidden": "true"
}, Je = {
  key: 3,
  class: "watermark",
  "aria-hidden": "true"
}, Ke = { "data-fit": "" }, Ue = { key: 0 }, Ge = {
  key: 0,
  class: "description",
  "data-fit": ""
}, We = {
  key: 4,
  class: "chapter-progress",
  "aria-label": "발표 목차와 현재 장"
}, Xe = ["aria-current"], Ye = { class: "node" }, _e = { key: 0 }, Qe = { class: "chapter-name" }, et = /* @__PURE__ */ S({
  __name: "SectionCoverSlide",
  props: {
    chapters: {},
    activeId: {},
    title: {},
    emphasis: { default: "" },
    description: { default: "" },
    background: { default: "" },
    backgroundPosition: { default: "center" },
    eyebrow: { default: "CHAPTER" },
    footer: { default: "" },
    height: { default: X.canvas.height }
  },
  setup(e) {
    const s = e, r = $(() => Math.max(0, s.chapters.findIndex((h) => h.id === s.activeId))), d = $(() => String(r.value + 1).padStart(2, "0")), i = ee(!1);
    Be(() => s.background, () => {
      i.value = !1;
    });
    const c = $(() => !!s.background && !i.value);
    return (h, o) => {
      var u;
      return t(), l("section", {
        class: Z(["section-cover", { "has-image": c.value }]),
        style: x({ height: `${e.height}px`, "--cover-main-top": `${Math.round(e.height * 166 / 585)}px` }),
        "aria-label": "장별 표지"
      }, [
        c.value ? (t(), l("img", {
          key: 0,
          class: "background",
          src: P(R)(e.background),
          style: x({ objectPosition: e.backgroundPosition }),
          alt: "",
          onError: o[0] || (o[0] = (p) => i.value = !0)
        }, null, 44, Te)) : y("", !0),
        c.value ? (t(), l("div", Re)) : (t(), l("div", Ne, [...o[1] || (o[1] = [
          a("span", null, null, -1),
          a("span", null, null, -1),
          a("span", null, null, -1)
        ])])),
        c.value ? y("", !0) : (t(), l("span", Je, n(d.value), 1)),
        a("header", null, [
          a("p", null, n(e.eyebrow) + " " + n(d.value), 1),
          a("h2", null, n((u = e.chapters[r.value]) == null ? void 0 : u.title), 1)
        ]),
        a("main", null, [
          a("h1", Ke, [
            A(n(e.title), 1),
            e.emphasis ? (t(), l("span", Ue, n(e.emphasis), 1)) : y("", !0)
          ]),
          e.description ? (t(), l("p", Ge, n(e.description), 1)) : y("", !0)
        ]),
        e.chapters.length ? (t(), l("ol", We, [
          (t(!0), l(m, null, v(e.chapters, (p, g) => (t(), l("li", {
            key: p.id,
            class: Z({ active: g === r.value, complete: g < r.value }),
            "aria-current": g === r.value ? "step" : void 0
          }, [
            o[2] || (o[2] = a("span", {
              class: "connector",
              "aria-hidden": "true"
            }, null, -1)),
            a("span", Ye, [
              g === r.value ? (t(), l("span", _e, n(d.value), 1)) : y("", !0)
            ]),
            a("span", Qe, n(p.title), 1)
          ], 10, Xe))), 128))
        ])) : y("", !0),
        a("footer", null, [
          a("span", null, n(e.footer), 1),
          a("span", null, n(d.value), 1)
        ])
      ], 6);
    };
  }
}), tt = /* @__PURE__ */ E(et, [["__scopeId", "data-v-5977a808"]]), ae = [
  // ===== 덱에서 이미 쓰던 11종 =====
  { key: "data-migration", label: "데이터 이관", glyph: "database", tone: "blue", terms: ["데이터", "이관", "적재"], was: "database" },
  { key: "people", label: "인사·직무", glyph: "users", tone: "blue", terms: ["인사", "직무", "구성원"], was: "users" },
  { key: "quality", label: "품질 검증", glyph: "shield-check", tone: "orange", terms: ["품질", "검증", "보증"], was: "shield-check" },
  { key: "workflow", label: "업무 연계", glyph: "flow-arrow", tone: "blue", terms: ["업무", "연계", "흐름"], was: "workflow" },
  { key: "schedule", label: "수행 일정", glyph: "calendar-dots", tone: "blue", terms: ["일정", "기간", "마일스톤"], was: "calendar-days" },
  { key: "performance", label: "성과 지표", glyph: "chart-line-up", tone: "orange", terms: ["성과", "지표", "KPI"], was: "chart-no-axes-combined" },
  { key: "verified", label: "확인 완료", glyph: "check-circle", tone: "orange", terms: ["확인", "완료", "점검"], was: "check-circle-2" },
  { key: "next", label: "다음 단계", glyph: "arrow-right", tone: "orange", terms: ["다음", "이행", "전환"], was: "arrow-right" },
  { key: "platform", label: "기술 기반", glyph: "desktop-tower", tone: "blue", terms: ["기술", "시스템", "기반"], was: "monitor-cog" },
  { key: "converted-data", label: "전환 데이터", glyph: "arrows-clockwise", tone: "blue", terms: ["전환", "변환", "동기화"], was: "database-zap" },
  { key: "mapping", label: "구조 매핑", glyph: "git-diff", tone: "blue", terms: ["매핑", "대조", "비교"], was: "git-compare-arrows" },
  // ===== 제안서 표준 목차에서 필요한 13종 =====
  { key: "understanding", label: "사업 이해", glyph: "lightbulb", tone: "orange", terms: ["이해", "배경", "통찰"] },
  { key: "strategy", label: "추진 전략", glyph: "strategy", tone: "orange", terms: ["전략", "방향", "추진"] },
  { key: "organization", label: "수행 조직", glyph: "users-three", tone: "blue", terms: ["조직", "팀", "체계"] },
  { key: "staffing", label: "투입 인력", glyph: "identification-badge", tone: "blue", terms: ["인력", "투입", "이력"] },
  { key: "risk", label: "위험 관리", glyph: "warning-octagon", tone: "orange", terms: ["위험", "리스크", "대응"] },
  { key: "security", label: "보안", glyph: "lock-key", tone: "blue", terms: ["보안", "권한", "접근"] },
  { key: "training", label: "교육", glyph: "graduation-cap", tone: "orange", terms: ["교육", "이관", "숙련"] },
  { key: "deliverable", label: "산출물", glyph: "files", tone: "blue", terms: ["산출물", "문서", "제출"] },
  { key: "stabilization", label: "안정화", glyph: "heartbeat", tone: "orange", terms: ["안정화", "운영", "모니터링"] },
  { key: "maintenance", label: "하자 보수", glyph: "wrench", tone: "blue", terms: ["하자", "보수", "유지"] },
  { key: "integration", label: "시스템 연계", glyph: "plugs-connected", tone: "blue", terms: ["연계", "인터페이스", "연동"] },
  { key: "infrastructure", label: "인프라", glyph: "hard-drives", tone: "blue", terms: ["인프라", "서버", "자원"] },
  { key: "testing", label: "테스트", glyph: "test-tube", tone: "orange", terms: ["테스트", "시험", "검사"] },
  { key: "requirements-traceability", label: "요구사항 추적", glyph: "tree-structure", tone: "blue", terms: ["요구사항", "추적성", "RFP", "요구사항 대응"] },
  { key: "evaluation-criteria", label: "평가기준", glyph: "clipboard-text", tone: "blue", terms: ["평가", "배점", "심사", "평가기준"] },
  { key: "budget-cost", label: "예산·비용", glyph: "calculator", tone: "blue", terms: ["예산", "비용", "견적", "TCO"] },
  { key: "data-quality", label: "데이터 품질", glyph: "database", tone: "blue", terms: ["데이터", "정합성", "중복", "데이터 품질"] },
  { key: "user-experience", label: "사용자 경험", glyph: "devices", tone: "blue", terms: ["UX", "UI", "화면", "사용성", "접근성"] },
  { key: "ai-assistant", label: "AI 지원", glyph: "robot", tone: "blue", terms: ["AI", "인공지능", "자동화", "에이전트"] },
  { key: "knowledge-search", label: "지식 검색", glyph: "book-open", tone: "blue", terms: ["검색", "RAG", "지식", "문서 검색"] },
  { key: "operations-handover", label: "운영 인수인계", glyph: "handshake", tone: "blue", terms: ["운영", "인수인계", "이관", "운영 전환"] },
  // ===== JDC 제안요약서에서 자주 쓰인 의미 11종 (2026-12-17) =====
  { key: "track-record", label: "수행 경험·실행", glyph: "person-simple-walk", tone: "orange", terms: ["경험", "실행", "수행 중", "걷는 길"] },
  { key: "award", label: "인정·수상", glyph: "medal", tone: "orange", terms: ["수상", "인증", "최다", "검증된"] },
  { key: "communication", label: "소통·협의", glyph: "chats-circle", tone: "blue", terms: ["소통", "협의", "문의", "대화"] },
  { key: "time-limit", label: "시간·기한", glyph: "hourglass-medium", tone: "blue", terms: ["시간", "기한", "노후", "지연"] },
  { key: "design-blueprint", label: "설계·제도 반영", glyph: "pen-nib", tone: "orange", terms: ["설계", "설계도", "컨설팅", "제도 반영"] },
  { key: "goal", label: "목표", glyph: "target", tone: "orange", terms: ["목표", "과녁", "전략목표", "조준"] },
  { key: "institution", label: "공공기관", glyph: "bank", tone: "blue", terms: ["공공기관", "기관", "발주처", "고객사"] },
  { key: "achievement", label: "성취·1위", glyph: "trophy", tone: "orange", terms: ["1위", "성취", "우승", "점유율"] },
  { key: "support", label: "운영 지원", glyph: "headset", tone: "blue", terms: ["지원", "헬프데스크", "상담", "유지관리"] },
  { key: "milestone", label: "완주·오픈", glyph: "flag-banner", tone: "orange", terms: ["완주", "오픈", "개통", "마일스톤"] },
  { key: "operation", label: "운영 실행", glyph: "gear-six", tone: "orange", terms: ["운영", "실행", "가동", "설정"] },
  { key: "speed", label: "신속·즉시", glyph: "lightning", tone: "orange", terms: ["신속", "즉시", "빠른", "자동"] },
  { key: "notice", label: "공지·홍보", glyph: "megaphone", tone: "orange", terms: ["공지", "홍보", "안내", "알림"] },
  { key: "rate", label: "비율·달성률", glyph: "percent", tone: "blue", terms: ["비율", "달성률", "%", "충족률"] }
], te = Object.fromEntries(ae.map((e) => [e.key, e]));
Object.fromEntries(
  ae.filter((e) => e.was).map((e) => [e.was, e.key])
);
const at = {
  "arrow-right": { viewBox: "0 0 256 256", paths: [
    "M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"
  ] },
  "arrows-clockwise": { viewBox: "0 0 256 256", paths: [
    "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"
  ] },
  bank: { viewBox: "0 0 256 256", paths: [
    "M248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208ZM16.3,98.18a8,8,0,0,1,3.51-9l104-64a8,8,0,0,1,8.38,0l104,64A8,8,0,0,1,232,104H208v64h16a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H48V104H24A8,8,0,0,1,16.3,98.18ZM144,160a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Zm-48,0a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Z"
  ] },
  "book-open": { viewBox: "0 0 256 256", paths: [
    "M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"
  ] },
  calculator: { viewBox: "0 0 256 256", paths: [
    "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"
  ] },
  "calendar-dots": { viewBox: "0 0 256 256", paths: [
    "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM84,184a12,12,0,1,1,12-12A12,12,0,0,1,84,184Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,128,184Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,144Zm44,40a12,12,0,1,1,12-12A12,12,0,0,1,172,184Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,172,144Zm36-64H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"
  ] },
  "chart-line-up": { viewBox: "0 0 256 256", paths: [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z"
  ] },
  "chats-circle": { viewBox: "0 0 256 256", paths: [
    "M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86Zm-16.25,1.47L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"
  ] },
  "check-circle": { viewBox: "0 0 256 256", paths: [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
  ] },
  "clipboard-text": { viewBox: "0 0 256 256", paths: [
    "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"
  ] },
  database: { viewBox: "0 0 256 256", paths: [
    "M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64Zm-21.61,74.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z"
  ] },
  "desktop-tower": { viewBox: "0 0 256 256", paths: [
    "M120,76V188a4,4,0,0,1-4,4H96v16h15.73a8.18,8.18,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H64.27A8.18,8.18,0,0,1,56,216.53,8,8,0,0,1,64,208H80V192H32A24,24,0,0,1,8,168V96A24,24,0,0,1,32,72h84A4,4,0,0,1,120,76ZM248,48V208a16,16,0,0,1-16,16H152a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h80A16,16,0,0,1,248,48ZM203.9,181.57a12,12,0,1,0-10.34,10.33A12,12,0,0,0,203.9,181.57ZM224,103.47A8.18,8.18,0,0,0,215.73,96H168.27a8.18,8.18,0,0,0-8.25,7.47,8,8,0,0,0,8,8.53h48A8,8,0,0,0,224,103.47Zm0-32A8.18,8.18,0,0,0,215.73,64H168.27A8.18,8.18,0,0,0,160,71.47,8,8,0,0,0,168,80h48A8,8,0,0,0,224,71.47Z"
  ] },
  devices: { viewBox: "0 0 256 256", paths: [
    "M224,72H208V64a24,24,0,0,0-24-24H40A24,24,0,0,0,16,64v96a24,24,0,0,0,24,24H152v8a24,24,0,0,0,24,24h48a24,24,0,0,0,24-24V96A24,24,0,0,0,224,72Zm8,120a8,8,0,0,1-8,8H176a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Zm-96,16a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h40A8,8,0,0,1,136,208Zm80-96a8,8,0,0,1-8,8H192a8,8,0,0,1,0-16h16A8,8,0,0,1,216,112Z"
  ] },
  files: { viewBox: "0 0 256 256", paths: [
    "M213.66,66.34l-40-40A8,8,0,0,0,168,24H88A16,16,0,0,0,72,40V56H56A16,16,0,0,0,40,72V216a16,16,0,0,0,16,16H168a16,16,0,0,0,16-16V200h16a16,16,0,0,0,16-16V72A8,8,0,0,0,213.66,66.34ZM136,192H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-32H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64,24H184V104a8,8,0,0,0-2.34-5.66l-40-40A8,8,0,0,0,136,56H88V40h76.69L200,75.31Z"
  ] },
  "flag-banner": { viewBox: "0 0 256 256", paths: [
    "M239.22,59.44l-45.63,95.82a3.54,3.54,0,0,1-.16.34l-34.21,71.84a8,8,0,1,1-14.44-6.88L173.62,160H40a8,8,0,0,1-5.66-13.66L76.69,104,34.34,61.66A8,8,0,0,1,40,48H232a8,8,0,0,1,7.22,11.44Z"
  ] },
  "flow-arrow": { viewBox: "0 0 256 256", paths: [
    "M245.66,85.66l-32,32a8,8,0,0,1-11.32-11.32L220.69,88H208c-38.67,0-46.59,19-56.62,43.08C141.05,155.88,129.33,184,80,184H79a32,32,0,1,1,0-16h1c38.67,0,46.59-19,56.62-43.08C147,100.12,158.67,72,208,72h12.69L202.34,53.66a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,245.66,85.66Z"
  ] },
  "gear-six": { viewBox: "0 0 256 256", paths: [
    "M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"
  ] },
  "git-diff": { viewBox: "0 0 256 256", paths: [
    "M118.18,213.08c-.11.14-.24.27-.36.4l-.16.18-.17.15a4.83,4.83,0,0,1-.42.37,3.92,3.92,0,0,1-.32.25l-.3.22-.38.23a2.91,2.91,0,0,1-.3.17l-.37.19-.34.15-.36.13a2.84,2.84,0,0,1-.38.13l-.36.1c-.14,0-.26.07-.4.09l-.42.07-.35.05a7,7,0,0,1-.79,0H64a8,8,0,0,1,0-16H92.69L55,162.34a23.85,23.85,0,0,1-7-17V95a32,32,0,1,1,16,0v50.38A8,8,0,0,0,66.34,151L104,188.69V160a8,8,0,0,1,16,0v48a7,7,0,0,1,0,.8c0,.11,0,.21,0,.32s0,.3-.07.46a2.83,2.83,0,0,1-.09.37c0,.13-.06.26-.1.39s-.08.23-.12.35l-.14.39-.15.31c-.06.13-.12.27-.19.4s-.11.18-.16.28l-.24.39-.21.28ZM208,161V110.63a23.85,23.85,0,0,0-7-17L163.31,56H192a8,8,0,0,0,0-16H143.82l-.6,0c-.14,0-.28,0-.41.06l-.37,0-.43.11-.33.08-.4.14-.34.13-.35.16-.36.18a3.14,3.14,0,0,0-.31.18c-.12.07-.25.14-.36.22a3.55,3.55,0,0,0-.31.23,3.81,3.81,0,0,0-.32.24c-.15.12-.28.24-.42.37l-.17.15-.16.18c-.12.13-.25.26-.36.4l-.26.35-.21.28-.24.39c-.05.1-.11.19-.16.28s-.13.27-.19.4l-.15.31-.14.39c0,.12-.09.23-.12.35s-.07.26-.1.39a2.83,2.83,0,0,0-.09.37c0,.16,0,.31-.07.46s0,.21-.05.32a7,7,0,0,0,0,.8V96a8,8,0,0,0,16,0V67.31L189.66,105a8,8,0,0,1,2.34,5.66V161a32,32,0,1,0,16,0Z"
  ] },
  "graduation-cap": { viewBox: "0 0 256 256", paths: [
    "M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z"
  ] },
  handshake: { viewBox: "0 0 256 256", paths: [
    "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l40-40,15.08-15.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41Zm-41.87,41.86L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm-25.72,34.8a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z"
  ] },
  "hard-drives": { viewBox: "0 0 256 256", paths: [
    "M208,40H48A16,16,0,0,0,32,56v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40ZM180,92a12,12,0,1,1,12-12A12,12,0,0,1,180,92Z",
    "M208,136H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm-28,52a12,12,0,1,1,12-12A12,12,0,0,1,180,188Z"
  ] },
  headset: { viewBox: "0 0 256 256", paths: [
    "M232,128v80a40,40,0,0,1-40,40H136a8,8,0,0,1,0-16h56a24,24,0,0,0,24-24H192a24,24,0,0,1-24-24V144a24,24,0,0,1,24-24h23.65A88,88,0,0,0,66,65.54,87.29,87.29,0,0,0,40.36,120H64a24,24,0,0,1,24,24v40a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V128A104.11,104.11,0,0,1,201.89,54.66,103.41,103.41,0,0,1,232,128Z"
  ] },
  heartbeat: { viewBox: "0 0 256 256", paths: [
    "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0c-3.35-1.8-63.55-34.69-92.68-80.89A4,4,0,0,1,34.92,144H72a8,8,0,0,0,6.66-3.56l9.34-14,25.34,38a8,8,0,0,0,9.16,3.16,8.23,8.23,0,0,0,4.28-3.34L140.28,144H160a8,8,0,0,0,8-8.53,8.18,8.18,0,0,0-8.25-7.47H136a8,8,0,0,0-6.66,3.56l-9.34,14-25.34-38a8,8,0,0,0-9.17-3.16,8.25,8.25,0,0,0-4.27,3.34L67.72,128H23.53a4,4,0,0,1-3.83-2.81A76.93,76.93,0,0,1,16,102,62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"
  ] },
  "hourglass-medium": { viewBox: "0 0 256 256", paths: [
    "M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.59A16.09,16.09,0,0,0,200,75.64ZM184,180.36V216H72V180l48-36v24a8,8,0,0,0,16,0V144.08Zm0-104.72L178.23,80H77.33L72,76V40H184Z"
  ] },
  "identification-badge": { viewBox: "0 0 256 256", paths: [
    "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM96,48h64a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16Zm84.81,150.4a8,8,0,0,1-11.21-1.6,52,52,0,0,0-83.2,0,8,8,0,1,1-12.8-9.6A67.88,67.88,0,0,1,101,165.51a40,40,0,1,1,53.94,0A67.88,67.88,0,0,1,182.4,187.2,8,8,0,0,1,180.81,198.4ZM152,136a24,24,0,1,1-24-24A24,24,0,0,1,152,136Z"
  ] },
  lightbulb: { viewBox: "0 0 256 256", paths: [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"
  ] },
  lightning: { viewBox: "0 0 256 256", paths: [
    "M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z"
  ] },
  "lock-key": { viewBox: "0 0 256 256", paths: [
    "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm-72,78.63V184a8,8,0,0,1-16,0V158.63a24,24,0,1,1,16,0ZM160,80H96V56a32,32,0,0,1,64,0Z"
  ] },
  medal: { viewBox: "0 0 256 256", paths: [
    "M216,96A88,88,0,1,0,72,163.83V240a8,8,0,0,0,11.58,7.16L128,225l44.43,22.21A8.07,8.07,0,0,0,176,248a8,8,0,0,0,8-8V163.83A87.85,87.85,0,0,0,216,96ZM56,96a72,72,0,1,1,72,72A72.08,72.08,0,0,1,56,96Zm16,0a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"
  ] },
  megaphone: { viewBox: "0 0 256 256", paths: [
    "M200,72H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48,48,0,0,0,200,72ZM179,207.89l0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z"
  ] },
  "pen-nib": { viewBox: "0 0 256 256", paths: [
    "M243.31,81.36,174.63,12.68a16,16,0,0,0-22.63,0L123.56,41.12l-58,21.76A16,16,0,0,0,55.36,75.23L34.59,199.83a4,4,0,0,0,6.77,3.49l57-57a23.85,23.85,0,0,1-2.29-12.08,24,24,0,1,1,13.6,23.4l-57,57a4,4,0,0,0,3.49,6.77l124.61-20.77a16,16,0,0,0,12.35-10.16l21.77-58.07L243.31,104a16,16,0,0,0,0-22.63ZM208,116.68,139.32,48l24-24L232,92.68Z"
  ] },
  percent: { viewBox: "0 0 256 256", paths: [
    "M176,172a12,12,0,1,1-12-12A12,12,0,0,1,176,172ZM92,96A12,12,0,1,0,80,84,12,12,0,0,0,92,96ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM64,84A28,28,0,1,0,92,56,28,28,0,0,0,64,84Zm128,88a28,28,0,1,0-28,28A28,28,0,0,0,192,172ZM189.66,66.34a8,8,0,0,0-11.32,0l-112,112a8,8,0,0,0,11.32,11.32l112-112A8,8,0,0,0,189.66,66.34Z"
  ] },
  "person-simple-walk": { viewBox: "0 0 256 256", paths: [
    "M120,48a32,32,0,1,1,32,32A32,32,0,0,1,120,48Zm88,88c-28.64,0-41.81-13.3-55.75-27.37-3.53-3.57-7.18-7.26-11-10.58-37-32.14-96.22,22.73-98.72,25.08a8,8,0,0,0,10.95,11.66A163.88,163.88,0,0,1,84,113c13.78-7.38,25.39-10.23,34.7-8.58L64.66,228.81a8,8,0,0,0,4.15,10.52A7.84,7.84,0,0,0,72,240a8,8,0,0,0,7.34-4.81l33.59-77.27L144,180.12V232a8,8,0,0,0,16,0V176a8,8,0,0,0-3.35-6.51l-37.2-26.57L132.88,112c2.64,2.44,5.26,5.07,8,7.84C155.05,134.19,172.69,152,208,152a8,8,0,0,0,0-16Z"
  ] },
  "plugs-connected": { viewBox: "0 0 256 256", paths: [
    "M88.57,35A8,8,0,0,1,103.43,29l8,20A8,8,0,0,1,96.57,55ZM29,103.43l20,8A8,8,0,1,0,55,96.57l-20-8A8,8,0,0,0,29,103.43ZM227,152.57l-20-8A8,8,0,1,0,201,159.43l20,8A8,8,0,0,0,227,152.57ZM159.43,201A8,8,0,0,0,144.57,207l8,20A8,8,0,1,0,167.43,221ZM237.91,18.52a8,8,0,0,0-11.5-.18L174,70.75l-5.38-5.38a32,32,0,0,0-45.28,0L106.14,82.54a4,4,0,0,0,0,5.66l61.7,61.66a4,4,0,0,0,5.66,0l16.74-16.74a32.76,32.76,0,0,0,9.81-22.52,31.82,31.82,0,0,0-9.37-23.17l-5.38-5.37,52.2-52.17A8.22,8.22,0,0,0,237.91,18.52ZM85.64,90.34a8,8,0,0,0-11.49.18,8.22,8.22,0,0,0,.41,11.37L80.67,108,65.34,123.31A31.82,31.82,0,0,0,56,146.47,32.75,32.75,0,0,0,65.77,169l5,4.94L18.49,226.13a8.21,8.21,0,0,0-.61,11.1,8,8,0,0,0,11.72.43L82,185.25l5.37,5.38a32.1,32.1,0,0,0,45.29,0L148,175.31l6.34,6.35a8,8,0,0,0,11.32-11.32Z"
  ] },
  robot: { viewBox: "0 0 256 256", paths: [
    "M200,48H136V16a8,8,0,0,0-16,0V48H56A32,32,0,0,0,24,80V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32V80A32,32,0,0,0,200,48ZM172,96a12,12,0,1,1-12,12A12,12,0,0,1,172,96ZM96,184H80a16,16,0,0,1,0-32H96ZM84,120a12,12,0,1,1,12-12A12,12,0,0,1,84,120Zm60,64H112V152h32Zm32,0H160V152h16a16,16,0,0,1,0,32Z"
  ] },
  "shield-check": { viewBox: "0 0 256 256", paths: [
    "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
  ] },
  strategy: { viewBox: "0 0 256 256", paths: [
    "M108,188a32,32,0,1,1-32-32A32,32,0,0,1,108,188ZM53.66,117.66,68,103.31l14.34,14.35a8,8,0,0,0,11.32-11.32L79.31,92,93.66,77.66A8,8,0,0,0,82.34,66.34L68,80.69,53.66,66.34A8,8,0,0,0,42.34,77.66L56.69,92,42.34,106.34a8,8,0,0,0,11.32,11.32ZM215.31,188l14.35-14.34a8,8,0,0,0-11.32-11.32L204,176.69l-14.34-14.35a8,8,0,0,0-11.32,11.32L192.69,188l-14.35,14.34a8,8,0,0,0,11.32,11.32L204,199.31l14.34,14.35a8,8,0,0,0,11.32-11.32ZM165.66,50.34,163.31,48H184a8,8,0,0,0,0-16H144a8,8,0,0,0-8,8V80a8,8,0,0,0,16,0V59.31l2.34,2.35c17.93,17.93,17.9,35.4,14.71,46.9-4.64,16.77-19.36,31.77-35,35.68A8,8,0,0,0,136,160a8.13,8.13,0,0,0,1.95-.24c21.21-5.3,40.35-24.6,46.53-46.93C190.58,90.78,183.9,68.59,165.66,50.34Z"
  ] },
  target: { viewBox: "0 0 256 256", paths: [
    "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32L167.6,99.71h0l-37.71,37.71-23.95,23.95a40,40,0,0,0,62-35.67,8,8,0,1,1,16-.9,56,56,0,0,1-95.5,42.79h0a56,56,0,0,1,73.13-84.43L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"
  ] },
  "test-tube": { viewBox: "0 0 256 256", paths: [
    "M237.66,86.34l-60-60a8,8,0,0,0-11.32,0L37.11,155.57a44.77,44.77,0,0,0,63.32,63.32L212.32,107l22.21-7.4a8,8,0,0,0,3.13-13.25Zm-32.19,6.07a8,8,0,0,0-3.13,1.93l-39.57,39.57c-8.47,2.9-21.75,4-39.07-5-10.6-5.54-20.18-8-28.56-8.73L172,43.31,217.19,88.5Z"
  ] },
  "tree-structure": { viewBox: "0 0 256 256", paths: [
    "M144,96V80H128a8,8,0,0,0-8,8v80a8,8,0,0,0,8,8h16V160a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16v48a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V192H128a24,24,0,0,1-24-24V136H72v8a16,16,0,0,1-16,16H24A16,16,0,0,1,8,144V112A16,16,0,0,1,24,96H56a16,16,0,0,1,16,16v8h32V88a24,24,0,0,1,24-24h16V48a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16V96a16,16,0,0,1-16,16H160A16,16,0,0,1,144,96Z"
  ] },
  trophy: { viewBox: "0 0 256 256", paths: [
    "M232,64H208V48a8,8,0,0,0-8-8H56a8,8,0,0,0-8,8V64H24A16,16,0,0,0,8,80V96a40,40,0,0,0,40,40h3.65A80.13,80.13,0,0,0,120,191.61V216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V191.58c31.94-3.23,58.44-25.64,68.08-55.58H208a40,40,0,0,0,40-40V80A16,16,0,0,0,232,64ZM48,120A24,24,0,0,1,24,96V80H48v32q0,4,.39,8ZM232,96a24,24,0,0,1-24,24h-.5a81.81,81.81,0,0,0,.5-8.9V80h24Z"
  ] },
  users: { viewBox: "0 0 256 256", paths: [
    "M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"
  ] },
  "users-three": { viewBox: "0 0 256 256", paths: [
    "M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z"
  ] },
  "warning-octagon": { viewBox: "0 0 256 256", paths: [
    "M227.31,80.23,175.77,28.69A16.13,16.13,0,0,0,164.45,24H91.55a16.13,16.13,0,0,0-11.32,4.69L28.69,80.23A16.13,16.13,0,0,0,24,91.55v72.9a16.13,16.13,0,0,0,4.69,11.32l51.54,51.54A16.13,16.13,0,0,0,91.55,232h72.9a16.13,16.13,0,0,0,11.32-4.69l51.54-51.54A16.13,16.13,0,0,0,232,164.45V91.55A16.13,16.13,0,0,0,227.31,80.23ZM120,80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm8,104a12,12,0,1,1,12-12A12,12,0,0,1,128,184Z"
  ] },
  wrench: { viewBox: "0 0 256 256", paths: [
    "M232,96a72,72,0,0,1-100.94,66L79,222.22c-.12.14-.26.29-.39.42a32,32,0,0,1-45.26-45.26c.14-.13.28-.27.43-.39L94,124.94a72.07,72.07,0,0,1,83.54-98.78,8,8,0,0,1,3.93,13.19L144,80l5.66,26.35L176,112l40.65-37.52a8,8,0,0,1,13.19,3.93A72.6,72.6,0,0,1,232,96Z"
  ] }
}, lt = ["viewBox", "width", "height"], it = ["d"], st = ["title"], nt = ["viewBox", "width", "height"], ot = ["d"], rt = /* @__PURE__ */ S({
  __name: "ProposalIcon",
  props: {
    concept: {},
    variant: { default: "hero" },
    tone: {},
    size: { default: 82 }
  },
  setup(e) {
    const s = e, r = $(() => {
      const o = te[s.concept];
      return o || console.warn(`[ProposalIcon] Unknown concept: "${s.concept}"`), o;
    }), d = $(() => {
      if (!r.value) return null;
      const o = at[r.value.glyph];
      return o || console.warn(`[ProposalIcon] Missing glyph: "${r.value.glyph}" — npm run build:proposal-icons`), o ?? null;
    }), i = $(() => {
      var o;
      return s.tone ?? ((o = r.value) == null ? void 0 : o.tone) ?? "blue";
    }), c = { hero: 0.46, path: 0.48, inline: 1 }, h = $(() => Math.round(s.size * c[s.variant]));
    return (o, u) => {
      var p;
      return d.value && e.variant === "inline" ? (t(), l("svg", {
        key: 0,
        class: "proposal-glyph",
        viewBox: d.value.viewBox,
        width: h.value,
        height: h.value,
        focusable: "false",
        "aria-hidden": "true"
      }, [
        (t(!0), l(m, null, v(d.value.paths, (g, f) => (t(), l("path", {
          key: f,
          d: g,
          fill: "currentColor"
        }, null, 8, it))), 128))
      ], 8, lt)) : d.value ? (t(), l("span", {
        key: 1,
        class: Z(["proposal-icon", [`variant-${e.variant}`, `tone-${i.value}`]]),
        style: x({ "--badge-size": e.size + "px" }),
        title: (p = r.value) == null ? void 0 : p.label
      }, [
        (t(), l("svg", {
          viewBox: d.value.viewBox,
          width: h.value,
          height: h.value,
          focusable: "false",
          "aria-hidden": "true"
        }, [
          (t(!0), l(m, null, v(d.value.paths, (g, f) => (t(), l("path", {
            key: f,
            d: g,
            fill: "currentColor"
          }, null, 8, ot))), 128))
        ], 8, nt))
      ], 14, st)) : y("", !0);
    };
  }
}), ct = /* @__PURE__ */ E(rt, [["__scopeId", "data-v-39614e9c"]]), le = Symbol("presentation-illustration-style"), dt = ["people", "quality", "schedule", "verified", "next", "converted-data", "understanding", "strategy", "organization", "staffing", "risk", "security", "training", "deliverable", "stabilization", "maintenance", "integration", "infrastructure", "testing", "requirements-traceability", "evaluation-criteria", "budget-cost", "data-quality", "user-experience", "ai-assistant", "knowledge-search", "operations-handover"], ie = [
  { id: "legacy-server", label: "노후 시스템 · 이력", concept: "platform", tags: ["서버", "시스템", "레거시", "이력"], file: "legacy-server.png" },
  { id: "system-blocks", label: "제도 · 시스템 구현", concept: "mapping", tags: ["제도", "설계", "블록", "문서"], file: "system-blocks.png" },
  { id: "analytics-review", label: "성과 분석 · 검토", concept: "performance", tags: ["성과", "차트", "분석", "검토"], file: "analytics-review.png" },
  { id: "data-migration", label: "데이터 이관", concept: "data-migration", tags: ["데이터", "이관", "통합", "저장"], file: "data-migration.png" },
  { id: "workflow-design", label: "업무 · 제도 설계", concept: "workflow", tags: ["업무", "절차", "제도", "설계"], file: "workflow-design.png" },
  { id: "performance-target", label: "성과 · 목표 달성", concept: "performance", tags: ["성과", "목표", "지표", "KPI"], file: "performance-target.png" },
  ...dt.map((e) => ({ id: e, label: te[e].label, concept: e, tags: te[e].terms, file: `${e}.png` }))
], ut = [
  ...ie,
  { id: "project-lead", label: "프로젝트 책임자", concept: "organization", tags: ["PM", "책임자", "프로젝트", "총괄", "관리자"], file: "project-lead.png" },
  { id: "business-design-team", label: "업무·설계팀", concept: "workflow", tags: ["업무", "설계", "팀", "요구사항", "분석"], file: "business-design-team.png" },
  { id: "development-integration-team", label: "개발·연계팀", concept: "integration", tags: ["개발", "연계", "팀", "코드", "DB"], file: "development-integration-team.png" },
  { id: "quality-assurance-team", label: "품질·검증팀", concept: "quality", tags: ["품질", "검증", "QA", "테스트", "팀"], file: "quality-assurance-team.png" },
  { id: "cloud-service", label: "클라우드 서비스", concept: "infrastructure", tags: ["클라우드", "서버", "서비스", "인프라", "SaaS"], file: "cloud-service.png" },
  { id: "api-connection", label: "API 연계", concept: "integration", tags: ["API", "연계", "인터페이스", "연결", "통합"], file: "api-connection.png" },
  { id: "document-search", label: "문서 검색", concept: "understanding", tags: ["문서", "검색", "조회", "분석", "탐색"], file: "document-search.png" },
  { id: "approval-workflow", label: "결재 승인", concept: "verified", tags: ["결재", "승인", "검토", "확인", "완료"], file: "approval-workflow.png" },
  { id: "calendar-notice", label: "일정 안내 · 통지", concept: "schedule", tags: ["일정", "통지", "안내"], file: "calendar-notice.webp" },
  // 무광 세트(2026-12-16) — JDC 완성본의 소재를 참고해 유리 광택 없이 새로 생성. 메타: icons/matte/generation.json
  { id: "people-matte", label: "인사·직무 (무광)", concept: "people", tags: ["인사", "직무", "구성원", "무광"], file: "people-matte.webp" },
  { id: "quality-matte", label: "품질 검증 (무광)", concept: "quality", tags: ["품질", "검증", "보증", "무광"], file: "quality-matte.webp" },
  { id: "ai-assistant-matte", label: "AI 지원 (무광)", concept: "ai-assistant", tags: ["AI", "인공지능", "자동화", "무광"], file: "ai-assistant-matte.webp" },
  { id: "strategy-compass", label: "전략 방향", concept: "strategy", tags: ["전략", "방향", "나침반", "추진"], file: "strategy-compass.webp" },
  { id: "standards-book", label: "기준 · 표준", concept: "evaluation-criteria", tags: ["기준", "표준", "규정", "매뉴얼"], file: "standards-book.webp" },
  { id: "data-server", label: "데이터 서버", concept: "infrastructure", tags: ["서버", "DB", "데이터", "인프라"], file: "data-server.webp" },
  { id: "security-shield", label: "보안 · 보호", concept: "security", tags: ["보안", "보호", "개인정보", "권한"], file: "security-shield.webp" },
  { id: "insight-idea", label: "아이디어 · 통찰", concept: "understanding", tags: ["아이디어", "통찰", "제안", "이해"], file: "insight-idea.webp" },
  { id: "milestone-calendar", label: "일정 · 마일스톤", concept: "schedule", tags: ["일정", "마일스톤", "기한", "오픈"], file: "milestone-calendar.webp" },
  { id: "goal-target", label: "목표 달성", concept: "goal", tags: ["목표", "달성", "과녁", "KPI"], file: "goal-target.webp" },
  { id: "collaboration", label: "협업 · 합의", concept: "organization", tags: ["협업", "합의", "파트너", "고객"], file: "collaboration.webp" },
  { id: "organization-chart", label: "조직 체계", concept: "organization", tags: ["조직", "체계", "조직도", "구성"], file: "organization-chart.webp" },
  { id: "growth-chart", label: "성장 · 향상", concept: "performance", tags: ["성장", "향상", "개선", "추이"], file: "growth-chart.webp" },
  { id: "system-settings", label: "시스템 설정", concept: "platform", tags: ["시스템", "설정", "기능", "구축"], file: "system-settings.webp" },
  { id: "deliverable-docs", label: "산출물 문서", concept: "deliverable", tags: ["산출물", "문서", "보고서", "제출"], file: "deliverable-docs.webp" },
  { id: "analysis-search", label: "분석 · 진단", concept: "knowledge-search", tags: ["분석", "진단", "현황", "조회"], file: "analysis-search.webp" },
  { id: "training-cap", label: "교육 · 역량", concept: "training", tags: ["교육", "역량", "학습", "CDP"], file: "training-cap.webp" },
  { id: "portal-dashboard", label: "포털 · 대시보드", concept: "user-experience", tags: ["포털", "대시보드", "화면", "모니터링"], file: "portal-dashboard.webp" },
  { id: "roadmap-route", label: "로드맵 · 경로", concept: "next", tags: ["로드맵", "경로", "단계", "여정"], file: "roadmap-route.webp" },
  { id: "integration-puzzle", label: "연계 · 통합", concept: "integration", tags: ["연계", "통합", "결합", "호환"], file: "integration-puzzle.webp" },
  { id: "operations-support", label: "운영 지원", concept: "operations-handover", tags: ["운영", "지원", "헬프데스크", "유지관리"], file: "operations-support.webp" },
  { id: "evaluation-review", label: "평가 · 심사", concept: "evaluation-criteria", tags: ["평가", "심사", "점수", "다면평가"], file: "evaluation-review.webp" },
  { id: "migration-transfer", label: "데이터 이전", concept: "data-migration", tags: ["이관", "이전", "전환", "마이그레이션"], file: "migration-transfer.webp" },
  // 반광 세트(2026-12-16) — JDC 완성본의 작은 아이콘처럼 적당한 광, 유리·투명 제외. 메타: icons/soft/generation.json
  { id: "doc-search-soft", label: "문서 검토", concept: "knowledge-search", tags: ["문서", "검토", "분석", "조회"], file: "doc-search-soft.webp" },
  { id: "data-check-soft", label: "데이터 검증", concept: "data-quality", tags: ["데이터", "검증", "정합성", "품질"], file: "data-check-soft.webp" },
  { id: "monitor-gear-soft", label: "시스템 구축", concept: "platform", tags: ["시스템", "화면", "설정", "구축"], file: "monitor-gear-soft.webp" },
  { id: "cycle-coins-soft", label: "예산 · 순환", concept: "budget-cost", tags: ["예산", "비용", "순환", "재정"], file: "cycle-coins-soft.webp" },
  { id: "doc-check-soft", label: "확인 완료 문서", concept: "verified", tags: ["확인", "승인", "완료", "문서"], file: "doc-check-soft.webp" },
  { id: "gear-play-soft", label: "운영 실행", concept: "operation", tags: ["운영", "실행", "가동", "안정화"], file: "gear-play-soft.webp" },
  { id: "lock-shield-soft", label: "보안 · 잠금", concept: "security", tags: ["보안", "잠금", "개인정보", "권한"], file: "lock-shield-soft.webp" },
  { id: "bar-chart-soft", label: "성과 상승", concept: "performance", tags: ["성과", "상승", "지표", "추이"], file: "bar-chart-soft.webp" },
  { id: "team-soft", label: "구성원", concept: "people", tags: ["구성원", "직원", "팀", "인사"], file: "team-soft.webp" },
  { id: "org-tree-soft", label: "조직 구조", concept: "organization", tags: ["조직", "구조", "계층", "인원"], file: "org-tree-soft.webp" },
  { id: "notepad-pen-soft", label: "기록 · 작성", concept: "deliverable", tags: ["기록", "작성", "문서", "산출물"], file: "notepad-pen-soft.webp" },
  { id: "growth-arrow-soft", label: "성장 추이", concept: "performance", tags: ["성장", "향상", "KPI", "목표"], file: "growth-arrow-soft.webp" },
  { id: "user-gear-soft", label: "담당자 · 운영자", concept: "staffing", tags: ["담당자", "운영자", "인력", "관리자"], file: "user-gear-soft.webp" },
  { id: "chart-flag-soft", label: "목표 달성 지표", concept: "performance", tags: ["목표", "달성", "지표", "마일스톤"], file: "chart-flag-soft.webp" },
  { id: "cap-book-soft", label: "교육 · 학습", concept: "training", tags: ["교육", "학습", "역량", "CDP"], file: "cap-book-soft.webp" },
  { id: "user-star-soft", label: "우수 인재 · 평가", concept: "evaluation-criteria", tags: ["평가", "우수", "인재", "역량"], file: "user-star-soft.webp" },
  // 2차 추가(2026-12-17) — JDC 제안요약서에서 자주 쓰인 의미. 반광·무광 한 쌍씩. 메타: icons/soft·matte/generation.json
  { id: "walking-path-soft", label: "수행 경험 · 실행", concept: "track-record", tags: ["경험", "실행", "수행", "길"], file: "walking-path-soft.webp" },
  { id: "walking-path-matte", label: "수행 경험 · 실행", concept: "track-record", tags: ["경험", "실행", "수행", "길"], file: "walking-path-matte.webp" },
  { id: "award-ribbon-soft", label: "인정 · 수상", concept: "award", tags: ["수상", "인증", "최다", "검증"], file: "award-ribbon-soft.webp" },
  { id: "award-ribbon-matte", label: "인정 · 수상", concept: "award", tags: ["수상", "인증", "최다", "검증"], file: "award-ribbon-matte.webp" },
  { id: "chat-bubbles-soft", label: "소통 · 협의", concept: "communication", tags: ["소통", "협의", "문의", "대화"], file: "chat-bubbles-soft.webp" },
  { id: "chat-bubbles-matte", label: "소통 · 협의", concept: "communication", tags: ["소통", "협의", "문의", "대화"], file: "chat-bubbles-matte.webp" },
  { id: "server-hourglass-soft", label: "노후 시스템 · 시간", concept: "time-limit", tags: ["노후", "시스템", "시간", "재구축"], file: "server-hourglass-soft.webp" },
  { id: "server-hourglass-matte", label: "노후 시스템 · 시간", concept: "time-limit", tags: ["노후", "시스템", "시간", "재구축"], file: "server-hourglass-matte.webp" },
  { id: "hourglass-soft", label: "시간 · 기한", concept: "time-limit", tags: ["시간", "기한", "일정", "지연"], file: "hourglass-soft.webp" },
  { id: "hourglass-matte", label: "시간 · 기한", concept: "time-limit", tags: ["시간", "기한", "일정", "지연"], file: "hourglass-matte.webp" },
  { id: "data-sync-soft", label: "데이터 동기화", concept: "converted-data", tags: ["동기화", "재구축", "이관", "무중단"], file: "data-sync-soft.webp" },
  { id: "data-sync-matte", label: "데이터 동기화", concept: "converted-data", tags: ["동기화", "재구축", "이관", "무중단"], file: "data-sync-matte.webp" },
  { id: "blueprint-pen-soft", label: "설계도 · 제도 반영", concept: "design-blueprint", tags: ["설계", "설계도", "컨설팅", "제도"], file: "blueprint-pen-soft.webp" },
  { id: "blueprint-pen-matte", label: "설계도 · 제도 반영", concept: "design-blueprint", tags: ["설계", "설계도", "컨설팅", "제도"], file: "blueprint-pen-matte.webp" },
  { id: "dashboard-check-soft", label: "검증된 성과관리", concept: "performance", tags: ["성과관리", "대시보드", "검증", "지표"], file: "dashboard-check-soft.webp" },
  { id: "dashboard-check-matte", label: "검증된 성과관리", concept: "performance", tags: ["성과관리", "대시보드", "검증", "지표"], file: "dashboard-check-matte.webp" },
  { id: "people-network-soft", label: "함께 만드는 참여", concept: "organization", tags: ["참여", "협업", "현업", "네트워크"], file: "people-network-soft.webp" },
  { id: "people-network-matte", label: "함께 만드는 참여", concept: "organization", tags: ["참여", "협업", "현업", "네트워크"], file: "people-network-matte.webp" },
  { id: "final-cutover-soft", label: "최종 전환", concept: "converted-data", tags: ["전환", "이행", "오픈", "반영"], file: "final-cutover-soft.webp" },
  { id: "final-cutover-matte", label: "최종 전환", concept: "converted-data", tags: ["전환", "이행", "오픈", "반영"], file: "final-cutover-matte.webp" },
  { id: "calendar-soft", label: "달력 · 일정", concept: "schedule", tags: ["달력", "일정", "기간", "날짜"], file: "calendar-soft.webp" },
  { id: "calendar-matte", label: "달력 · 일정", concept: "schedule", tags: ["달력", "일정", "기간", "날짜"], file: "calendar-matte.webp" },
  { id: "institution-soft", label: "공공기관", concept: "institution", tags: ["공공기관", "기관", "발주처", "고객사"], file: "institution-soft.webp" },
  { id: "institution-matte", label: "공공기관", concept: "institution", tags: ["공공기관", "기관", "발주처", "고객사"], file: "institution-matte.webp" },
  { id: "trophy-soft", label: "성취 · 1위", concept: "achievement", tags: ["1위", "성취", "점유율", "우승"], file: "trophy-soft.webp" },
  { id: "trophy-matte", label: "성취 · 1위", concept: "achievement", tags: ["1위", "성취", "점유율", "우승"], file: "trophy-matte.webp" },
  { id: "headset-soft", label: "운영 지원 · 상담", concept: "support", tags: ["지원", "상담", "헬프데스크", "유지관리"], file: "headset-soft.webp" },
  { id: "headset-matte", label: "운영 지원 · 상담", concept: "support", tags: ["지원", "상담", "헬프데스크", "유지관리"], file: "headset-matte.webp" },
  { id: "finish-flag-soft", label: "완주 · 오픈", concept: "milestone", tags: ["완주", "오픈", "개통", "마일스톤"], file: "finish-flag-soft.webp" },
  { id: "finish-flag-matte", label: "완주 · 오픈", concept: "milestone", tags: ["완주", "오픈", "개통", "마일스톤"], file: "finish-flag-matte.webp" },
  { id: "shield-lock-matte", label: "보안 · 잠금", concept: "security", tags: ["보안", "잠금", "개인정보", "권한"], file: "shield-lock-matte.webp" },
  { id: "lightbulb-soft", label: "아이디어 · 통찰", concept: "understanding", tags: ["아이디어", "통찰", "제안", "프로토타입"], file: "lightbulb-soft.webp" },
  { id: "compass-soft", label: "전략 방향", concept: "strategy", tags: ["전략", "방향", "나침반", "컨설팅"], file: "compass-soft.webp" },
  { id: "target-soft", label: "목표 달성", concept: "goal", tags: ["목표", "과녁", "전략목표", "KPI"], file: "target-soft.webp" },
  // 반광 4차(2026-12-23) — 사업관리 장표(통합 컨트롤 타워)에서 자주 쓰는 의미. 상체만 나온 인물·노트북·관제탑
  { id: "control-tower-soft", label: "총괄 · 관제", concept: "organization", tags: ["총괄", "관제", "컨트롤타워", "통합관리", "PMO"], file: "control-tower-soft.webp" },
  { id: "person-bust-soft", label: "책임자 · PM", concept: "staffing", tags: ["PM", "책임자", "담당자", "인물"], file: "person-bust-soft.webp" },
  { id: "team-bust-soft", label: "수행 조직", concept: "organization", tags: ["수행조직", "팀", "구성원", "인력"], file: "team-bust-soft.webp" },
  { id: "laptop-code-soft", label: "개발 · 납품 S/W", concept: "deliverable", tags: ["개발", "소프트웨어", "납품", "코드"], file: "laptop-code-soft.webp" },
  { id: "laptop-docs-soft", label: "업무 관리 · 문서", concept: "knowledge-search", tags: ["업무", "문서", "관리", "노트북"], file: "laptop-docs-soft.webp" },
  { id: "control-hub-soft", label: "통합 관제 · 컨트롤 타워", concept: "organization", tags: ["통합관리", "관제", "컨트롤타워", "모니터링", "PMO"], file: "control-hub-soft.webp" },
  { id: "monitor-analytics-soft", label: "분석 · 모니터링", concept: "performance", tags: ["분석", "모니터링", "대시보드", "통계"], file: "monitor-analytics-soft.webp" },
  { id: "certificate-doc-soft", label: "인증 · 확인 문서", concept: "verified", tags: ["인증", "확인서", "검수", "산출물"], file: "certificate-doc-soft.webp" },
  { id: "printer-soft", label: "출력 · 인쇄", concept: "deliverable", tags: ["출력", "인쇄", "보고서", "문서"], file: "printer-soft.webp" },
  { id: "schedule-mail-soft", label: "일정 · 알림", concept: "schedule", tags: ["일정", "알림", "메일", "체크리스트"], file: "schedule-mail-soft.webp" },
  // 반광 3차(2026-12-17) — 유광 개선 시험본이 클레이 느낌이라 반광으로 편입
  { id: "db-stack-soft", label: "데이터 저장", concept: "data-migration", tags: ["데이터", "DB", "저장", "이관"], file: "db-stack-soft.webp" },
  { id: "clipboard-star-soft", label: "품질 점검", concept: "quality", tags: ["품질", "점검", "체크리스트", "우수"], file: "clipboard-star-soft.webp" },
  { id: "doc-cubes-soft", label: "업무 연계", concept: "workflow", tags: ["업무", "연계", "흐름", "모듈"], file: "doc-cubes-soft.webp" },
  { id: "calendar-pencil-soft", label: "일정 수립", concept: "schedule", tags: ["일정", "계획", "달력", "작성"], file: "calendar-pencil-soft.webp" },
  { id: "target-bars-soft", label: "성과 목표", concept: "performance", tags: ["성과", "목표", "과녁", "지표"], file: "target-bars-soft.webp" },
  { id: "check-badge-soft", label: "확인 완료", concept: "verified", tags: ["확인", "완료", "승인", "검증"], file: "check-badge-soft.webp" },
  { id: "arrow-right-soft", label: "다음 단계", concept: "next", tags: ["다음", "이행", "전환", "진행"], file: "arrow-right-soft.webp" },
  { id: "server-timer-soft", label: "시스템 · 서버", concept: "platform", tags: ["시스템", "서버", "기반", "노후"], file: "server-timer-soft.webp" },
  // 무광 1차 남색본(2026-12-16) 복원 — 진한 남색 무광. 원본: scratchpad icons/out (gen.py 기본 STYLE)
  { id: "ai-assistant-navy", label: "AI 지원 (남색)", concept: "ai-assistant", tags: ["AI", "인공지능", "자동화", "무광"], file: "ai-assistant-navy.webp" },
  { id: "analysis-search-navy", label: "분석 · 진단 (남색)", concept: "knowledge-search", tags: ["분석", "진단", "현황", "조회"], file: "analysis-search-navy.webp" },
  { id: "collaboration-navy", label: "협업 · 합의 (남색)", concept: "organization", tags: ["협업", "합의", "파트너", "고객"], file: "collaboration-navy.webp" },
  { id: "data-server-navy", label: "데이터 서버 (남색)", concept: "infrastructure", tags: ["서버", "DB", "데이터", "인프라"], file: "data-server-navy.webp" },
  { id: "deliverable-docs-navy", label: "산출물 문서 (남색)", concept: "deliverable", tags: ["산출물", "문서", "보고서", "제출"], file: "deliverable-docs-navy.webp" },
  { id: "evaluation-review-navy", label: "평가 · 심사 (남색)", concept: "evaluation-criteria", tags: ["평가", "심사", "점수", "다면평가"], file: "evaluation-review-navy.webp" },
  { id: "goal-target-navy", label: "목표 달성 (남색)", concept: "goal", tags: ["목표", "달성", "과녁", "KPI"], file: "goal-target-navy.webp" },
  { id: "growth-chart-navy", label: "성장 · 향상 (남색)", concept: "performance", tags: ["성장", "향상", "개선", "추이"], file: "growth-chart-navy.webp" },
  { id: "insight-idea-navy", label: "아이디어 · 통찰 (남색)", concept: "understanding", tags: ["아이디어", "통찰", "제안", "이해"], file: "insight-idea-navy.webp" },
  { id: "integration-puzzle-navy", label: "연계 · 통합 (남색)", concept: "integration", tags: ["연계", "통합", "결합", "호환"], file: "integration-puzzle-navy.webp" },
  { id: "migration-transfer-navy", label: "데이터 이전 (남색)", concept: "data-migration", tags: ["이관", "이전", "전환", "마이그레이션"], file: "migration-transfer-navy.webp" },
  { id: "milestone-calendar-navy", label: "일정 · 마일스톤 (남색)", concept: "schedule", tags: ["일정", "마일스톤", "기한", "오픈"], file: "milestone-calendar-navy.webp" },
  { id: "operations-support-navy", label: "운영 지원 (남색)", concept: "operations-handover", tags: ["운영", "지원", "헬프데스크", "유지관리"], file: "operations-support-navy.webp" },
  { id: "organization-chart-navy", label: "조직 체계 (남색)", concept: "organization", tags: ["조직", "체계", "조직도", "구성"], file: "organization-chart-navy.webp" },
  { id: "people-navy", label: "인사·직무 (남색)", concept: "people", tags: ["인사", "직무", "구성원", "무광"], file: "people-navy.webp" },
  { id: "portal-dashboard-navy", label: "포털 · 대시보드 (남색)", concept: "user-experience", tags: ["포털", "대시보드", "화면", "모니터링"], file: "portal-dashboard-navy.webp" },
  { id: "quality-navy", label: "품질 검증 (남색)", concept: "quality", tags: ["품질", "검증", "보증", "무광"], file: "quality-navy.webp" },
  { id: "roadmap-route-navy", label: "로드맵 · 경로 (남색)", concept: "next", tags: ["로드맵", "경로", "단계", "여정"], file: "roadmap-route-navy.webp" },
  { id: "security-shield-navy", label: "보안 · 보호 (남색)", concept: "security", tags: ["보안", "보호", "개인정보", "권한"], file: "security-shield-navy.webp" },
  { id: "standards-book-navy", label: "기준 · 표준 (남색)", concept: "evaluation-criteria", tags: ["기준", "표준", "규정", "매뉴얼"], file: "standards-book-navy.webp" },
  { id: "strategy-compass-navy", label: "전략 방향 (남색)", concept: "strategy", tags: ["전략", "방향", "나침반", "추진"], file: "strategy-compass-navy.webp" },
  { id: "system-settings-navy", label: "시스템 설정 (남색)", concept: "platform", tags: ["시스템", "설정", "기능", "구축"], file: "system-settings-navy.webp" },
  { id: "training-cap-navy", label: "교육 · 역량 (남색)", concept: "training", tags: ["교육", "역량", "학습", "CDP"], file: "training-cap-navy.webp" },
  // 클린 세트(2026-12-17) — 파스텔 하늘색·무광, 포털 서비스 아이콘처럼 정돈된 느낌. 메타: icons/clean/generation.json
  { id: "doc-check-clean", label: "확인 완료 문서", concept: "verified", tags: ["확인", "승인", "완료"], file: "doc-check-clean.webp" },
  { id: "gear-play-clean", label: "운영 실행", concept: "operation", tags: ["운영", "실행", "가동"], file: "gear-play-clean.webp" },
  { id: "lock-shield-clean", label: "보안 · 잠금", concept: "security", tags: ["보안", "개인정보", "권한"], file: "lock-shield-clean.webp" },
  { id: "data-check-clean", label: "데이터 검증", concept: "data-quality", tags: ["데이터", "검증", "정합성"], file: "data-check-clean.webp" },
  { id: "monitor-gear-clean", label: "시스템 구축", concept: "platform", tags: ["시스템", "화면", "구축"], file: "monitor-gear-clean.webp" },
  { id: "growth-bars-clean", label: "성과 상승", concept: "performance", tags: ["성과", "상승", "지표"], file: "growth-bars-clean.webp" },
  { id: "team-clean", label: "구성원", concept: "people", tags: ["구성원", "직원", "팀"], file: "team-clean.webp" },
  { id: "calendar-clean", label: "달력 · 일정", concept: "schedule", tags: ["달력", "일정", "기간"], file: "calendar-clean.webp" },
  { id: "target-clean", label: "목표", concept: "goal", tags: ["목표", "과녁", "KPI"], file: "target-clean.webp" },
  { id: "lightbulb-clean", label: "아이디어 · 통찰", concept: "understanding", tags: ["아이디어", "통찰", "제안"], file: "lightbulb-clean.webp" },
  { id: "chat-clean", label: "소통 · 협의", concept: "communication", tags: ["소통", "협의", "문의"], file: "chat-clean.webp" },
  { id: "doc-search-clean", label: "문서 검토", concept: "knowledge-search", tags: ["문서", "검토", "분석"], file: "doc-search-clean.webp" },
  { id: "lightning-clean", label: "신속 · 즉시", concept: "speed", tags: ["신속", "즉시", "자동"], file: "lightning-clean.webp" },
  { id: "award-clean", label: "인정 · 수상", concept: "award", tags: ["수상", "인증", "최다"], file: "award-clean.webp" },
  { id: "building-clean", label: "기관 · 회사", concept: "institution", tags: ["기관", "회사", "본사"], file: "building-clean.webp" },
  { id: "percent-badge-clean", label: "비율 · 달성률", concept: "rate", tags: ["비율", "달성률", "충족률"], file: "percent-badge-clean.webp" },
  { id: "org-tree-clean", label: "조직 구조", concept: "organization", tags: ["조직", "구조", "계층"], file: "org-tree-clean.webp" },
  { id: "clipboard-check-clean", label: "점검 목록", concept: "evaluation-criteria", tags: ["점검", "체크리스트", "평가"], file: "clipboard-check-clean.webp" },
  { id: "graduation-cap-clean", label: "교육 · 학습", concept: "training", tags: ["교육", "학습", "역량"], file: "graduation-cap-clean.webp" },
  { id: "headset-clean", label: "운영 지원 · 상담", concept: "support", tags: ["지원", "상담", "헬프데스크"], file: "headset-clean.webp" },
  { id: "cloud-clean", label: "클라우드", concept: "infrastructure", tags: ["클라우드", "업로드", "인프라"], file: "cloud-clean.webp" },
  { id: "handshake-clean", label: "협업 · 합의", concept: "operations-handover", tags: ["협업", "합의", "파트너"], file: "handshake-clean.webp" },
  { id: "puzzle-clean", label: "연계 · 통합", concept: "integration", tags: ["연계", "통합", "결합"], file: "puzzle-clean.webp" },
  { id: "flag-clean", label: "완주 · 오픈", concept: "milestone", tags: ["완주", "오픈", "마일스톤"], file: "flag-clean.webp" },
  { id: "hourglass-clean", label: "시간 · 기한", concept: "time-limit", tags: ["시간", "기한", "일정"], file: "hourglass-clean.webp" },
  { id: "compass-clean", label: "전략 방향", concept: "strategy", tags: ["전략", "방향", "나침반"], file: "compass-clean.webp" },
  { id: "folder-clean", label: "자료 · 산출물", concept: "deliverable", tags: ["자료", "폴더", "산출물"], file: "folder-clean.webp" },
  { id: "megaphone-clean", label: "공지 · 홍보", concept: "notice", tags: ["공지", "홍보", "안내"], file: "megaphone-clean.webp" }
], he = /* @__PURE__ */ new Set(["schedule", "training", "quality", "performance-target", "people", "evaluation-criteria", "calendar-notice", "deliverable", "analytics-review"]), pe = /* @__PURE__ */ new Set(["ai-assistant-navy", "analysis-search-navy", "collaboration-navy", "data-server-navy", "deliverable-docs-navy", "evaluation-review-navy", "goal-target-navy", "growth-chart-navy", "insight-idea-navy", "integration-puzzle-navy", "migration-transfer-navy", "milestone-calendar-navy", "operations-support-navy", "organization-chart-navy", "people-navy", "portal-dashboard-navy", "quality-navy", "roadmap-route-navy", "security-shield-navy", "standards-book-navy", "strategy-compass-navy", "system-settings-navy", "training-cap-navy", "people-matte", "quality-matte", "ai-assistant-matte", "strategy-compass", "standards-book", "data-server", "security-shield", "insight-idea", "milestone-calendar", "goal-target", "collaboration", "organization-chart", "growth-chart", "system-settings", "deliverable-docs", "analysis-search", "training-cap", "portal-dashboard", "roadmap-route", "integration-puzzle", "operations-support", "evaluation-review", "migration-transfer", "walking-path-matte", "award-ribbon-matte", "chat-bubbles-matte", "server-hourglass-matte", "hourglass-matte", "data-sync-matte", "blueprint-pen-matte", "dashboard-check-matte", "people-network-matte", "final-cutover-matte", "calendar-matte", "institution-matte", "trophy-matte", "headset-matte", "finish-flag-matte", "shield-lock-matte"]), ge = /* @__PURE__ */ new Set(["db-stack-soft", "clipboard-star-soft", "doc-cubes-soft", "calendar-pencil-soft", "target-bars-soft", "check-badge-soft", "arrow-right-soft", "server-timer-soft", "doc-search-soft", "data-check-soft", "monitor-gear-soft", "cycle-coins-soft", "doc-check-soft", "gear-play-soft", "lock-shield-soft", "bar-chart-soft", "team-soft", "org-tree-soft", "notepad-pen-soft", "growth-arrow-soft", "user-gear-soft", "chart-flag-soft", "cap-book-soft", "user-star-soft", "walking-path-soft", "award-ribbon-soft", "chat-bubbles-soft", "server-hourglass-soft", "hourglass-soft", "data-sync-soft", "blueprint-pen-soft", "dashboard-check-soft", "people-network-soft", "final-cutover-soft", "calendar-soft", "institution-soft", "trophy-soft", "headset-soft", "finish-flag-soft", "lightbulb-soft", "compass-soft", "target-soft", "control-tower-soft", "person-bust-soft", "team-bust-soft", "laptop-code-soft", "laptop-docs-soft", "control-hub-soft", "monitor-analytics-soft", "certificate-doc-soft", "printer-soft", "schedule-mail-soft"]), be = /* @__PURE__ */ new Set(["org-tree-clean", "clipboard-check-clean", "graduation-cap-clean", "headset-clean", "cloud-clean", "handshake-clean", "puzzle-clean", "flag-clean", "hourglass-clean", "compass-clean", "folder-clean", "megaphone-clean", "doc-check-clean", "gear-play-clean", "lock-shield-clean", "data-check-clean", "monitor-gear-clean", "growth-bars-clean", "team-clean", "calendar-clean", "target-clean", "lightbulb-clean", "chat-clean", "doc-search-clean", "lightning-clean", "award-clean", "building-clean", "percent-badge-clean"]), se = ut.map((e) => ({
  ...e,
  set: be.has(e.id) ? "clean" : ge.has(e.id) ? "soft" : pe.has(e.id) ? "matte" : he.has(e.id) ? "studio" : "glass",
  file: be.has(e.id) ? `clean/${e.id}.webp` : ge.has(e.id) ? `soft/${e.id}.webp` : pe.has(e.id) ? `matte/${e.id}.webp` : he.has(e.id) ? `studio/${e.id}.webp` : "jdc-glass/" + e.file
})), xe = Object.fromEntries(se.map((e) => [e.id, e])), ht = (e) => R(`/presentation/illustrated/icons/${xe[e].file}`), pt = { ...Object.fromEntries([...se].reverse().map((e) => [e.concept, e.id])), ...Object.fromEntries(ie.map((e) => [e.concept, e.id])) };
new Set(ie.map((e) => e.concept));
ae.map((e) => ({ concept: e.key, label: e.label, illustration: pt[e.key] }));
const gt = ["role", "aria-hidden", "aria-label"], bt = ["src", "alt", "width", "height"], mt = /* @__PURE__ */ S({
  __name: "IllustrationIcon",
  props: {
    name: {},
    size: { default: 160 },
    decorative: { type: Boolean, default: !0 }
  },
  setup(e) {
    const s = e, r = ve(le, void 0), d = $(() => {
      const i = xe[s.name];
      if (!i) throw Error(`Unknown illustration: ${s.name}`);
      return i;
    });
    return (i, c) => P(r) === "flat" ? (t(), l("span", {
      key: 0,
      class: "proposal-flat-icon",
      style: x({ width: e.size + "px", height: e.size + "px" }),
      role: e.decorative ? void 0 : "img",
      "aria-hidden": e.decorative ? !0 : void 0,
      "aria-label": e.decorative ? void 0 : d.value.label
    }, [
      M(ct, {
        concept: d.value.concept,
        variant: "inline",
        size: Math.round(e.size * 0.5)
      }, null, 8, ["concept", "size"])
    ], 12, gt)) : (t(), l("img", {
      key: 1,
      class: "proposal-illustration-icon",
      src: P(ht)(d.value.id),
      alt: e.decorative ? "" : d.value.label,
      width: e.size,
      height: e.size,
      style: { "object-fit": "contain", display: "block" },
      decoding: "async"
    }, null, 8, bt));
  }
}), I = /* @__PURE__ */ E(mt, [["__scopeId", "data-v-ccf9a5d2"]]), yt = { class: "coverage" }, ft = { class: "breakdown" }, vt = ["aria-label"], wt = ["title"], kt = { key: 0 }, xt = { class: "legend" }, $t = { class: "analysis" }, At = { key: 0 }, Lt = ["aria-label"], Ht = ["points"], Mt = /* @__PURE__ */ S({
  __name: "CoverageAnalysis",
  props: {
    coverage: {},
    items: {}
  },
  setup(e) {
    const s = e, r = ["#075470", "#095fbd", "#a54e08", "#69559a"], d = $(() => {
      const i = s.coverage.trend ?? [], c = i.map((u) => u.value), h = Math.min(...c), o = Math.max(...c);
      return i.map((u, p) => [5 + 190 * p / (i.length - 1), o === h ? 25 : 45 - 40 * (u.value - h) / (o - h)].join(",")).join(" ");
    });
    return (i, c) => {
      var h;
      return t(), l("div", yt, [
        a("div", ft, [
          (t(!0), l(m, null, v(e.coverage.rows, (o) => (t(), l("div", {
            key: o.label,
            class: "measure"
          }, [
            a("h2", null, n(o.label), 1),
            a("div", {
              class: "bar",
              "aria-label": o.label
            }, [
              (t(!0), l(m, null, v(o.values, (u, p) => (t(), l("span", {
                key: p,
                style: x({ flexBasis: u + "%", background: r[p] }),
                title: e.coverage.categories[p] + " " + u + "%"
              }, [
                u >= 5 ? (t(), l("b", {
                  key: 0,
                  class: Z({ narrow: u < 8 })
                }, n(u) + "%", 3)) : y("", !0)
              ], 12, wt))), 128))
            ], 8, vt),
            o.values.some((u) => u > 0 && u < 5) ? (t(), l("small", kt, n(o.values.map((u, p) => u > 0 && u < 5 ? e.coverage.categories[p] + " " + u + "%" : "").filter(Boolean).join(" · ")), 1)) : y("", !0)
          ]))), 128)),
          a("div", xt, [
            (t(!0), l(m, null, v(e.coverage.categories, (o, u) => (t(), l("span", { key: o }, [
              a("i", {
                style: x({ background: r[u] })
              }, null, 4),
              A(n(o), 1)
            ]))), 128))
          ])
        ]),
        c[0] || (c[0] = a("svg", {
          class: "junction",
          viewBox: "0 0 65 180",
          preserveAspectRatio: "none",
          "aria-hidden": "true"
        }, [
          a("path", {
            d: "M0 12 C32 12 29 80 54 90 C28 100 33 168 0 168 L0 155 C20 151 22 105 38 90 C20 72 21 29 0 25Z",
            fill: "#77d5df"
          }),
          a("path", {
            d: "M35 80H47V70L64 90L47 110V100H35Z",
            fill: "#008eae"
          })
        ], -1)),
        a("section", $t, [
          a("header", null, [
            M(I, {
              name: "analytics-review",
              size: 40
            }),
            a("h2", null, n(e.coverage.analysisTitle), 1)
          ]),
          (h = e.coverage.trend) != null && h.length ? (t(), l("figure", At, [
            (t(), l("svg", {
              viewBox: "0 0 200 50",
              preserveAspectRatio: "none",
              role: "img",
              "aria-label": e.coverage.trend.map((o) => o.label + " " + o.value).join(", ")
            }, [
              a("polyline", {
                points: d.value,
                fill: "none",
                stroke: "#75eff7",
                "stroke-width": "2"
              }, null, 8, Ht)
            ], 8, Lt)),
            a("figcaption", null, n(e.coverage.trend[0].label) + " — " + n(e.coverage.trend[e.coverage.trend.length - 1].label), 1)
          ])) : y("", !0),
          (t(!0), l(m, null, v(e.items, (o) => (t(), l("article", {
            key: o.title
          }, [
            a("h3", null, n(o.title), 1),
            a("p", null, n(o.body), 1)
          ]))), 128))
        ])
      ]);
    };
  }
}), Vt = /* @__PURE__ */ E(Mt, [["__scopeId", "data-v-00e0e8a3"]]), Zt = {
  key: 0,
  class: "presentation-badge"
}, It = /* @__PURE__ */ S({
  __name: "PresentationBadge",
  props: {
    text: {}
  },
  setup(e) {
    return (s, r) => e.text ? (t(), l("small", Zt, n(e.text), 1)) : y("", !0);
  }
}), F = /* @__PURE__ */ E(It, [["__scopeId", "data-v-c411c885"]]), Bt = {
  key: 0,
  class: "tier-diagram"
}, zt = { "data-fit": "" }, Ct = {
  key: 1,
  class: "relation hierarchy"
}, St = {
  viewBox: "0 0 944 360",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, Et = ["d", "marker-end"], qt = ["src", "alt"], Dt = { "data-fit": "" }, Pt = {
  key: 3,
  class: "relation cycle"
}, Ft = {
  key: 0,
  class: "cycle-core"
}, jt = {
  viewBox: "0 0 944 360",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, Ot = ["transform"], Tt = {
  key: 0,
  class: "cycle-icon"
}, Rt = { "data-fit": "" }, Nt = /* @__PURE__ */ S({
  __name: "RelationshipDiagram",
  props: {
    data: {}
  },
  setup(e) {
    const s = e, r = "relation-" + we().replace(/[^a-z0-9_-]/gi, ""), d = $(() => s.data.layers ?? []), i = $(() => {
      const u = d.value, p = s.data.connections ?? [];
      return u.length > 1 && u.every((g) => g.nodes.length === 1) && p.length === u.length - 1 && u.slice(1).every((g, f) => p.some((w) => w.from === u[f].nodes[0].id && w.to === g.nodes[0].id && !w.label));
    }), c = $(() => d.value.flatMap((u, p) => u.nodes.map((g, f) => ({
      ...g,
      x: 170 + (f + 0.5) * 754 / u.nodes.length,
      y: (p + 0.5) * 360 / d.value.length
    })))), h = $(() => (s.data.connections ?? []).map((u) => ({
      from: c.value.find((p) => p.id === u.from),
      to: c.value.find((p) => p.id === u.to),
      label: u.label
    })));
    function o(u) {
      const p = 2 * Math.PI * u / s.data.items.length - Math.PI / 2;
      return { x: 472 + 320 * Math.cos(p), y: 180 + 120 * Math.sin(p) };
    }
    return (u, p) => e.data.kind === "hierarchy" && i.value ? (t(), l("div", Bt, [
      (t(!0), l(m, null, v(d.value, (g, f) => (t(), l("div", {
        key: g.nodes[0].id,
        class: "tier",
        style: x({ width: 50 + f * 12 + "%" })
      }, [
        g.nodes[0].icon ? (t(), H(I, {
          key: 0,
          name: g.nodes[0].icon,
          size: 46
        }, null, 8, ["name"])) : y("", !0),
        a("div", null, [
          a("small", null, n(g.label), 1),
          a("strong", zt, n(g.nodes[0].label), 1)
        ])
      ], 4))), 128))
    ])) : e.data.kind === "hierarchy" ? (t(), l("div", Ct, [
      (t(), l("svg", St, [
        a("defs", null, [
          a("marker", {
            id: r,
            markerWidth: "6",
            markerHeight: "6",
            refX: "5",
            refY: "3",
            orient: "auto"
          }, [...p[0] || (p[0] = [
            a("path", {
              d: "M0 0L6 3L0 6",
              fill: "#2376a3"
            }, null, -1)
          ])])
        ]),
        (t(!0), l(m, null, v(h.value, (g) => (t(), l("g", {
          key: g.from.id + ":" + g.to.id
        }, [
          a("path", {
            d: `M${g.from.x} ${g.from.y + 18} V${(g.from.y + g.to.y) / 2} H${g.to.x} V${g.to.y - 21}`,
            "marker-end": `url(#${r})`,
            fill: "none",
            stroke: "#2376a3",
            "stroke-width": "2"
          }, null, 8, Et),
          a("title", null, n(g.label), 1)
        ]))), 128))
      ])),
      (t(!0), l(m, null, v(d.value, (g, f) => (t(), l("b", {
        key: f,
        class: "level",
        style: x({ top: (f + 0.5) * 100 / d.value.length + "%" })
      }, n(g.label), 5))), 128)),
      (t(!0), l(m, null, v(c.value, (g) => (t(), l("strong", {
        key: g.id,
        class: "node",
        style: x({ left: g.x / 944 * 100 + "%", top: g.y / 360 * 100 + "%" }),
        "data-fit": ""
      }, n(g.label), 5))), 128))
    ])) : e.data.kind === "role-screens" ? (t(), l("div", {
      key: 2,
      class: "role-screens",
      style: x({ gridTemplateColumns: `repeat(${e.data.items.length},minmax(0,1fr))` })
    }, [
      (t(!0), l(m, null, v(e.data.items, (g) => (t(), l("article", {
        key: g.title
      }, [
        a("h2", null, [
          A(n(g.title), 1),
          M(F, {
            text: g.badge
          }, null, 8, ["text"])
        ]),
        g.screen ? (t(), l("img", {
          key: 0,
          src: P(R)(g.screen.src),
          alt: g.screen.alt
        }, null, 8, qt)) : y("", !0),
        a("p", Dt, n(g.body), 1)
      ]))), 128))
    ], 4)) : (t(), l("div", Pt, [
      e.data.cycleLabel ? (t(), l("div", Ft, [
        a("strong", null, n(e.data.cycleLabel), 1)
      ])) : y("", !0),
      (t(), l("svg", jt, [
        p[1] || (p[1] = a("ellipse", {
          cx: "472",
          cy: "180",
          rx: "320",
          ry: "120",
          fill: "none",
          stroke: "#b8e5eb",
          "stroke-width": "14"
        }, null, -1)),
        p[2] || (p[2] = a("ellipse", {
          cx: "472",
          cy: "180",
          rx: "320",
          ry: "120",
          fill: "none",
          stroke: "#08798b",
          "stroke-width": "3"
        }, null, -1)),
        (t(!0), l(m, null, v(e.data.items, (g, f) => (t(), l("path", {
          key: f,
          d: "M-8 -7 L6 0 L-8 7",
          fill: "none",
          stroke: "#006979",
          "stroke-width": "4",
          transform: `translate(${o(f + 0.5).x} ${o(f + 0.5).y}) rotate(${Math.atan2(o(f + 0.51).y - o(f + 0.49).y, o(f + 0.51).x - o(f + 0.49).x) * 180 / Math.PI})`
        }, null, 8, Ot))), 128))
      ])),
      (t(!0), l(m, null, v(e.data.items, (g, f) => (t(), l("article", {
        key: f,
        style: x({ left: o(f).x / 944 * 100 + "%", top: o(f).y / 360 * 100 + "%" })
      }, [
        g.icon ? (t(), l("div", Tt, [
          M(I, {
            name: g.icon,
            size: 65
          }, null, 8, ["name"])
        ])) : y("", !0),
        a("b", null, n(String(f + 1).padStart(2, "0")), 1),
        a("div", null, [
          a("h2", null, [
            A(n(g.title), 1),
            M(F, {
              text: g.badge
            }, null, 8, ["text"])
          ]),
          a("p", Rt, n(g.body), 1)
        ])
      ], 4))), 128))
    ]));
  }
}), Jt = /* @__PURE__ */ E(Nt, [["__scopeId", "data-v-c2d7ce87"]]), Kt = { key: 0 }, Ut = { key: 1 }, Gt = /* @__PURE__ */ S({
  __name: "EmphasisText",
  props: {
    text: {},
    highlight: {},
    tone: { default: "marker" }
  },
  setup(e) {
    const s = e, r = $(() => {
      var d;
      return s.highlight ? ((d = s.text) == null ? void 0 : d.indexOf(s.highlight)) ?? -1 : -1;
    });
    return (d, i) => {
      var c, h, o;
      return r.value < 0 ? (t(), l("span", Kt, n(e.text), 1)) : (t(), l("span", Ut, [
        A(n((c = e.text) == null ? void 0 : c.slice(0, r.value)), 1),
        a("mark", {
          class: Z(e.tone)
        }, n(e.highlight), 3),
        A(n((o = e.text) == null ? void 0 : o.slice(r.value + (((h = e.highlight) == null ? void 0 : h.length) || 0))), 1)
      ]));
    };
  }
}), K = /* @__PURE__ */ E(Gt, [["__scopeId", "data-v-274df330"]]), Wt = {
  key: 0,
  class: "trace-head"
}, Xt = { class: "trace-identity" }, Yt = { class: "trace-number" }, _t = { "data-fit": "" }, Qt = {
  key: 0,
  class: "trace-arrow",
  "aria-hidden": "true"
}, ea = { class: "trace-design" }, ta = { key: 1 }, aa = { "data-fit": "" }, la = {
  key: 1,
  class: "trace-arrow",
  "aria-hidden": "true"
}, ia = { class: "trace-verification" }, sa = { key: 1 }, na = { "data-fit": "" }, oa = { class: "trace-emphasis" }, ra = /* @__PURE__ */ S({
  __name: "TraceabilityDiagram",
  props: {
    rows: {},
    variant: { default: "flow" },
    headers: { default: () => ["요구사항", "설계 반영", "검증 방법"] },
    accent: {}
  },
  setup(e) {
    const s = e, r = (c) => {
      const h = c.detail || "", o = c.highlight ? h.indexOf(c.highlight) : -1;
      return o < 0 ? [h, "", ""] : [h.slice(0, o), c.highlight, h.slice(o + c.highlight.length)];
    }, d = $(() => s.rows.map((c) => ({ ...c, parts: r(c) }))), i = ["deliverable", "workflow-design", "quality"];
    return (c, h) => (t(), l("div", {
      class: Z(["trace-diagram", `trace-${e.variant}`]),
      style: x({ "--trace-row-count": d.value.length, ...e.accent ? { "--trace-accent": e.accent } : {} })
    }, [
      e.variant === "flow" ? (t(), l("div", Wt, [
        (t(!0), l(m, null, v(e.headers, (o, u) => (t(), l("div", { key: o }, [
          M(I, {
            name: i[u] || "quality",
            size: 44
          }, null, 8, ["name"]),
          a("strong", null, n(o), 1)
        ]))), 128))
      ])) : y("", !0),
      (t(!0), l(m, null, v(d.value, (o, u) => (t(), l("article", {
        key: u,
        class: "trace-row"
      }, [
        a("div", Xt, [
          M(I, {
            name: o.icon || ["deliverable", "data-migration", "people"][u % 3],
            size: e.variant === "flow" ? 70 : 60
          }, null, 8, ["name", "size"]),
          a("div", null, [
            a("span", Yt, n(String(u + 1).padStart(2, "0")), 1),
            a("h2", _t, n(o.title), 1)
          ])
        ]),
        e.variant === "flow" ? (t(), l("span", Qt, "→")) : y("", !0),
        a("div", ea, [
          e.variant === "flow" ? (t(), H(I, {
            key: 0,
            name: ["workflow-design", "system-blocks", "organization"][u % 3],
            size: 62
          }, null, 8, ["name"])) : y("", !0),
          e.variant === "cards" ? (t(), l("small", ta, n(e.headers[1]), 1)) : y("", !0),
          a("p", aa, n(o.body), 1)
        ]),
        e.variant === "flow" ? (t(), l("span", la, "→")) : y("", !0),
        a("div", ia, [
          e.variant === "flow" ? (t(), H(I, {
            key: 0,
            name: ["analytics-review", "verified", "quality"][u % 3],
            size: 62
          }, null, 8, ["name"])) : y("", !0),
          e.variant === "cards" ? (t(), l("small", sa, n(e.headers[2]), 1)) : y("", !0),
          a("p", na, [
            a("span", null, [
              A(n(o.parts[0]), 1),
              a("strong", oa, n(o.parts[1]), 1),
              A(n(o.parts[2]), 1)
            ])
          ])
        ])
      ]))), 128))
    ], 6));
  }
}), ca = /* @__PURE__ */ E(ra, [["__scopeId", "data-v-41f2c514"]]), da = { class: "row-head" }, ua = { class: "row-number" }, ha = { class: "row-identity" }, pa = {
  key: 0,
  "data-fit": ""
}, ga = { "data-fit": "" }, ba = { "data-fit": "" }, ma = { class: "row-output" }, ya = { "data-fit": "" }, fa = /* @__PURE__ */ S({
  __name: "ProcessDiagramRows",
  props: {
    items: {},
    highlightLast: { type: Boolean, default: !0 },
    outputLabel: { default: "주요 산출물" }
  },
  setup(e) {
    return (s, r) => (t(), l("div", {
      class: Z(["process-rows", { "is-dense": e.items.length > 4 }]),
      style: x({ "--row-count": e.items.length })
    }, [
      a("div", da, [
        r[0] || (r[0] = a("span", null, "단계", -1)),
        r[1] || (r[1] = a("span", null, "실행 내용", -1)),
        a("span", null, n(e.outputLabel), 1)
      ]),
      a("ol", null, [
        (t(!0), l(m, null, v(e.items, (d, i) => (t(), l("li", {
          key: i,
          class: Z({ "is-final": e.highlightLast && i === e.items.length - 1 })
        }, [
          a("span", ua, n(String(i + 1).padStart(2, "0")), 1),
          a("div", ha, [
            d.icon ? (t(), H(I, {
              key: 0,
              name: d.icon,
              size: e.items.length > 4 ? 42 : 56
            }, null, 8, ["name", "size"])) : y("", !0),
            a("div", null, [
              d.stageLabel ? (t(), l("small", pa, n(d.stageLabel), 1)) : y("", !0),
              a("h2", ga, [
                A(n(d.title), 1),
                M(F, {
                  text: d.badge
                }, null, 8, ["text"])
              ])
            ])
          ]),
          a("p", ba, n(d.body), 1),
          a("div", ma, [
            a("strong", ya, n(d.detail), 1)
          ])
        ], 2))), 128))
      ])
    ], 6));
  }
}), va = /* @__PURE__ */ E(fa, [["__scopeId", "data-v-f48d3ee9"]]), wa = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='46'%20cy='50'%20r='31'%20fill='%23E5F2F7'/%3e%3ccircle%20cx='46'%20cy='50'%20r='30'/%3e%3ccircle%20cx='46'%20cy='50'%20r='19'/%3e%3ccircle%20cx='46'%20cy='50'%20r='8'%20fill='%23fff'/%3e%3cpath%20d='m46%2050%2027-27'%20stroke='%23C36924'/%3e%3cpath%20d='m66%2022%202-10%206%206%2010%201-11%2010-8%201z'%20fill='%23EBA659'%20stroke='%23A8561A'/%3e%3c/g%3e%3c/svg%3e", ka = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M24%2013h39l12%2012v56H24z'%20fill='%23F2F8FA'/%3e%3cpath%20d='M63%2013v13h12'/%3e%3cpath%20d='M35%2034h19M35%2044h27'%20stroke='%236896A8'/%3e%3cpath%20d='M36%2068v-9m10%209V53m10%2015V49'%20stroke-width='5'/%3e%3ccircle%20cx='72'%20cy='68'%20r='13'%20fill='%23FFF0DC'%20stroke='%23B86725'/%3e%3cpath%20d='m65%2068%205%205%209-11'%20stroke='%23AB571B'/%3e%3c/g%3e%3c/svg%3e", xa = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M21%2064V46h54v18M48%2032v32'/%3e%3crect%20x='34'%20y='12'%20width='28'%20height='21'%20rx='4'%20fill='%23DDEEF4'/%3e%3crect%20x='10'%20y='63'%20width='22'%20height='18'%20rx='3'%20fill='%23EAF4F7'/%3e%3crect%20x='37'%20y='63'%20width='22'%20height='18'%20rx='3'%20fill='%23FFF0DC'%20stroke='%23AE6025'/%3e%3crect%20x='64'%20y='63'%20width='22'%20height='18'%20rx='3'%20fill='%23EAF4F7'/%3e%3c/g%3e%3c/svg%3e", $a = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='15'%20y='22'%20width='66'%20height='56'%20rx='6'%20fill='%23EFF7FA'/%3e%3crect%20x='37'%20y='15'%20width='22'%20height='10'%20rx='3'%20fill='%23D6E8EF'/%3e%3ccircle%20cx='36'%20cy='45'%20r='7'%20fill='%23BEDBE6'/%3e%3cpath%20d='M23%2066c1-8%206-12%2013-12s12%204%2013%2012z'%20fill='%23D6E8EF'/%3e%3cpath%20d='M56%2042h13m-13%208h9'%20stroke='%237397A6'/%3e%3cpath%20d='m56%2063%205%205%2011-13'%20stroke='%23BB661F'%20stroke-width='4'/%3e%3c/g%3e%3c/svg%3e", Aa = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z'/%3e%3c/svg%3e", La = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z'/%3e%3c/svg%3e", Ha = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z'/%3e%3c/svg%3e", Ma = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M112,120a16,16,0,1,1-16-16A16,16,0,0,1,112,120ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM135.75,166a39.76,39.76,0,0,0-17.19-23.34,32,32,0,1,0-45.12,0A39.84,39.84,0,0,0,56.25,166a8,8,0,0,0,15.5,4c2.64-10.25,13.06-18,24.25-18s21.62,7.73,24.25,18a8,8,0,1,0,15.5-4ZM200,144a8,8,0,0,0-8-8H152a8,8,0,0,0,0,16h40A8,8,0,0,0,200,144Zm0-32a8,8,0,0,0-8-8H152a8,8,0,0,0,0,16h40A8,8,0,0,0,200,112Z'/%3e%3c/svg%3e", Va = {
  key: 1,
  class: "process-ribbon"
}, Za = { class: "medal" }, Ia = { key: 0 }, Ba = { key: 1 }, za = { class: "step-number" }, Ca = {
  key: 0,
  class: "stage-label",
  "data-fit": ""
}, Sa = { class: "icon-slot" }, Ea = ["src"], qa = { "data-fit": "" }, Da = {
  class: "step-body",
  "data-fit": ""
}, Pa = {
  key: 0,
  class: "step-output"
}, Fa = { "data-fit": "" }, ja = {
  key: 0,
  class: "reverse-route"
}, Oa = /* @__PURE__ */ S({
  __name: "ProcessDiagramCards",
  props: {
    items: {},
    variant: { default: "cards" },
    highlightLast: { type: Boolean, default: !0 },
    outputLabel: { default: "주요 산출물" },
    reverseLabel: {}
  },
  setup(e) {
    const s = { goal: wa, evaluation: ka, department: xa, individual: $a, solidGoal: Aa, solidEvaluation: La, solidDepartment: Ha, solidIndividual: Ma }, r = ve(le, void 0);
    return (d, i) => e.variant === "rows" ? (t(), H(va, {
      key: 0,
      items: e.items,
      "highlight-last": e.highlightLast,
      "output-label": e.outputLabel
    }, null, 8, ["items", "highlight-last", "output-label"])) : e.variant === "ribbon" ? (t(), l("ol", Va, [
      (t(!0), l(m, null, v(e.items, (c, h) => (t(), l("li", { key: h }, [
        i[0] || (i[0] = a("svg", {
          class: "ribbon-segment",
          viewBox: "0 0 200 60",
          preserveAspectRatio: "none",
          "aria-hidden": "true"
        }, [
          a("path", {
            d: "M-2 36 C38 2 65 2 100 31 S163 61 202 35",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "12"
          }),
          a("path", {
            d: "M-2 32 C38 -2 65 -2 100 27 S163 57 202 31",
            fill: "none",
            stroke: "#fff",
            "stroke-opacity": ".5",
            "stroke-width": "2"
          })
        ], -1)),
        a("div", Za, [
          c.icon ? (t(), H(I, {
            key: 0,
            name: c.icon,
            size: 72
          }, null, 8, ["name"])) : y("", !0),
          a("span", null, n(String(h + 1).padStart(2, "0")), 1)
        ]),
        a("h2", null, [
          A(n(c.title), 1),
          M(F, {
            text: c.badge
          }, null, 8, ["text"])
        ]),
        c.body ? (t(), l("p", Ia, n(c.body), 1)) : y("", !0),
        c.detail ? (t(), l("small", Ba, n(c.detail), 1)) : y("", !0)
      ]))), 128))
    ])) : (t(), l("div", {
      key: 2,
      class: Z(["process-flow", { "has-reverse": e.reverseLabel }])
    }, [
      a("div", {
        class: "process-cards",
        style: x({ gridTemplateColumns: `repeat(${e.items.length},minmax(0,1fr))` })
      }, [
        (t(!0), l(m, null, v(e.items, (c, h) => (t(), l("article", {
          key: h,
          class: Z(["process-card", { "is-final": e.highlightLast && h === e.items.length - 1 }])
        }, [
          a("header", null, [
            a("span", za, n(String(h + 1).padStart(2, "0")), 1),
            c.stageLabel ? (t(), l("span", Ca, n(c.stageLabel), 1)) : y("", !0)
          ]),
          a("div", Sa, [
            c.pictogram && P(r) === "flat" ? (t(), l("img", {
              key: 0,
              class: "card-pictogram",
              src: s[c.pictogram],
              width: "90",
              height: "90",
              alt: ""
            }, null, 8, Ea)) : c.icon ? (t(), H(I, {
              key: 1,
              name: c.icon,
              size: 90
            }, null, 8, ["name"])) : y("", !0)
          ]),
          a("h2", qa, [
            A(n(c.title), 1),
            M(F, {
              text: c.badge
            }, null, 8, ["text"])
          ]),
          a("p", Da, n(c.body), 1),
          c.detail ? (t(), l("div", Pa, [
            a("small", null, n(e.outputLabel), 1),
            a("strong", Fa, n(c.detail), 1)
          ])) : y("", !0),
          h < e.items.length - 1 ? (t(), l("span", {
            key: 1,
            class: Z(["step-arrow", { "to-final": e.highlightLast && h === e.items.length - 2 }]),
            "aria-hidden": "true"
          }, "→", 2)) : y("", !0)
        ], 2))), 128))
      ], 4),
      e.reverseLabel ? (t(), l("div", ja, [
        a("span", null, n(e.reverseLabel), 1)
      ])) : y("", !0)
    ], 2));
  }
}), Ta = /* @__PURE__ */ E(Oa, [["__scopeId", "data-v-1440bbce"]]), Ra = {
  key: 0,
  class: "work-sequence"
}, Na = { class: "work-heading" }, Ja = { class: "work-stage" }, Ka = ["aria-label"], Ua = { class: "work-art" }, Ga = ["src"], Wa = { class: "work-copy" }, Xa = { key: 0 }, Ya = { key: 1 }, _a = { key: 0 }, Qa = {
  key: 0,
  class: "category",
  "data-fit": ""
}, el = { "data-fit": "" }, tl = {
  key: 1,
  class: "key-message",
  "data-fit": ""
}, al = {
  class: "source-body",
  "data-fit": ""
}, ll = {
  key: 2,
  class: "source-phrases"
}, il = {
  key: 3,
  class: "criteria"
}, sl = { "data-fit": "" }, nl = /* @__PURE__ */ S({
  __name: "EvidenceSourceCards",
  props: {
    items: {},
    criteriaLabel: { default: "핵심 포인트" },
    illustratedFlow: { type: Boolean },
    compact: { type: Boolean }
  },
  setup(e) {
    const s = ["#0064c8", "#007b83", "#5946b5"];
    return (r, d) => e.illustratedFlow && !e.compact && e.items.length <= 4 ? (t(), l("div", Ra, [
      (t(!0), l(m, null, v(e.items, (i, c) => {
        var h;
        return t(), l("article", {
          key: c,
          style: x({ "--work-ink": i.accent })
        }, [
          a("div", Na, [
            a("p", Ja, [
              a("span", null, n(String(c + 1).padStart(2, "0")), 1),
              A(n(i.title), 1),
              M(F, {
                text: i.badge
              }, null, 8, ["text"])
            ]),
            i.outcome || i.question ? (t(), l("h2", {
              key: 0,
              "aria-label": (i.footerLabel || e.criteriaLabel) + " " + (i.outcome || i.question)
            }, n(i.outcome || i.question), 9, Ka)) : y("", !0)
          ]),
          a("div", Ua, [
            i.illustration ? (t(), l("img", {
              key: 0,
              src: P(R)(i.illustration),
              alt: ""
            }, null, 8, Ga)) : i.icon ? (t(), H(I, {
              key: 1,
              name: i.icon,
              size: 116
            }, null, 8, ["name"])) : y("", !0)
          ]),
          a("div", Wa, [
            i.category || i.detail ? (t(), l("strong", Xa, n([i.category, i.detail].filter(Boolean).join(" · ")), 1)) : y("", !0),
            a("p", null, n(i.body), 1),
            (h = i.phrases) != null && h.length ? (t(), l("ul", Ya, [
              (t(!0), l(m, null, v(i.phrases, (o, u) => (t(), l("li", { key: u }, [
                M(K, {
                  text: o,
                  highlight: i.highlight,
                  tone: "bold"
                }, null, 8, ["text", "highlight"])
              ]))), 128))
            ])) : y("", !0)
          ])
        ], 4);
      }), 128))
    ])) : (t(), l("div", {
      key: 1,
      class: Z(["source-cards", { dense: e.items.length > 3, exhibit: !e.compact && e.items.length === 4 && e.items.every((i) => {
        var c;
        return i.category && i.detail && !((c = i.phrases) != null && c.length) && !i.outcome && !i.question;
      }), illustrated: e.items.length === 4 && e.items.every((i) => {
        var c;
        return i.icon && ((c = i.phrases) == null ? void 0 : c.length) && !i.detail && !i.category;
      }) }]),
      style: x({ gridTemplateColumns: `repeat(${e.items.length},minmax(0,1fr))` })
    }, [
      (t(!0), l(m, null, v(e.items, (i, c) => {
        var h;
        return t(), l("article", {
          key: c,
          class: "source-card",
          style: x({ "--source-accent": i.accent || s[c % s.length] })
        }, [
          i.category || i.icon ? (t(), l("header", _a, [
            i.category ? (t(), l("span", Qa, n(i.category), 1)) : y("", !0),
            i.icon ? (t(), H(I, {
              key: 1,
              name: i.icon,
              size: 64
            }, null, 8, ["name"])) : y("", !0)
          ])) : y("", !0),
          a("h2", el, [
            A(n(i.title), 1),
            M(F, {
              text: i.badge
            }, null, 8, ["text"])
          ]),
          i.detail ? (t(), l("strong", tl, n(i.detail), 1)) : y("", !0),
          a("p", al, [
            M(K, {
              text: i.body,
              highlight: i.highlight,
              tone: "bold"
            }, null, 8, ["text", "highlight"])
          ]),
          (h = i.phrases) != null && h.length ? (t(), l("ul", ll, [
            (t(!0), l(m, null, v(i.phrases, (o, u) => (t(), l("li", { key: u }, [
              M(K, {
                text: o,
                highlight: i.highlight,
                tone: "bold"
              }, null, 8, ["text", "highlight"])
            ]))), 128))
          ])) : y("", !0),
          i.outcome || i.question ? (t(), l("div", il, [
            a("small", null, n(i.footerLabel || e.criteriaLabel), 1),
            a("p", sl, n(i.outcome || i.question), 1)
          ])) : y("", !0)
        ], 4);
      }), 128))
    ], 6));
  }
}), ol = /* @__PURE__ */ E(nl, [["__scopeId", "data-v-8bc842fb"]]), rl = { "data-fit": "" }, cl = ["aria-label"], dl = ["stroke-dasharray"], ul = { class: "metric-hero-copy" }, hl = {
  class: "metric-number",
  "data-fit": ""
}, pl = { "data-fit": "" }, gl = { "data-fit": "" }, bl = { class: "metric-support" }, ml = { class: "metric-copy" }, yl = { "data-fit": "" }, fl = {
  class: "metric-number",
  "data-fit": ""
}, vl = { "data-fit": "" }, wl = /* @__PURE__ */ S({
  __name: "KeyMetricsDashboard",
  props: {
    items: {},
    primaryIndex: { default: 2 },
    accent: {},
    variant: {}
  },
  setup(e) {
    const s = e, r = $(() => s.items[s.primaryIndex] ?? s.items[2]), d = $(() => s.items.filter((h) => h !== r.value)), i = $(() => {
      var u, p;
      const h = (p = (u = r.value) == null ? void 0 : u.value) == null ? void 0 : p.trim().match(/^(\d+(?:\.\d+)?)\s*%$/);
      if (!h) return null;
      const o = Number(h[1]);
      return o <= 100 ? o : null;
    }), c = (h = "") => {
      const o = h.match(/^([\d,.]+)\s*(.*)$/);
      return o ? { number: o[1], unit: o[2] } : { number: h, unit: "" };
    };
    return (h, o) => e.variant === "equal" ? (t(), l("div", {
      key: 0,
      class: "equal-metrics",
      style: x({ gridTemplateColumns: `repeat(${e.items.length},minmax(0,1fr))` })
    }, [
      (t(!0), l(m, null, v(e.items, (u) => (t(), l("article", {
        key: u.title
      }, [
        u.icon ? (t(), H(I, {
          key: 0,
          name: u.icon,
          size: 68
        }, null, 8, ["name"])) : y("", !0),
        a("h2", null, n(u.title), 1),
        a("strong", rl, n(u.value), 1),
        a("p", null, n(u.body), 1)
      ]))), 128))
    ], 4)) : (t(), l("div", {
      key: 1,
      class: "metrics-dashboard",
      style: x({ "--metric-accent": e.accent || "var(--ds-blue600)" })
    }, [
      a("article", {
        class: Z(["metric-hero", { "has-ring": i.value !== null }])
      }, [
        i.value !== null ? (t(), l("svg", {
          key: 0,
          class: "metric-ring",
          viewBox: "0 0 360 360",
          role: "img",
          "aria-label": `${r.value.title} ${r.value.value}`
        }, [
          o[0] || (o[0] = a("circle", {
            cx: "180",
            cy: "180",
            r: "151",
            fill: "none",
            stroke: "#34536d",
            "stroke-width": "28"
          }, null, -1)),
          a("circle", {
            class: "metric-arc",
            cx: "180",
            cy: "180",
            r: "151",
            fill: "none",
            "stroke-width": "28",
            pathLength: "100",
            "stroke-dasharray": `${i.value} ${100 - i.value}`,
            transform: "rotate(-90 180 180)"
          }, null, 8, dl)
        ], 8, cl)) : y("", !0),
        a("div", ul, [
          a("div", hl, [
            A(n(c(r.value.value).number), 1),
            a("span", null, n(c(r.value.value).unit), 1)
          ]),
          a("h2", pl, n(r.value.title), 1),
          a("p", gl, n(r.value.body), 1)
        ])
      ], 2),
      a("div", bl, [
        (t(!0), l(m, null, v(d.value, (u, p) => (t(), l("article", {
          key: p,
          class: "metric-card"
        }, [
          M(I, {
            name: u.icon || (p === 0 ? "deliverable" : "verified"),
            size: 108
          }, null, 8, ["name"]),
          a("div", ml, [
            a("h2", yl, n(u.title), 1),
            a("div", fl, [
              A(n(c(u.value).number), 1),
              a("span", null, n(c(u.value).unit), 1)
            ]),
            a("p", vl, n(u.body), 1)
          ])
        ]))), 128))
      ])
    ], 4));
  }
}), kl = /* @__PURE__ */ E(wl, [["__scopeId", "data-v-0650d13f"]]), xl = {
  class: "gantt-head",
  role: "row"
}, $l = { class: "gantt-months" }, Al = {
  class: "gantt-stage",
  role: "rowheader"
}, Ll = { "data-fit": "" }, Hl = ["aria-label"], Ml = {
  class: "gantt-grid",
  "aria-hidden": "true"
}, Vl = { "data-fit": "" }, Zl = /* @__PURE__ */ S({
  __name: "MilestoneGantt",
  props: {
    months: {},
    tracks: {}
  },
  setup(e) {
    const s = { 분석: "analytics-review", 설계: "workflow-design", 구현: "system-blocks", 검증: "quality" };
    return (r, d) => (t(), l("div", {
      class: "milestone-gantt",
      role: "table",
      "aria-label": "단계별 수행 일정",
      style: x({ "--months": e.months.length, "--tracks": e.tracks.length })
    }, [
      a("div", xl, [
        d[0] || (d[0] = a("span", {
          role: "columnheader",
          class: "work-heading"
        }, "주요 작업", -1)),
        a("div", $l, [
          (t(!0), l(m, null, v(e.months, (i) => (t(), l("strong", {
            key: i,
            role: "columnheader"
          }, n(i), 1))), 128))
        ])
      ]),
      (t(!0), l(m, null, v(e.tracks, (i, c) => (t(), l("div", {
        key: c,
        class: "gantt-row",
        role: "row"
      }, [
        a("div", Al, [
          M(I, {
            name: i.icon || s[i.label] || "schedule",
            size: 52
          }, null, 8, ["name"]),
          a("div", null, [
            a("small", null, n(String(c + 1).padStart(2, "0")), 1),
            a("h2", Ll, n(i.label), 1)
          ])
        ]),
        a("div", {
          class: "gantt-lane",
          role: "cell",
          "aria-label": `${e.months[i.start - 1]}부터 ${e.months[i.end - 1]}까지, ${i.milestone}`
        }, [
          a("div", Ml, [
            (t(!0), l(m, null, v(e.months, (h) => (t(), l("span", { key: h }))), 128))
          ]),
          a("div", {
            class: "gantt-duration",
            style: x({ left: `${(i.start - 1) / e.months.length * 100}%`, width: `${(i.end - i.start + 1) / e.months.length * 100}%` })
          }, [
            a("span", Vl, n(i.milestone), 1),
            d[1] || (d[1] = a("i", {
              class: "gantt-end",
              "aria-hidden": "true"
            }, null, -1))
          ], 4)
        ], 8, Hl)
      ]))), 128))
    ], 4));
  }
}), Il = /* @__PURE__ */ E(Zl, [["__scopeId", "data-v-32661123"]]), Bl = { class: "organization-leader" }, zl = { "data-fit": "" }, Cl = { "data-fit": "" }, Sl = {
  class: "organization-connectors",
  viewBox: "0 0 944 38",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, El = ["d"], ql = ["d"], Dl = ["cx"], Pl = { class: "organization-number" }, Fl = { "data-fit": "" }, jl = { "data-fit": "" }, Ol = /* @__PURE__ */ S({
  __name: "DeliveryOrganization",
  props: {
    items: {}
  },
  setup(e) {
    const s = e, r = (d) => {
      const i = s.items.length - 1;
      return (d + 0.5) * 968 / i - 12;
    };
    return (d, i) => (t(), l("div", {
      class: Z(["delivery-organization", { dense: e.items.length > 4 }]),
      "aria-label": "책임자와 수행팀의 보고 관계"
    }, [
      a("article", Bl, [
        M(I, {
          name: e.items[0].icon || "staffing",
          size: 94
        }, null, 8, ["name"]),
        a("div", null, [
          a("h2", zl, n(e.items[0].title), 1),
          a("p", Cl, n(e.items[0].body), 1)
        ])
      ]),
      (t(), l("svg", Sl, [
        a("path", {
          d: `M472 0 V18 M${r(0)} 18 H${r(e.items.length - 2)}`
        }, null, 8, El),
        (t(!0), l(m, null, v(e.items.slice(1), (c, h) => (t(), l("path", {
          key: h,
          d: `M${r(h)} 18 V38`
        }, null, 8, ql))), 128)),
        i[0] || (i[0] = a("circle", {
          cx: "472",
          cy: "2",
          r: "4"
        }, null, -1)),
        (t(!0), l(m, null, v(e.items.slice(1), (c, h) => (t(), l("circle", {
          key: h,
          cx: r(h),
          cy: "36",
          r: "4"
        }, null, 8, Dl))), 128))
      ])),
      a("div", {
        class: "organization-teams",
        style: x({ gridTemplateColumns: `repeat(${e.items.length - 1},minmax(0,1fr))` })
      }, [
        (t(!0), l(m, null, v(e.items.slice(1), (c, h) => (t(), l("article", {
          key: h,
          class: "organization-team"
        }, [
          a("span", Pl, n(String(h + 1).padStart(2, "0")), 1),
          M(I, {
            name: c.icon || "organization",
            size: 78
          }, null, 8, ["name"]),
          a("h2", Fl, [
            A(n(c.title), 1),
            M(F, {
              text: c.badge
            }, null, 8, ["text"])
          ]),
          a("ul", null, [
            (t(!0), l(m, null, v(c.body.split(`
`), (o, u) => (t(), l("li", { key: u }, [
              i[1] || (i[1] = a("span", {
                "aria-hidden": "true",
                class: "role-mark"
              }, "✓", -1)),
              a("span", jl, n(o), 1)
            ]))), 128))
          ])
        ]))), 128))
      ], 4)
    ], 2));
  }
}), Tl = /* @__PURE__ */ E(Ol, [["__scopeId", "data-v-3419cff0"]]), Rl = {
  class: "alternative-table",
  "aria-label": "동일 기준의 대안 비교"
}, Nl = {
  scope: "col",
  class: "criteria-heading"
}, Jl = { class: "heading-content" }, Kl = {
  key: 0,
  class: "option-visual",
  viewBox: "0 0 108 38",
  "aria-hidden": "true"
}, Ul = {
  key: 1,
  x: "31",
  y: "3",
  width: "46",
  height: "32",
  rx: "4"
}, Gl = { "data-fit": "" }, Wl = {
  key: 0,
  "data-fit": ""
}, Xl = {
  scope: "row",
  class: "criterion"
}, Yl = { "data-fit": "" }, _l = { "data-fit": "" }, Ql = { "data-fit": "" }, ei = /* @__PURE__ */ S({
  __name: "AlternativeComparisonTable",
  props: {
    items: {},
    headers: { default: () => ["비교 기준", "대안 A", "대안 B"] },
    subtitles: { default: () => [] },
    visuals: { default: () => [] }
  },
  setup(e) {
    return (s, r) => (t(), l("table", Rl, [
      r[1] || (r[1] = a("colgroup", null, [
        a("col", { class: "criteria-column" }),
        a("col"),
        a("col")
      ], -1)),
      a("thead", null, [
        a("tr", null, [
          a("th", Nl, n(e.headers[0]), 1),
          (t(), l(m, null, v(2, (d) => a("th", {
            key: d,
            scope: "col",
            class: Z(["option-heading", `option-${d}`])
          }, [
            a("div", Jl, [
              e.visuals[d - 1] && e.visuals[d - 1] !== "none" ? (t(), l("svg", Kl, [
                e.visuals[d - 1] === "sequence" ? (t(), l(m, { key: 0 }, [
                  r[0] || (r[0] = ze('<rect x="1" y="8" width="22" height="22" rx="3" data-v-b77bf2a0></rect><path d="M27 19h12m-5-5 5 5-5 5" data-v-b77bf2a0></path><rect x="43" y="8" width="22" height="22" rx="3" data-v-b77bf2a0></rect><path d="M69 19h12m-5-5 5 5-5 5" data-v-b77bf2a0></path><rect x="84" y="8" width="22" height="22" rx="3" data-v-b77bf2a0></rect>', 5))
                ], 64)) : (t(), l("rect", Ul))
              ])) : y("", !0),
              a("div", null, [
                a("strong", Gl, n(e.headers[d]), 1),
                e.subtitles[d - 1] ? (t(), l("span", Wl, n(e.subtitles[d - 1]), 1)) : y("", !0)
              ])
            ])
          ], 2)), 64))
        ])
      ]),
      a("tbody", null, [
        (t(!0), l(m, null, v(e.items, (d, i) => (t(), l("tr", { key: i }, [
          a("th", Xl, [
            a("div", null, [
              a("span", null, n(String(i + 1).padStart(2, "0")), 1),
              a("strong", Yl, n(d.title), 1)
            ])
          ]),
          a("td", {
            class: Z(["option-cell option-1", { "first-value": i === 0 }])
          }, [
            a("span", _l, n(d.body), 1)
          ], 2),
          a("td", {
            class: Z(["option-cell option-2", { "first-value": i === 0 }])
          }, [
            a("span", Ql, n(d.detail), 1)
          ], 2)
        ]))), 128))
      ])
    ]));
  }
}), ti = /* @__PURE__ */ E(ei, [["__scopeId", "data-v-b77bf2a0"]]), ai = {
  class: "risk-head",
  role: "row"
}, li = {
  viewBox: "0 0 32 32",
  "aria-hidden": "true"
}, ii = {
  class: "risk-name",
  role: "rowheader"
}, si = { class: "risk-number" }, ni = { "data-fit": "" }, oi = {
  class: "risk-impact",
  role: "cell"
}, ri = { "data-fit": "" }, ci = {
  class: "risk-response",
  role: "cell"
}, di = { "data-fit": "" }, ui = /* @__PURE__ */ S({
  __name: "RiskResponseMatrix",
  props: {
    items: {},
    headers: { default: () => ["위험 요인", "예상 영향", "대응 방향"] }
  },
  setup(e) {
    return (s, r) => (t(), l("div", {
      class: "risk-matrix",
      role: "table",
      "aria-label": "위험별 영향과 대응 방향",
      style: x({ "--risk-count": e.items.length })
    }, [
      a("div", ai, [
        (t(!0), l(m, null, v(e.headers, (d, i) => (t(), l("div", {
          key: i,
          role: "columnheader"
        }, [
          (t(), l("svg", li, [
            i === 0 ? (t(), l(m, { key: 0 }, [
              r[0] || (r[0] = a("path", { d: "M16 4 30 28H2Z" }, null, -1)),
              r[1] || (r[1] = a("path", { d: "M16 12v7m0 4v1" }, null, -1))
            ], 64)) : i === 1 ? (t(), l(m, { key: 1 }, [
              r[2] || (r[2] = a("ellipse", {
                cx: "16",
                cy: "23",
                rx: "13",
                ry: "5"
              }, null, -1)),
              r[3] || (r[3] = a("path", { d: "M8 15c-6 2-5 5 0 7m16-7c6 2 5 5 0 7M16 3c-6 7-6 12 0 12s6-5 0-12Z" }, null, -1))
            ], 64)) : (t(), l(m, { key: 2 }, [
              r[4] || (r[4] = a("path", { d: "m16 3 12 5v9c0 6-6 10-12 13C10 27 4 23 4 17V8Z" }, null, -1)),
              r[5] || (r[5] = a("path", { d: "m10 16 4 4 8-9" }, null, -1))
            ], 64))
          ])),
          a("strong", null, n(d), 1)
        ]))), 128))
      ]),
      (t(!0), l(m, null, v(e.items, (d, i) => (t(), l("div", {
        key: i,
        class: "risk-row",
        role: "row"
      }, [
        a("div", ii, [
          a("span", si, n(String(i + 1).padStart(2, "0")), 1),
          a("strong", ni, [
            A(n(d.title), 1),
            M(F, {
              text: d.badge
            }, null, 8, ["text"])
          ])
        ]),
        a("div", oi, [
          a("span", ri, n(d.body), 1),
          r[6] || (r[6] = a("span", {
            class: "risk-arrow",
            "aria-hidden": "true"
          }, "→", -1))
        ]),
        a("div", ci, [
          r[7] || (r[7] = a("span", {
            class: "response-check",
            "aria-hidden": "true"
          }, "✓", -1)),
          a("strong", di, n(d.detail), 1)
        ])
      ]))), 128))
    ], 4));
  }
}), hi = /* @__PURE__ */ E(ui, [["__scopeId", "data-v-a02b9d05"]]), ne = [
  { pattern: "branch", name: "역할 분기", purpose: "공통 진입점에서 권한에 따라 다른 업무가 열릴 때 사용합니다.", fields: ["공통 진입점", "역할", "역할별 화면", "허용 업무"], examples: [
    ["한 번의 인증으로 역할별 업무를 엽니다", "업무포털 통합인증", [["직원", "나의 평가·설문", "배정된 평가와 설문에 참여하고 로그인 이력을 확인합니다."], ["관리자", "평가 운영", "평가자료를 올리고 공통코드와 접속 이력을 관리합니다."]], "IAM이 계정과 권한을 확인한 뒤 해당 메뉴를 엽니다."],
    ["하나의 예약에서 두 업무가 시작됩니다", "도서관 예약 접수", [["이용자", "예약 내역", "수령 예정 자료와 예약 취소 가능 여부를 확인합니다."], ["사서", "대출 준비", "예약 도서의 위치를 확인하고 수령 안내를 보냅니다."]], "동일한 예약번호로 신청과 대출 준비를 연결합니다."]
  ] },
  { pattern: "match", name: "현행·신규 대사표", purpose: "같은 기준으로 두 자료를 비교하고 차이의 처리 방법을 제시합니다.", fields: ["비교 기준", "현행 값 또는 자료", "신규 확인값", "불일치 처리"], examples: [
    ["전환 전후에 같은 평가 이력이 조회되는지 대조합니다", "같은 직원 · 같은 평가 기준일", [["건수", "원천 항목별 건수", "적재 건수와 누락·중복"], ["점수", "항목 점수와 최종 등급", "신규 산출 점수와 등급"], ["이력", "조직개편 전후의 평가", "신규 화면의 과거 소속·이력"]], "불일치 원인을 기록하고 보완한 뒤 JDC와 재검증합니다."],
    ["장서 이전 과정에서 빠진 책을 찾습니다", "같은 도서등록번호", [["소장", "기존 장서 목록", "신규 소장 목록"], ["위치", "기존 서가 위치", "새 서가 배치 기록"], ["상태", "대출·반납 기록", "이전 시점의 대출 상태"]], "차이가 난 등록번호를 추출해 실물과 대조합니다."]
  ] },
  { pattern: "milestone", name: "마일스톤 · 이행 증빙", purpose: "시간 순서가 있고 단계마다 다음으로 넘길 증빙이 다를 때 사용합니다.", fields: ["단계", "수행 업무", "확인 자료"], examples: [
    ["계약 의무를 착수부터 검수까지 추적합니다", "계획부터 결과 확인까지", [["착수", "기술표준·사용권 검토", "기술적용계획표"], ["구축", "라이선스 점검·연계 시험", "오픈소스 목록·시험 결과"], ["종료", "적용 결과 확인·등록", "기술적용결과표·등록 내역"]], "착수 시 합의한 기준과 실제 적용 결과를 대조합니다."],
    ["전시를 열기 전에 공간과 작품을 함께 확인합니다", "전시 준비 일정", [["기획", "작품과 공간 확정", "출품 목록"], ["설치", "배치와 조명 점검", "설치 점검표"], ["개관", "관람 동선 최종 확인", "개관 확인서"]], "각 단계의 확인 자료를 운영 담당자에게 넘깁니다."]
  ] },
  { pattern: "sum", name: "산식 · 결과 합산", purpose: "서로 다른 입력이 하나의 결과로 합산되는 관계를 보여줍니다.", fields: ["입력 항목", "산출 기준", "반영 방법", "확정 결과"], examples: [
    ["두 평가 결과로 조직점수를 확정합니다", "조직평가", [["계량", "지표 실적", "산식과 지표 가중치를 적용합니다."], ["비계량", "활동보고서", "보고서 평가 결과를 부서별로 등록합니다."]], "설정한 반영비율로 합산하고 보정점수와 사유를 기록합니다."],
    ["워크숍 선정 점수를 두 심사 결과로 산출합니다", "참여팀 선정", [["서면 심사", "기획안", "공고 기준에 따라 심사위원 점수를 모읍니다."], ["발표 심사", "실행 계획", "발표 심사 결과를 등록합니다."]], "공고에 명시된 배점으로 최종 점수를 합산합니다."]
  ] },
  { pattern: "binder", name: "자료 취합 · 증빙", purpose: "여러 제출자가 낸 자료가 한 산출물로 모이는 업무에 사용합니다.", fields: ["제출 자료", "담당 주체", "검토 항목", "최종 산출물"], examples: [
    ["부서가 올린 자료를 한 권으로 취합합니다", "제출 자료", [["부서 회의자료", "제출 대상 부서", "지정 양식과 제출 기간 확인"], ["유관기관 요구자료", "담당 부서", "최신 자료와 변경 이력 확인"]], "지정된 부서 순서로 정리한 통합 자료집"],
    ["작품 반입 자료를 전시 기록으로 묶습니다", "반입 자료", [["작품 목록", "기획 담당", "작품명과 관리번호 대조"], ["상태 기록", "보존 담당", "반입 사진과 상태 기록 확인"]], "작품 관리번호 순서로 묶은 반입 기록집"]
  ] },
  { pattern: "quarter", name: "분기 총괄 · 조치 추적", purpose: "같은 지표의 전망과 건별 후속 조치를 함께 설명합니다.", fields: ["보고 기준", "집계 항목", "예측에 쓰는 근거", "조치 담당자와 기록"], examples: [
    ["경영평가 실적과 지적사항을 연중 추적합니다", "분기 실적 총괄표", [["연도별 전망", "최근 4개년 실적", "당해 목표와 추정 실적을 비교해 미달 우려 지표를 담당 부서에 알립니다."], ["지적사항 대장", "감사 · 국회 · 평가위원", "출처별 지적을 등록하고 조치계획과 실적을 대조해 미조치 건을 점검합니다."]], "편람·실적보고서·근거자료를 연도별로 보관합니다."],
    ["분기별 관람 수요와 개선 요청을 함께 봅니다", "전시 운영 총괄표", [["수요 전망", "이전 전시 관람 기록", "예약 추이와 운영 계획을 대조해 추가 안내가 필요한 회차를 살핍니다."], ["관람객 의견", "현장 접수 · 설문", "건별 담당자를 지정하고 다음 운영 회차의 조치 결과를 확인합니다."]], "운영 기록과 개선 결과를 회차별로 보관합니다."]
  ] },
  { pattern: "capacity", name: "정원·현원 · 변동 이력", purpose: "같은 기준에서 배정 규모와 실제 배치 규모를 비교합니다.", fields: ["조회 기준", "두 비교 항목의 정의", "변경 유형과 이력"], examples: [
    ["직무 가치와 정현원도 같은 직무 기준으로 관리합니다", "직무별 정원과 현원", [["정원", "승인된 자리", "기준일에 직무별로 배정된 인원"], ["현원", "배치된 직원", "해당 직무에 실제 매칭된 직원 수"], ["변동 이력", "증원 · 감원 · 분리 · 병합", "직무가 바뀔 때 정원이 어디로 승계되었는지 기록합니다."]], "직무전문가가 대상과 기준을 정하고 AHP 쌍대비교로 직무 가치를 평가합니다."],
    ["같은 회차의 수용 규모와 실제 예약을 비교합니다", "회차별 전시 입장", [["정원", "허용된 입장 규모", "해당 회차에 배정한 좌석 수"], ["예약", "배정된 좌석", "예약이 확정된 좌석 수"], ["변경 이력", "추가 배정 · 취소", "회차별 배정과 취소 내역을 기록합니다."]], "회차와 기준 시점을 맞춰 잔여 좌석을 확인합니다."]
  ] },
  { pattern: "controls", name: "다층 보안 · 확인 증빙", purpose: "통제별 활동과 검토할 증빙을 연결합니다.", fields: ["보호 대상", "통제 구분", "통제 활동", "증빙"], examples: [
    ["세 겹의 통제로 JDC 정보를 보호합니다", "정보보호 점검", [["관리", "책임자 지정, 서약과 월 1회 교육", "교육 증빙 · 자료대장"], ["물리", "작업장 출입과 저장매체 반출입 통제", "출입 · 반출입 기록"], ["기술", "암호화·마스킹, 외부 취약점 점검", "점검 결과 · 접속기록"]], "각 통제의 수행 기록을 보안 담당자가 확인합니다."],
    ["전시 기록의 접근과 반출을 관리합니다", "소장 기록 보호", [["담당자", "자료별 열람·수정 권한 지정", "승인 기록"], ["수장고", "열쇠 인수인계와 출입 확인", "출입 대장"], ["파일", "복제·전달 범위 확인", "파일 제공 내역"]], "기록별 담당자가 반출 근거를 확인합니다."]
  ] },
  { pattern: "benchmark", name: "성능 목표 · 시험 근거", purpose: "시험할 목표값과 검증 방법을 구분합니다.", fields: ["목표값과 단위", "판정 조건", "시험 대상", "검증 절차"], examples: [
    ["검색 성능과 복구 결과를 시험으로 확인합니다", "검색 응답 시험 목표", [["응용", "응답 시험", "조건별 검색과 형식 오류 안내를 시험합니다."], ["연계", "ERP 대조", "합의한 목록으로 송수신 데이터를 대조합니다."], ["복구", "백업본 대사", "복구 데이터의 건수·값을 원본과 비교합니다."]], "시험 조건과 측정 결과를 함께 기록합니다."],
    ["예약 확인이 제시간에 도착하는지 시험합니다", "가상 서비스 시험 목표", [["발송", "수신 시간 측정", "발송 요청과 수신 시각의 차이를 확인합니다."], ["재시도", "실패 건 재전송", "실패 기록과 재시도 결과를 대조합니다."], ["중복", "중복 발송 확인", "같은 예약번호의 발송 횟수를 점검합니다."]], "가상 예시의 목표치는 실제 사업의 요구사항으로 교체합니다."]
  ] },
  { pattern: "layers", name: "원천 보존 · 조회 구조", purpose: "보존할 원천과 서비스에서 읽는 데이터를 구분합니다.", fields: ["원천 식별 기준", "조회 경로", "설계 또는 검증 방법"], examples: [
    ["평가 시점의 소속을 보존하고 조회 경로를 분리합니다", "평가 이력 데이터 모델", [["조회·집계", "직원별 이력과 조직·연도별 실적", "조회 경로에 맞춰 키·인덱스·분할 기준을 정합니다."], ["원천 보관", "평가 당시의 직원과 소속", "연도·평가종류·직원으로 과거 기록을 식별합니다."]], "모의 적재 후 조회와 집계가 지연되는 구간을 점검합니다."],
    ["작품 원장과 전시 검색 정보를 연결합니다", "소장 기록 구조", [["검색", "전시·작가별 작품 찾기", "출품 목록에서 관리번호로 작품을 찾습니다."], ["원장", "반입 당시의 작품 기록", "작품명·관리번호·반입 기록을 함께 보존합니다."]], "검색 결과에서 원장과 같은 작품을 가리키는지 확인합니다."]
  ] },
  { pattern: "custody", name: "처리 이력 · 종결 확인서", purpose: "처리 단계에서 만든 증빙이 마지막 확인서까지 이어지는 과정을 제시합니다.", fields: ["처리 단계", "보호 조치", "증빙", "종결 서류"], examples: [
    ["추출부터 파기 확인까지 이관 기록을 남깁니다", "개인정보 이관", [["추출", "승인 범위만 추출", "승인·서약 기록"], ["전송·저장", "암호화하고 접근 제한", "암호화 파일"], ["작업 기록", "작업자·일시·건수 확인", "작업 로그"]], "이관 종결 확인 후 임시 데이터와 추출 파일을 전량 파기하고 결과를 제출합니다."],
    ["대여 작품의 이동을 반납 확인까지 기록합니다", "작품 인수인계", [["반출", "작품과 관리번호 대조", "반출 목록"], ["운송", "인계자와 수령자 확인", "인수 기록"], ["상태 확인", "반입 사진과 대조", "상태 기록"]], "작품 상태와 수령 내역을 확인하고 반납 서류를 보관합니다."]
  ] },
  { pattern: "practice", name: "역할별 실습 · 교재", purpose: "역할마다 실습할 업무와 사용할 교재를 한 줄에서 찾게 합니다.", fields: ["참여 역할", "실습 업무", "교재", "오픈 후 지원"], examples: [
    ["사용자가 실제 맡을 업무로 오픈 전에 실습합니다", "역할별 교육 과정", [["직원", "본인 정보 조회 → 근태 신청 → 평가 입력", "직원용 화면 매뉴얼"], ["부서장", "직무부여 → 평가 현황 확인 → 직원 평가", "부서장용 평가 매뉴얼"], ["인사담당자", "교육 승인 · 연차촉진 후속 처리", "인사포털 운영 매뉴얼"], ["성과담당자", "지표 등록 · 연간 평가 운영", "성과관리 업무 매뉴얼"], ["시스템 관리자", "관리 · 보안 · 백업 · 복구 실습", "운영 매뉴얼 · 장애 절차서"]], "오픈 직후 사용 문의는 FAQ와 매뉴얼에 반영하고 오류 조치 기록은 운영 조직으로 넘깁니다."],
    ["전시장 운영을 역할별로 리허설합니다", "개관 전 현장 실습", [["안내 담당", "입장 확인 → 동선 안내", "관람 안내서"], ["시설 담당", "개폐관 → 장비 점검", "시설 점검표"], ["운영 책임자", "상황 접수 → 담당 배정", "현장 대응서"]], "리허설 중 나온 문의를 개관 브리핑 자료에 반영합니다."]
  ] },
  { pattern: "handover", name: "운영 지원 · 책임 인계", purpose: "지원 기간의 경계와 다음 담당 조직이 넘겨받을 일을 명확히 합니다.", fields: ["시점 또는 기간", "책임 주체", "조치 범위", "인계 조건"], examples: [
    ["오픈 이후 구간마다 지원 책임을 연결합니다", "운영 지원 기간", [["오픈 직후", "구축 인력", "오류와 문의를 건별 기록하고 반복 문의는 FAQ에 반영합니다."], ["검수 완료 후 1년", "유지보수 조직", "장애 원인을 분석하고 JDC 지정 기한 내 복구 결과를 보고합니다."], ["무상 기간 종료 전", "PM · 유지보수 조직", "유상 서비스 범위와 요율을 제시하고 개선 요청은 JDC 승인 후 반영합니다."]], "하자보증보험증권을 제출하고 기술자 지원과 특별점검 요청에 대응합니다."],
    ["시범운영에서 정규 운영으로 책임을 넘깁니다", "전시 운영 전환", [["시범 개관", "기획팀", "관람 문의와 현장 불편을 기록합니다."], ["정규 개관", "운영팀", "미결 사항을 넘겨받아 조치 담당자를 정합니다."], ["폐막 준비", "운영 책임자", "작품 반출과 시설 복구 일정을 협의합니다."]], "운영 일지와 미결 사항을 다음 단계의 담당자에게 전달합니다."]
  ] },
  { pattern: "orbit", name: "교육 운영 · 환류 순환도", purpose: "마지막 산출물이 다음 계획의 입력이 되는 업무를 설명합니다.", fields: ["순환 주제", "단계별 업무", "다음 계획에 반영할 기록"], examples: [
    ["교육 이수 결과를 다음 직무개발계획에 반영합니다", "교육 운영", [["교육계획", "수요조사 · 과정 개설", "strategy"], ["운영", "신청 · 수료 · 환급", "training"], ["결과 등록", "결과보고서 첨부", "analytics-review"], ["확인·승인", "인재개발처 검토", "verified"], ["CDP 반영", "직무별 개발계획 연결", "workflow-design"]], "승인된 이수 결과를 역량·직무개발 정보와 교육 통계에 반영합니다."],
    ["독서 프로그램 후기를 다음 회차에 반영합니다", "프로그램 운영", [["기획", "참여자 수요 확인", "strategy"], ["진행", "프로그램 운영", "training"], ["후기", "참여 의견 수집", "analytics-review"], ["개선", "다음 회차에 반영", "workflow-design"]], "운영 기록과 참여자 후기를 다음 회차 기획에 사용합니다."]
  ] },
  { pattern: "tiers", name: "전략·평가 단위 계층도", purpose: "상위 목표가 하위 조직과 개인의 평가 기준에 연결될 때 사용합니다.", fields: ["층위", "층별 관리 항목", "상하 연결 기준"], examples: [
    ["경영목표에서 개인평가까지 기준을 연결합니다", "성과관리 체계", [["전사전략", "경영목표 · 전략과제", "strategy"], ["정부경영평가", "계량·비계량 지표 · 산식", "analytics-review"], ["조직성과", "평가군 · 지표 담당자 · 조직 KPI", "organization"], ["개인평가", "개인 KPI · 직무기술서 기반 역량", "evaluation-criteria"]], "대응표에 연결된 지표는 한 번 입력한 실적을 경영평가와 내부성과평가에 함께 활용합니다."],
    ["도서관의 운영목표를 현장 서비스까지 연결합니다", "운영 기준", [["기관 목표", "이용 접근성 개선", "strategy"], ["서비스 계획", "자료 이용 · 프로그램 운영", "organization"], ["현장 업무", "신청 지원 · 이용 안내", "user-experience"]], "현장 업무가 어떤 서비스 목표에 기여하는지 확인합니다."]
  ] },
  { pattern: "systems", name: "사용자·공통 기반 · 시스템 지도", purpose: "역할, 공통 접근 경로, 두 시스템의 업무 범위와 연계 기준을 한눈에 보여줍니다.", fields: ["사용자와 운영 역할", "접근 경로", "두 시스템의 업무", "실제 연계 기준"], examples: [
    ["인사포털과 성과관리의 업무 범위와 연결점을 확인합니다", "JDC 업무 시스템", [["직원 중심 인사포털", "인사·근태 | 직무·역량 | 교육·경력", "본인 정보 조회와 신청, 직무 기준 경력개발"], ["통합성과관리", "전사목표 | 조직지표 | 개인평가", "지표별 실적 입력, 평가 결과 분석과 예측"]], "확정된 평가 결과를 직원·직무 기준으로 인사포털에 연계합니다."],
    ["이용자 예약과 자료 관리를 하나의 대출 흐름으로 잇습니다", "도서관 서비스", [["이용자 포털", "자료 검색 | 예약 신청 | 내 대출", "예약과 대출 상태 확인"], ["자료 관리", "소장 목록 | 반납 | 보존", "자료 상태 확인과 수령 안내"]], "자료번호와 예약번호로 소장 자료와 이용자의 요청을 연결합니다."]
  ] },
  { pattern: "merge", name: "병행 착수 · 합류 로드맵", purpose: "동시에 시작한 두 업무가 어떤 기준으로 합류하는지 보여줍니다.", fields: ["두 병행 업무", "각 중간 산출물", "합류 조건", "후속 단계"], examples: [
    ["제도 정비와 업무 설계를 첫 달부터 병행합니다", "동시 착수", [["제도 컨설팅", "직무·역량·CDP 정비", "strategy"], ["업무 분석·설계", "현행 업무와 요구사항 분석", "understanding"], ["구현", "확정 항목부터 반영", "workflow-design"], ["통합 시험", "업무·연계 검증", "integration"], ["인수 확인", "운영 자료 인계", "verified"]], "잠정 항목은 확정 시점과 영향 범위를 공유하고 JDC 승인 후 설계 기준선에 반영합니다."],
    ["작품 선정과 전시장 설계를 병행합니다", "전시 준비", [["작품 선정", "출품 목록 작성", "strategy"], ["공간 설계", "동선과 전력 검토", "understanding"], ["배치 확정", "작품과 공간 대조", "workflow-design"], ["설치 점검", "조명과 동선 확인", "integration"], ["개관 인계", "안내 자료 전달", "verified"]], "출품 목록과 공간 조건을 함께 확인한 뒤 설치에 들어갑니다."]
  ] },
  { pattern: "transition", name: "단계별 전환 · 검증 경로", purpose: "단계별 작업과 확인 자료를 연결하고 중요 전환 시점을 강조합니다.", fields: ["단계명", "작업과 조건", "확인 자료", "중점 단계"], examples: [
    ["현행 평가데이터를 5단계로 빠짐없이 옮깁니다", "평가 이력 전환", [["분석·매핑", "원천 항목과 신규 코드 대응", "매핑 정의서"], ["정제·사전 검증", "중복·누락과 조직개편 전후 이력 대조", "사전 검증 리포트"], ["모의 이관", "소요 시간·오류 기록 및 복구 점검", "전환 체크리스트"], ["최종 전환", "평가 기간 밖에서 적재하고 기준 이탈 시 복구", "전환 확인 기록"], ["검증·종결", "건수·점수와 직원별 과거 이력 대조", "JDC 확인 결과"]], "원천 코드부터 직원별 점수까지 대조합니다."],
    ["새 전시장으로 작품을 옮기고 인수 결과를 확인합니다", "작품 이전", [["목록 대조", "작품명과 관리번호 확인", "작품 목록"], ["상태 확인", "포장 전 상태 기록", "상태 사진"], ["동선 점검", "반출입 경로 사전 확인", "운송 계획"], ["현장 인계", "포장 상태와 인수자 확인", "인수 기록"], ["종결", "설치 후 목록 대조", "최종 확인서"]], "작품 관리번호로 이동 전후의 기록을 연결합니다."]
  ] },
  { pattern: "clause", name: "제도 조항 · 구현 추적표", purpose: "원문 조항이 어떤 규칙과 화면으로 구현되는지 추적합니다.", fields: ["출발 조항", "변환 단계", "연결할 산출물", "감수·승인 조건"], examples: [
    ["제도 조항에서 구현 화면까지 근거를 남깁니다", "인사제도 설계 감수", [["제도 조항", "조항의 설계 의도 확인", "원문 조항"], ["업무규칙", "처리 기준 도출", "규칙 정의"], ["요구사항", "해당 요구사항 연결", "요구사항 ID"], ["화면·데이터", "적용 위치 지정", "화면·항목"], ["감수 이력", "의견·조치·확인일 기록", "감수 기록"]], "컨설턴트 감수와 PMO 승인 확인 후 개발에 이관합니다. 미승인 건은 보완 후 재감수합니다."],
    ["대관 운영 규정을 예약 화면에 연결합니다", "예약 기준 설계", [["운영 규정", "대관 가능 범위 확인", "규정 조항"], ["신청 요건", "이용자별 제출 자료 정의", "요건 목록"], ["예약 화면", "신청서 입력 항목 대응", "화면 항목"], ["운영 검토", "검토 의견과 변경 기록", "검토 기록"]], "담당자가 규정과 신청 화면을 대조하고 승인 사항을 기록합니다."]
  ] },
  { pattern: "response", name: "통보·회신 · 후속 처리", purpose: "통보 뒤 회신 여부에 따라 달라지는 업무를 비교합니다.", fields: ["대상 선정 기준", "통보 방법", "회신·미회신 후속 처리"], examples: [
    ["연차촉진 통보 후 회신 상태에 따라 처리합니다", "연차 사용계획 회신", [["대상 산출", "근속기간과 발생·사용 내역 대조", "잔여 일수·대상 확인"], ["차수별 통보", "메일·전자문서로 개별 발송", "회신 기한 안내"], ["회신", "휴가 사용계획서 접수", "사용계획 관리"], ["미회신", "사용 시기 지정·통보", "지정일 출근 처리"]], "대상부터 통보와 회신 처리까지 건별 이력을 남깁니다."],
    ["예약 확인 요청에 대한 응답을 관리합니다", "전시 단체 예약", [["대상 확인", "예약 명단과 방문 회차 대조", "담당자 확인"], ["확인 요청", "담당자에게 일정 전송", "답변 기한 안내"], ["참석 회신", "명단과 방문 시간 확정", "안내 자료 전달"], ["회신 대기", "담당자에게 재확인", "연락 기록 보관"]], "각 예약의 최종 회신과 담당자의 후속 조치를 함께 기록합니다."]
  ] }
], $e = {
  clause: ["04-03", "제도 설계 감수"],
  response: ["06-08", "근태·연차촉진"],
  transition: ["05-02", "데이터 이관"],
  orbit: ["06-05", "교육·경력개발"],
  tiers: ["07-02", "성과체계 설정"],
  systems: ["01-02", "사업 배경·범위"],
  merge: ["03-02", "병행 일정"],
  layers: ["05-03", "이관 데이터 설계"],
  custody: ["05-04", "개인정보 보호"],
  practice: ["03-04", "사용자 교육"],
  handover: ["03-06", "운영 인계"],
  controls: ["08-07", "보안 관리"],
  benchmark: ["08-05", "성능·연계"],
  quarter: ["07-05", "경영평가 대응"],
  capacity: ["06-03", "직무 가치·정현원"],
  branch: ["07-06", "접속·권한"],
  match: ["08-04", "시험운영"],
  milestone: ["08-08", "계약 준수"],
  sum: ["07-04", "내부성과평가"],
  binder: ["01-05", "기관 자료 취합"]
};
Object.fromEntries(Object.entries($e).map(([e, [s]]) => ["manuscript-" + e, s]));
const pi = {
  clause: [{}, {}],
  response: [{}, {}],
  transition: [{ focus: 3, icons: ["workflow-design", "data-quality", "testing", "data-migration", "verified"] }, { focus: 3, icons: ["deliverable", "document-search", "workflow-design", "operations-handover", "verified"] }],
  orbit: [{}, {}],
  tiers: [{ details: ["조직개편 시 전년도 지표 귀속 확인", "직무기술서 기준으로 역량항목 지정"] }, { details: ["서비스 목표별 현장 업무 확인"] }],
  merge: [{ context: "승인된 설계 기준선" }, { context: "작품·공간 조건 합의" }],
  systems: [{ labels: ["직원 · 부서장", "인사 · 성과 담당자"], context: "업무포털　→　통합인증　→　계정·권한 확인" }, { labels: ["이용자", "사서 · 운영 담당자"], context: "서비스 로그인　→　이용 권한 확인" }],
  layers: [{}, {}],
  custody: [{ labels: ["파기 확인서", "임시 데이터 · 추출 파일", "파기 일시 · 방법", "JDC"] }, { labels: ["반납 확인서", "대여 작품", "수령 일시 · 상태", "소장 기관"] }],
  practice: [{}, {}],
  handover: [{}, {}],
  controls: [{ context: "관리 · 물리 · 기술" }, { context: "인력 · 공간 · 파일" }],
  benchmark: [{ labels: ["3초 이내", "90% 이상"], context: "전체 검색 요청 중 기준 시간 내 응답 비율" }, { labels: ["1분 이내", "95% 이상"], context: "가상 목표 · 전체 예약 알림 중 기준 시간 내 수신 비율" }],
  quarter: [{ context: "지표별 목표와 실적을 취합해 분기 단위로 출력합니다.", labels: ["목표", "실적", "달성률", "득점"], details: ["실적 이력 → 연말 예상치", "등록 → 조치계획 → 조치실적"] }, { context: "회차별 운영 기록과 의견을 분기별로 취합합니다.", labels: ["회차", "예약", "관람", "의견"], details: ["이전 기록 → 수요 전망", "접수 → 배정 → 조치"] }],
  capacity: [{ context: "조직단위 → 사업단위 → 직무단위", labels: ["적용 기준일", "직급", "직종"] }, { context: "전시장 → 전시 → 회차", labels: ["기준일", "전시", "회차"] }],
  branch: [{ context: "JDC 업무포털 · 제누리", details: ["IAM에서 계정과 부여 권한 확인"] }, { context: "도서관 대출 서비스", details: ["예약번호로 담당 업무 연결"] }],
  match: [{ labels: ["현행 SaaS", "신규 시스템"] }, { labels: ["이전 장서 기록", "신규 소장 기록"] }],
  milestone: [{ details: ["사용권을 검토하고 기술지원 확약서와 청렴계약서를 제출합니다.", "라이선스·유지관리 방안을 점검하고 이기종 연계를 시험합니다.", "실제 적용 결과를 확인하고 SW사업정보와 EA 산출물을 등록합니다."] }, { details: ["전시장 수용 범위와 출품 작품을 정합니다.", "작품 배치와 조명 조건을 현장에서 확인합니다.", "최종 동선을 살피고 안내 인력에게 인계합니다."] }],
  sum: [{ labels: ["계량·비계량 반영비율 적용", "조직평가 결과"], context: "지표 풀 설정 → 부서별 목표 승인", details: ["직접 입력 · 엑셀 일괄 등록", "보고서 평가 → 부서별 결과 등록"] }, { labels: ["공고 배점 적용", "최종 선정 점수"], context: "공고 기준 확인 → 심사 배정", details: ["심사위원별 서면 의견 취합", "발표 종료 후 심사 결과 등록"] }],
  binder: [{ context: "기관 자료 취합 데스크", labels: ["부서순 통합 자료집"], details: ["부서별 등록 여부 확인", "제출 후 변경 자료 대조", "지정된 부서 순으로 묶기"] }, { context: "전시 반입 자료 데스크", labels: ["작품별 반입 기록집"], details: ["출품 목록과 반입품 대조", "작품별 상태 기록 확인", "관리번호 순으로 편철"] }]
};
function oe(e, s) {
  const [r, d, i, c] = e.examples[s];
  return { ...pi[e.pattern][s], section: s ? "타 사업 적용 예시" : $e[e.pattern][1], scenery: s ? void 0 : "/presentation/illustrated/jeju-batdam-jdc.png", pattern: e.pattern, title: r, anchor: d, rows: i, result: c, source: s ? "타 사업 적용 예시 · 가상 원문" : "JDC 제주 밭담 제안발표 원문" };
}
Object.fromEntries(ne.map((e) => [e.pattern, oe(e, 0)]));
const gi = ne.map((e) => ({
  id: "manuscript-" + e.pattern,
  name: e.name,
  group: "원문 템플릿",
  relation: e.name,
  purpose: e.purpose,
  capacity: "제주 제안 예시 · 타 사업 예시",
  required: e.fields,
  optional: ["기관 테마(theme.ink · accent · paper)"],
  rules: [e.purpose, "원문에서 확인되는 업무·증빙·조건만 기입합니다."],
  renderer: "manuscript",
  height: 585,
  props: { sheet: oe(e, 0), theme: { ink: "#123e47", accent: "#196258", paper: "#fffdf8" } }
}));
Object.fromEntries(ne.map((e) => ["manuscript-" + e.pattern, oe(e, 1)]));
const bi = ["full", "compact"].map((e) => ({
  id: `chapter-header-${e}`,
  name: e === "full" ? "공통 목차 · 전체 폭 경로형" : "공통 목차 · 우측 압축형",
  group: "공통 프레임",
  relation: "현재 위치",
  purpose: "본문 레이아웃 위에 공통 목차를 배치하고 현재 장만 고객사 CI 색상과 굵기로 표시합니다.",
  capacity: "2–7개 장 · 1040×720",
  required: ["목차 목록(items)", "현재 장 ID(activeId)", "장표 제목"],
  optional: ["variant", "고객사 테마(theme)", "부제", "본문 슬롯 또는 rows", "하단 메시지"],
  rules: ["전체 폭 경로형이 기본입니다. 한 발표에서는 같은 형식을 유지합니다.", "현재 항목만 글자색과 굵기로 강조하며 배경·밑줄을 넣지 않습니다.", "공통 헤더와 본문은 독립적으로 조합합니다. ChapterHeaderSlide의 기본 슬롯에 다른 본문 컴포넌트를 넣을 수 있습니다.", "이 항목은 HTML/PDF 레이아웃입니다. PPTX 렌더러에는 별도 연결이 필요합니다."],
  renderer: "chapter",
  height: 720,
  props: { variant: e, activeId: "strategy", items: [{ id: "focus", number: "01", label: "중점 찾기" }, { id: "strategy", number: "02", label: "전략 수립" }, { id: "theme", number: "03", label: "테마 생성" }, { id: "story", number: "04", label: "스토리 생성" }], title: "전략 수립에 사용하는 세 가지 자료", subtitle: "선택한 중점과 채택한 과제를 중심으로 관련 자료를 묶습니다.", rows: [{ title: "고객 과제", body: `채택·조건부 채택한
니즈와 리스크`, result: "해결해야 할 문제" }, { title: "사업 기준", body: `관련 요구사항·평가기준
작성지침과 원문 근거`, result: "지켜야 할 범위" }, { title: "자사와 경쟁사", body: `등록 자료의 관련 구절
강점·약점과 확인 조건`, result: "차별화의 근거" }], takeaway: "제공 자료의 주장과 입증된 수행 역량을 구분합니다." }
})), mi = [{ id: "understanding", title: "사업 이해" }, { id: "strategy", title: "추진 전략" }, { id: "implementation", title: "구현 방안" }, { id: "delivery", title: "수행 계획" }, { id: "outcomes", title: "기대 효과" }], _ = {
  id: "section-cover",
  name: "장별 표지 · 그라데이션",
  group: "시작·전환",
  relation: "장 전환",
  purpose: "각 장 시작에 핵심 메시지와 전체 발표에서의 현재 위치를 보여줍니다.",
  capacity: "핵심 문구 2줄 · 설명 2줄 · 목차 3–7개",
  required: ["목차 목록(chapters: id·title)", "현재 장 ID(activeId)", "제목(title)"],
  optional: ["강조 제목(emphasis)", "설명(description)", "배경 이미지(background)", "이미지 위치(backgroundPosition)", "상단 라벨(eyebrow)", "하단 문구(footer)"],
  rules: ["기본 배경은 파란 그라데이션입니다. 이미지가 없거나 로딩에 실패하면 기본 배경을 사용합니다.", "장 번호와 하단 현재 위치는 목차 순서와 activeId로 계산합니다.", "제목과 강조 제목은 각각 한 줄, 설명은 두 줄을 권장합니다.", "목차 이름은 짧게 작성하고 activeId는 목록의 ID와 일치시킵니다.", "이미지는 오른쪽에 주요 피사체가 있는 구도가 좋습니다."],
  renderer: "section-cover",
  height: 720,
  props: { chapters: mi, activeId: "strategy", title: "방향은 명확하게,", emphasis: "실행은 단단하게.", description: `핵심 과제를 연결하고
실행 가능한 변화의 구조를 만듭니다`, footer: "STRATEGY & EXECUTION" }
}, yi = [_, {
  ..._,
  id: "section-cover-image",
  name: "장별 표지 · 프로젝트 이미지",
  props: { ..._.props, background: "/presentation/illustrated/jeju-background.png" }
}], U = ["cover", "section", "cards", "comparison", "migration", "roadmap", "portal"].map((e) => ({
  id: `detailed-${e}`,
  name: { cover: "브랜드 표지", section: "코스 구분", cards: "다항목 설명 카드", comparison: "상세 현재·목표 비교", migration: "이관 실행·검증", roadmap: "병행 트랙 일정", portal: "상세 포털 구성도" }[e],
  group: "수행 방법",
  relation: e,
  purpose: "원문 정보량을 유지하는 상세 제안발표 레이아웃",
  capacity: "1040×720 고정 캔버스",
  required: ["제목", "구조화된 내용"],
  optional: ["입체 아이콘", "핵심 문구"],
  rules: ["내용을 생략하지 않고 정보 위계를 구분합니다.", "출력 후 글자 잘림과 연결 관계를 확인합니다."],
  renderer: "detailed",
  height: 720,
  props: { data: { kind: e, section: "상세 레이아웃", title: "구조화된 내용을 연결합니다", items: e === "cards" ? [{ title: "정보의 연결", body: "입력 데이터에 따라 내용을 표시합니다.", icon: "data-migration" }, { title: "업무의 연결", body: "공통 규칙으로 업무를 표현합니다.", icon: "workflow-design" }, { title: "성과의 연결", body: "결과를 같은 기준으로 확인합니다.", icon: "performance-target" }] : [] } }
})), fi = [{ title: "정보의 연결", body: "부서별 정보를 같은 기준으로 정리합니다.", icon: "data-migration" }, { title: "업무의 연결", body: "기준을 업무 절차와 화면에 반영합니다.", icon: "workflow-design" }, { title: "성과의 확인", body: "검증 기준에 따라 결과를 확인합니다.", icon: "quality" }];
for (const e of U) {
  const s = e.props.data;
  ["cover", "section"].includes(s.kind) || (s.course = { label: "1코스", heading: "구성 예시", active: 1 }), e.rules.push("코스 배지와 현재 위치를 함께 표시합니다. 경로의 현재 코스만 강조합니다.", "문장당 핵심 강조는 1곳, 배경 강조는 장표당 2~3곳을 기본으로 합니다.", "강조는 marker(옅은 배경), bold(굵기), inverse(어두운 배경용 밑줄)로 구분합니다.", "하단 메시지 전체를 굵게 하지 않고 takeawayHighlight로 지정한 구절만 강조합니다."), e.rules.push("세로 카드: 아이콘·주제는 중앙, 본문은 왼쪽 정렬. 제목은 공통 2줄 영역을 사용합니다.", "가로 항목: 왼쪽 아이콘과 오른쪽 텍스트를 묶습니다.", "강조는 단계별 핵심 행동 1곳에만 적용하며 원문은 유지합니다.", "구성도는 상위 역할에 SVG 아이콘을 쓰고 세부 기능명은 생략하지 않습니다."), s.kind === "comparison" && (e.capacity = "2–6개 비교 행", s.title = "정보·업무·성과의 현재와 목표", s.items = [
    { title: "정보 관리", eyebrow: "데이터 기준", body: "부서별 파일에 같은 항목을 다르게 기록합니다.", label: "공통 항목으로 통합", detail: "항목 정의와 변경 이력을 함께 관리합니다.", icon: "data-migration" },
    { title: "업무 처리", eyebrow: "승인 절차", body: "담당자가 메일로 승인 진행 상황을 확인합니다.", label: "단계별 승인 상태 공유", detail: "요청·검토·승인의 담당자와 상태를 표시합니다.", icon: "workflow-design" },
    { title: "승인 이력", eyebrow: "권한 관리", body: "메일에 흩어진 이력을 대조합니다.", label: "승인 기록 통합", detail: "요청자와 승인 시점을 조회합니다.", icon: "security" },
    { title: "성과 확인", eyebrow: "목표와 실적", body: "목표와 실적을 별도 자료에서 대조합니다.", label: "목표별 실적 연결", detail: "같은 기준일의 목표와 결과를 비교합니다.", icon: "performance-target" }
  ]), s.kind === "migration" && (s.title = "원천 분석부터 전환 후 대사까지", s.items = [{ title: "단계별 실행·검증" }], s.steps = [
    { title: "분석", body: "원천 필드와 대상 항목을 대응시킵니다.", highlight: "대상 항목", icon: "analytics-review" },
    { title: "정제", body: "중복과 누락을 찾아 예외 목록에 기록합니다.", highlight: "예외 목록", icon: "data-migration" },
    { title: "모의 실행", body: "시험 이관으로 처리 시간과 오류를 확인합니다.", highlight: "처리 시간", icon: "schedule" },
    { title: "전환", body: "승인된 시점의 데이터를 반영합니다.", highlight: "승인된 시점", icon: "integration" },
    { title: "검증", body: "원천과 대상의 건수·합계를 대조합니다.", highlight: "건수·합계", icon: "quality" }
  ], e.optional.push("별도 근거가 있는 왼쪽 패널(panels)과 하단 카드(assurances)"), e.rules.push("실행 단계와 중복되는 내용은 보조 칸에 넣지 않습니다. 근거가 없으면 해당 목록을 비웁니다.")), s.kind === "roadmap" && (s.title = "기준 수립과 설계를 병행하는 일정", s.startLabel = "동시 착수", s.notes = [
    { title: "M3 조기 프로토타입", body: "직무·CDP 교육 화면을 현업 워크숍에서 검토합니다.", icon: "workflow-design" },
    { title: "평가 캘린더", body: "평가 시즌과 이관·오픈 시점을 조정해 병행 검증 기간을 확보합니다.", icon: "schedule" }
  ], e.props.source = "구성 예시 · 하단 근거: JDC 제안요약서 v1.1, 9쪽", s.tracks = [{ title: "기준 수립", body: "정책과 업무 기준", icon: "strategy" }, { title: "분석·설계", body: "현행 분석과 설계", icon: "understanding" }], s.stages = [{ title: "구현", body: "승인된 설계를 기능에 반영합니다.", icon: "workflow-design" }, { title: "통합 시험", body: "연계 구간의 흐름을 확인합니다.", icon: "integration" }, { title: "인수 확인", body: "운영 인수 항목을 점검합니다.", icon: "verified" }], e.optional.push("시작 라벨(startLabel)", "합류 라벨(mergeLabel)", "근거가 있는 하단 카드(notes)"), e.rules.push("일정 근거가 없으면 월 눈금(months)을 비우고 단계 순서만 표시합니다.")), s.kind === "portal" && (s.title = "", s.course.heading = "인사·성과 포털 구성도", s.users = [{ title: "사용자", items: ["업무 담당자", "승인자"] }, { title: "관리자", items: ["업무 관리자", "시스템 관리자"] }], s.access = ["업무포털", "통합인증", "계정권한"], s.systems = [
    { title: "업무 시스템", groups: [
      { title: "인사 정보", items: ["기본 정보", "발령 이력"] },
      { title: "근태", items: ["근무 신청", "휴가 승인"] },
      { title: "조직", items: ["부서 편성", "직무 배정"] },
      { title: "교육", items: ["과정 신청", "이수 조회"] },
      { title: "업무 요청", items: ["요청 접수", "처리 현황"] }
    ] },
    { title: "성과 시스템", groups: [
      { title: "목표", items: ["목표 등록", "변경 승인"] },
      { title: "지표", items: ["산식 정의", "기준 설정"] },
      { title: "실적", items: ["실적 입력", "증빙 첨부"] },
      { title: "평가", items: ["평가 진행", "결과 확인"] },
      { title: "환류", items: ["의견 등록", "개선 계획"] }
    ] }
  ], s.exchange = "데이터 연계", s.common = { title: "공통 시스템 관리", items: ["메뉴", "권한", "공통코드", "조직", "운영"] }, s.integrations = [{ title: "기존 시스템", groups: [{ title: "업무 연계", body: "업무 데이터" }, { title: "전자결재", body: "결재 정보" }] }, { title: "공통 도구", groups: [{ title: "리포팅", body: "보고서 생성" }, { title: "문서 편집", body: "문서 작성" }] }]);
}
U.push({ ...U.find((e) => e.id === "detailed-cards"), id: "detailed-course", name: "코스형 전략 카드", relation: "병렬 전략", props: { data: { kind: "cards", variant: "course", section: "추진 방향", title: "네 가지 방향을 하나의 여정으로", items: [...fi, { title: "운영의 지속", body: "운영 기준으로 업무를 지원합니다.", icon: "maintenance" }].map((e, s) => ({ ...e, eyebrow: `${s + 1}코스`, label: ["공통 항목 정의", "절차별 화면 설계", "결과 검증", "운영 기준 정립"][s] })) } }, rules: ["코스 연결선은 여정의 은유이며 일정이나 선후 의존성을 뜻하지 않습니다.", "아이콘·전략명·슬로건은 중앙 정렬, 설명은 왼쪽 정렬합니다.", "기간이 있는 병행 일정은 별도의 병행 트랙 레이아웃을 사용합니다."] });
const vi = U.find((e) => e.id === "detailed-cards");
Object.assign(vi.props.data, { title: "정보를 업무와 성과에 연결하는 기준", variant: "split", featureArt: "/presentation/samples/linked-acrylic.webp", featureMessage: `정보에서 업무로,
업무에서 성과로`, featureCaption: "연결의 세 가지 기준", subtitle: "정보·업무·성과를 하나의 흐름으로 연결합니다" });
const Ae = [
  "세로 카드형은 3–4단계의 전체 흐름과 산출물을 한눈에 비교할 때 사용합니다.",
  "가로 행형은 3–6단계의 실행 내용과 산출물을 나란히 읽을 때 사용합니다. 5–6단계는 짧은 문구로 작성합니다.",
  "단계형 장표가 연속될 때 같은 배치를 반복하지 않습니다. 단, 앞 장의 절차가 이어지면 continuesProcess:true로 유지할 수 있습니다.",
  "단계 순서·아이콘 의미·강조 규칙은 배치가 바뀌어도 유지합니다.",
  "마지막 단계는 실제 최종 판단·승인인 경우 강조합니다. 그 외에는 highlightLast:false를 지정합니다.",
  "6단계를 넘거나 문장이 길면 글자를 더 줄이지 말고 장표를 분리합니다."
], W = "디자인 검토용 가상 예시 · 실제 RFP 근거 아님", z = (e, s, r, d, i, c, h, o, u) => ({
  id: e,
  name: s,
  group: r,
  relation: d,
  purpose: i,
  capacity: c,
  required: h,
  optional: ["부제", "핵심 메시지", "배경 이미지"],
  rules: o,
  renderer: "diagram",
  height: 720,
  props: { data: u }
}), C = { section: "제안발표 / 디자인 예시", subtitle: "내용과 그래픽을 분리한 재사용 레이아웃", takeaway: "", items: [] }, V = [
  { id: "parallel-message-cards", name: "병렬 메시지 카드 · 하단 강조형", group: "핵심 설명", relation: "병렬", purpose: "전략·기능·추진 방향·기대 효과처럼 동등한 항목의 핵심 내용을 설명합니다.", capacity: "2–6개 항목 · 카드당 최대 4개 구절", required: ["항목명(title)", "설명(body)"], optional: ["세부 구절(phrases)", "강조 구절(highlight)", "분류(category)", "하단 문구(outcome)", "하단 라벨(footerLabel 또는 criteriaLabel)", "아이콘(icon)", "강조색(accent)"], rules: ["하단 문구는 효과·산출물·적용 기준 등 용도에 맞게 작성합니다.", "하단 문구가 없으면 해당 영역을 표시하지 않습니다.", "순서·일정·수치 비교는 전용 레이아웃을 사용합니다."], renderer: "diagram", height: 720, props: { data: { kind: "evidence", section: "추진 방향 / 핵심 메시지", title: "자료 취합부터 개선 과제 확정까지", subtitle: "정보·업무·성과를 같은 기준으로 연결합니다.", takeaway: "각 항목의 핵심 내용과 기대 효과를 함께 전달합니다.", takeawayHighlight: "핵심 내용과 기대 효과", criteriaLabel: "기대 효과", items: [
    { title: "자료 취합", body: "원본과 이력을 모읍니다.", phrases: ["원본 위치 기록", "수집 시점 표시", "변경 이력 보관"], highlight: "수집 시점", footerLabel: "산출물", outcome: "출처 목록", icon: "data-migration" },
    { title: "기준 정리", body: "부서별 기준을 맞춥니다.", phrases: ["항목명 대조", "기준일 통일", "예외 사유 기록"], highlight: "기준일 통일", footerLabel: "산출물", outcome: "공통 기준표", icon: "integration" },
    { title: "결과 검토", body: "같은 기준으로 결과를 확인합니다.", phrases: ["누락 항목 점검", "차이 재확인", "검토자 서명"], highlight: "차이 재확인", footerLabel: "산출물", outcome: "검토 기록", icon: "verified" },
    { title: "후속 조치", body: "검토 결과를 업무에 반영합니다.", phrases: ["담당자 지정", "기한 합의", "처리 결과 기록"], highlight: "담당자 지정", footerLabel: "산출물", outcome: "조치 계획", icon: "performance-target" }
  ] } } },
  { id: "strategy-sources", name: "자료·근거 카드 · 역할 강조", group: "근거 제시", relation: "병렬", purpose: "동등한 자료의 역할과 전략에 연결할 기준을 비교합니다.", capacity: "3개 자료 · 핵심 문구 2줄", required: ["자료명(title)", "핵심 역할(detail)", "설명(body)"], optional: ["관점(category)", "연결 기준(question)", "카드 색상(accent)", "아이콘(icon)", "요약 강조(takeawayHighlight)"], rules: ["자료 간 순서가 없으므로 화살표를 사용하지 않습니다.", "핵심 문구는 두 줄 이내로 작성합니다.", "세 자료는 동등한 비중으로 표시합니다."], renderer: "diagram", height: 720, props: { data: { kind: "evidence", title: "전략 수립에 사용하는 세 가지 자료", section: "02 / 전략 수립", subtitle: "선택한 중점과 채택한 과제를 중심으로 관련 자료를 묶습니다.", takeaway: "제공 자료의 주장과 입증된 수행 역량을 구분합니다.", takeawayHighlight: "주장과 입증된 수행 역량", items: [{ title: "고객 과제", category: "고객 관점", detail: `해결해야 할
문제`, body: `채택·조건부 채택한
니즈와 리스크`, question: "무엇을 해결할 것인가", icon: "understanding" }, { title: "사업 기준", category: "사업 관점", detail: `지켜야 할
범위`, body: `관련 요구사항·평가기준
작성지침과 원문 근거`, question: "어떤 기준을 충족할 것인가", icon: "deliverable" }, { title: "자사와 경쟁사", category: "경쟁 관점", detail: `차별화의
근거`, body: `등록 자료의 관련 구절
강점·약점과 확인 조건`, question: "무엇으로 차별화할 것인가", icon: "strategy" }] } } },
  { id: "focus-process", name: "단계형 프로세스 · 최종 판단 강조", group: "수행 방법", relation: "순서", purpose: "자료 준비부터 검증과 최종 판단까지의 흐름을 보여줍니다.", capacity: "3–4단계", required: ["단계명", "본문", "산출물"], optional: ["단계 라벨(stageLabel)", "마지막 단계 강조(highlightLast)", "요약 강조 구절(takeawayHighlight)"], rules: ["단계 라벨은 짧게 작성합니다.", "마지막 단계 강조가 필요 없으면 highlightLast를 false로 지정합니다.", "병렬 자료 비교에는 화살표가 없는 카드 레이아웃을 사용합니다."], renderer: "diagram", height: 720, props: { data: { kind: "process", section: "01 / 중점 찾기", title: "중점 찾기: 고객의 변화를 먼저 찾습니다", subtitle: "RFP 전체를 주자료로 읽고, 기존 분석 결과를 참고합니다.", highlightLast: !0, takeaway: "중점 찾기에는 자사 강점·약점과 창작 규칙을 넣지 않습니다.", takeawayHighlight: "자사 강점·약점과 창작 규칙", items: [{ title: "자료 준비", stageLabel: "INPUT", body: `RFP 전체 본문과
기존 분석 결과`, detail: "페이지·근거 ID", icon: "deliverable" }, { title: "AI 분석", stageLabel: "ANALYSIS", body: `사업 범위와
핵심 변화 도출`, detail: "중점 후보 2~3개", icon: "understanding" }, { title: "코드 검증", stageLabel: "VALIDATION", body: `형식·근거·인용문과
범위 설명 확인`, detail: "검증된 후보", icon: "quality" }, { title: "담당자 선택", stageLabel: "DECISION", body: `선정 이유와 원문을
대조해 중점 선택`, detail: "다음 단계의 기준", icon: "verified" }] } } },
  ...yi,
  { id: "course-agenda", name: "풍경 분할 목차", group: "시작·전환", relation: "목록", purpose: "발표의 전체 흐름과 장 구성을 안내합니다.", capacity: "3–8개 장", required: ["장 제목", "장별 이름·설명"], optional: ["장 번호", "항목 수 표시", "배경"], rules: ["장 수는 입력 데이터에서 계산합니다.", "장명은 두 줄 이내로 작성합니다.", "홀수인 마지막 항목은 전체 폭을 사용합니다."], renderer: "agenda", height: 720, props: { title: `오늘 함께 걸을
일곱 구간의 길`, sectionLabel: "코스 안내", background: "/presentation/jeju-horizon-v1.png", source: W, page: 1, items: [{ section: "시점", title: "사업의 이해", description: "현황과 추진 방향" }, { section: "1코스", title: "재구축 전략·방법론", description: "수행 전략과 단계별 접근" }, { section: "2코스", title: "컨설팅·제도 반영", description: "제도의 취지를 시스템으로" }, { section: "3코스", title: "성과관리 구현", description: "목표와 실적의 연결" }, { section: "4코스", title: "인사포털 구현", description: "업무 기준에 맞춘 설계" }, { section: "5코스", title: "조직·일정·품질·운영", description: "수행 계획과 운영 지원" }, { section: "종점", title: "요약과 추가 제안", description: "핵심 제안의 정리" }] } },
  { id: "strategy-cards", name: "입체 전략 카드", group: "핵심 설명", relation: "병렬", purpose: "동등한 중요도의 전략을 설명합니다.", capacity: "2–6개 카드", required: ["제목", "카드별 주제·본문·결과"], optional: ["입체 아이콘", "하단 메시지"], rules: ["동등한 전략 사이에는 진행 화살표를 사용하지 않습니다.", "본문은 카드당 두 줄을 권장합니다.", "4개 이상은 두 줄로 배치합니다."], renderer: "strategy", height: 1040 * 1042 / 1510, props: { width: 1040, section: "추진 방향 / 핵심 전략", titleBefore: "다섯 가지", titleEmphasis: "추진 방향", titleAfter: "", subtitle: "데이터 · 업무 · 성과를 같은 기준으로 연결", takeaway: "정보와 업무를 연결해 실행 결과를 확인합니다", takeawayLabel: "추진 방향", source: W, page: 2, showConnectors: !1, items: [{ category: "데이터 기반", headline: "신뢰할 수 있는 정보", body: `분산된 정보를 모아
같은 기준으로 관리`, outcome: "판단을 돕는 정보", artwork: "server", outcomeIcon: "data-migration" }, { category: "업무의 연결", headline: "일관된 업무 흐름", body: `부서 간 절차를 연결해
협업의 기반 마련`, outcome: "함께 일하는 방식", artwork: "system", outcomeIcon: "workflow" }, { category: "성과의 확인", headline: "실행 결과의 가시화", body: `목표와 결과를 비교해
개선 방향을 확인`, outcome: "다음 실행의 근거", artwork: "analytics", outcomeIcon: "performance" }, { category: "접근 통제", headline: "역할별 권한", body: "역할에 맞게 접근 범위 설정", outcome: "권한 관리", artwork: "system", outcomeIcon: "security", badge: "설정 변경" }, { category: "운영 인수", headline: "지속적인 개선", body: "검토 의견을 다음 과제로 연결", outcome: "운영 개선", artwork: "analytics", outcomeIcon: "performance" }] } },
  { id: "current-target", name: "현재 → 목표 비교", group: "핵심 설명", relation: "대비", purpose: "같은 대상의 현재 상태와 목표를 나란히 비교합니다.", capacity: "2–6개 비교 행", required: ["대상", "현재", "목표", "목표 설명"], optional: ["열 이름", "아이콘", "색상 테마"], rules: ["한 행에는 같은 대상의 현재와 목표를 넣습니다.", "현재와 목표의 비교 기준을 일치시킵니다.", "항목이 많을 때는 각 행의 설명을 두 줄 이내로 작성합니다."], renderer: "comparison", height: 1040 * 1024 / 1536, props: { width: 1040, section: "추진 방향 / 업무 개선", title: "현재의 과제와", emphasis: "목표 상태", subtitle: "정보 · 업무 · 성과를 같은 기준으로 비교", headers: ["개선 대상", "현재", "목표"], source: W, page: 3, takeawayLabel: "목표 상태", takeaway: "같은 정보와 기준으로 업무를 연결합니다", rows: [{ label: "정보", current: `부서별로 분산된
업무 자료와 이력`, result: "정보의 통합 관리", detail: "같은 기준으로 조회", artwork: "data" }, { label: "업무", current: `담당자마다 다른
처리 절차와 방식`, result: "표준 절차의 적용", detail: "업무 단계별 기준 정립", artwork: "system" }, { label: "성과", current: `수작업으로 집계하는
주요 업무 지표`, result: "성과 현황의 공유", detail: "지표 기반 개선점 확인", artwork: "performance" }, { label: "권한", current: "개별 신청과 수기 검토", result: "역할 기반 승인", detail: "권한 변경 이력 확인", artwork: "system" }] } },
  z("delivery-process", "단계형 프로세스", "수행 방법", "순서", "활동과 산출물을 단계별로 연결합니다.", "3–4단계", ["단계명", "활동", "산출물"], ["화살표는 실행 순서를 뜻합니다.", "단계별 산출물은 한 줄로 작성합니다."], { ...C, kind: "process", title: "설계부터 검증까지", subtitle: "단계별 활동과 산출물을 연결한 수행 절차", takeaway: "각 단계의 결과를 다음 단계의 입력으로 연결합니다", items: [{ title: "분석", body: `현황과 요구사항
확인`, detail: "요구사항 목록", icon: "understanding" }, { title: "설계", body: `화면·데이터·절차
상세 설계`, detail: "상세 설계서", icon: "workflow-design" }, { title: "구현", body: `기능 구현과
단위 시험`, detail: "구현 결과", icon: "integration" }, { title: "검증", body: `요구사항별
충족 여부 확인`, detail: "검증 결과서", icon: "quality" }] }),
  z("system-architecture", "시스템 구성도", "수행 방법", "구조", "계층별 구성요소와 명시적인 연결 관계를 보여줍니다.", "3계층 · 계층당 2–4노드", ["계층", "노드 ID·이름", "연결 출발·도착"], ["연결선은 입력한 관계만 표시합니다.", "연결 라벨은 10자 이내로 작성합니다.", "복잡한 연결은 상세 구성도로 분리합니다."], { ...C, kind: "architecture", title: "연결된 시스템 구조", takeaway: "업무 요청은 업무 데이터로, 실적 조회는 이력·증빙으로, 연계 관리는 연계 데이터로 이어집니다.", laneTakeawayHighlights: ["업무 데이터", "이력·증빙", "연계 데이터"], subtitle: "채널 · 서비스 · 데이터의 구성과 연결", layers: [{ label: "채널", nodes: [{ id: "portal", label: "업무 포털", icon: "legacy-server" }, { id: "mobile", label: "모바일 업무", icon: "people" }, { id: "admin", label: "관리자", icon: "staffing" }] }, { label: "서비스", nodes: [{ id: "hr", label: "인사 서비스", icon: "organization" }, { id: "performance", label: "성과 서비스", icon: "performance-target" }, { id: "link", label: "연계 서비스", icon: "integration" }] }, { label: "data", nodes: [{ id: "db", label: "업무 데이터", icon: "data-migration" }, { id: "history", label: "이력·증빙", icon: "deliverable" }, { id: "external", label: "연계 데이터", icon: "converted-data" }] }], connections: [{ from: "portal", to: "hr", label: "업무 요청" }, { from: "mobile", to: "performance", label: "실적 조회" }, { from: "admin", to: "link", label: "연계 관리" }, { from: "hr", to: "db", label: "저장·조회" }, { from: "performance", to: "history", label: "증빙 조회" }, { from: "link", to: "external", label: "데이터 교환" }] }),
  z("delivery-schedule", "수행 일정 · 간트", "수행 관리", "시간", "작업 기간과 완료 지점을 시간축으로 표시합니다.", "4–8개월 · 1–5개 작업", ["월 목록", "작업명", "시작·종료 월"], ["시작·종료는 1부터 세는 월 번호입니다.", "막대 너비는 기간에 비례합니다.", "예시 일정은 실제 수행 기간이 아닙니다."], { ...C, kind: "timeline", title: "단계별 수행 일정", subtitle: "작업의 기간과 완료 지점을 함께 확인", months: ["1개월", "2개월", "3개월", "4개월", "5개월", "6개월"], tracks: [{ label: "분석", start: 1, end: 2, milestone: "분석 완료" }, { label: "설계", start: 2, end: 3, milestone: "설계 완료" }, { label: "구현", start: 3, end: 5, milestone: "개발 완료" }, { label: "검증", start: 5, end: 6, milestone: "검증 완료" }], takeaway: "단계별 완료 기준과 전체 일정을 함께 관리합니다" }),
  z("scenic-cover", "풍경 표지", "시작·전환", "표지", "사업명과 제안의 핵심 방향을 전달합니다.", "제목 2줄", ["사업명", "제안 제목"], ["제목은 최대 두 줄을 권장합니다.", "제출용 로고·문서 구분은 사업 규정에 맞춰 추가합니다."], { ...C, kind: "cover", coverEmphasis: "하나의 흐름으로", title: `사람과 성과를
하나의 흐름으로`, section: "JDC · 제안발표 디자인 예시", subtitle: "인사포털 및 성과관리 시스템 재구축", takeaway: "데이터 · 제도 · 성과의 연결" }),
  z("chapter-divider", "장 구분", "시작·전환", "전환", "새로운 장의 주제와 범위를 안내합니다.", "주제 1개", ["장 번호", "장명", "설명"], ["긴 설명은 다음 본문 장표로 이동합니다."], { ...C, kind: "section", number: "01", title: "재구축 전략과 방법론", section: "첫 번째 코스", subtitle: "수행 단계와 주요 산출물을 연결합니다" }),
  z("closing-promises", "핵심 제안 요약", "시작·전환", "요약", "앞에서 설명한 핵심 방향을 정리합니다.", "2–6개 메시지", ["메시지", "설명"], ["새로운 실적이나 검증하지 않은 약속을 추가하지 않습니다."], { ...C, kind: "closing", title: "제안의 핵심을 다시 확인합니다", subtitle: "데이터 기준, 업무 절차, 성과 확인의 추진 약속", items: [{ title: "데이터의 연결", body: "업무 이력을 같은 기준으로 관리", icon: "data-migration" }, { title: "제도의 구현", body: "기준을 화면과 절차에 반영", icon: "workflow-design" }, { title: "성과의 확인", body: "목표와 실행 결과를 연결", icon: "performance-target" }, { title: "접근 보호", body: "역할에 맞는 권한으로 접근", icon: "security" }, { title: "운영 인수", body: "점검 결과를 담당자에게 전달", icon: "maintenance" }] }),
  z("key-metrics", "핵심 수치", "핵심 설명", "지표", "핵심 달성률과 보조 수치 2개를 함께 제시합니다.", "대표 1개 + 보조 2개 또는 동등 지표 3–4개", ["값·단위", "지표명", "산정 근거"], ["숫자는 근거 확인 후 사용합니다.", "예시의 숫자를 실제 제안 수치로 사용하지 않습니다.", "primaryMetricIndex로 핵심 지표를 선택합니다(기본 2). 0~100% 값에만 달성률 링을 표시합니다."], { ...C, kind: "metrics", primaryMetricIndex: 2, title: "수치로 확인하는 수행 현황", subtitle: "가상 데이터로 보는 지표 배치 예시", takeaway: "검토 대상과 반영 결과를 같은 기준으로 확인합니다", items: [{ title: "검토 요구사항", value: "120건", body: "검토 목록 기준 · 예시", icon: "deliverable" }, { title: "반영 완료", value: "96건", body: "설계 반영 기준 · 예시", icon: "verified" }, { title: "요구사항 반영률", value: "80%", body: "96 ÷ 120 · 예시" }] }),
  z("requirement-trace", "요구사항 추적표", "수행 방법", "추적", "원문·설계·검증을 같은 행에서 추적합니다.", "3개 행", ["원문 항목", "설계 반영", "검증 방법"], ["각 행에 실제 근거 식별자를 함께 기록합니다.", "설계와 검증이 동일한 요구사항을 다뤄야 합니다."], { ...C, kind: "trace", title: "원문에서 설계와 검증까지", headers: ["요구사항", "설계 반영", "검증 방법"], items: [{ title: "업무 기준", body: "화면·처리 절차에 반영", detail: "원문과 결과 대조" }, { title: "데이터 기준", body: "항목·코드 정의에 반영", detail: "정의와 데이터 비교" }, { title: "승인 기준", body: "승인 단계·역할 설정", detail: "시나리오별 처리 확인" }], takeaway: "반영 위치와 검증 결과를 같은 기록으로 관리합니다" }),
  z("delivery-team", "수행조직", "수행 관리", "위계", "책임자와 수행팀의 역할을 설명합니다.", "책임자 1명 · 팀 2–6개", ["책임자", "팀명", "역할"], ["선은 보고 관계를 뜻합니다.", "인력 실명은 해당 제출 규정에 따라 표시합니다."], { ...C, kind: "organization", title: "역할과 책임이 명확한 수행조직", subtitle: "프로젝트 책임자를 중심으로 분야별 역할을 배분", items: [{ title: "프로젝트 책임자", body: "통합 관리 · 의사결정", icon: "staffing" }, { title: "업무·설계팀", body: `요구사항 분석
업무·화면 설계`, icon: "workflow-design" }, { title: "개발·연계팀", body: `기능 구현
데이터·시스템 연계`, icon: "integration" }, { title: "품질·검증팀", body: `시험 계획
결함·품질 관리`, icon: "quality" }, { title: "데이터팀", body: `원천 분석
이관 대사`, icon: "data-migration" }, { title: "운영지원팀", body: `인수 교육
문의 대응`, icon: "maintenance" }] }),
  z("risk-response", "위험과 대응", "수행 관리", "대응", "위험별 영향과 대응 방안을 연결합니다.", "2–6개 위험", ["위험", "영향", "대응"], ["위험과 대응을 일대일로 연결합니다.", "추정 영향은 확정 사실과 구분합니다."], { ...C, kind: "risk", title: "주요 위험과 대응 방향", headers: ["위험 요인", "예상 영향", "대응 방향"], items: [{ title: "원천 데이터 누락", body: "이관 결과 불일치", detail: "사전 진단·대사 검증" }, { title: "요구사항 변경", body: "범위·일정 변동", detail: "변경 영향 검토·승인" }, { title: "연계 지연", body: "통합 시험 지연", detail: "연계 일정 사전 협의" }, { title: "권한 과다", body: "접근 범위 확대", detail: "역할별 권한 점검" }, { title: "인수 누락", body: "운영 대응 지연", detail: "담당자별 인수 확인" }] }),
  z("project-evidence", "실적 · 근거 카드", "근거 제시", "근거", "프로젝트 경험과 적용 가능한 근거를 정리합니다.", "2–6개 사례", ["사업명", "수행 범위", "근거"], ["실제 수행 실적만 입력합니다.", "발주처 공개 범위와 블라인드 규정을 확인합니다."], { ...C, kind: "evidence", title: "경험과 근거를 함께 제시합니다", subtitle: "아래 사례는 레이아웃 검토를 위한 가상 예시", items: [{ title: "업무 포털 구축", body: "화면·승인 절차 설계", detail: "화면 설계서", category: "근거 자료 예시", icon: "legacy-server" }, { title: "데이터 통합", body: "기준 정비·이관 검증", detail: "이관 대사표", category: "근거 자료 예시", icon: "data-migration" }, { title: "성과관리 구축", body: "목표·실적 관리 구현", detail: "기능 검수 기록", category: "근거 자료 예시", icon: "performance-target" }, { title: "권한 체계 정비", body: "역할별 권한 구성", detail: "권한 점검표", category: "근거 자료 예시", icon: "security" }] }),
  z("option-table", "대안 비교표", "근거 제시", "비교", "동일한 평가 기준으로 대안을 비교합니다.", "3개 기준 · 2개 대안", ["비교 기준", "대안 A", "대안 B"], ["같은 단위·범위로 비교합니다.", "선정 이유는 근거와 함께 설명합니다."], { ...C, kind: "table", title: "같은 기준으로 비교하는 대안", headers: ["비교 기준", "대안 A", "대안 B"], items: [{ title: "전환 방식", body: "단계별 전환", detail: "일괄 전환" }, { title: "운영 방식", body: "기존·신규 병행", detail: "전환 시점 일원화" }, { title: "확인 사항", body: "단계 간 연계 관리", detail: "전환 시점 집중 검증" }] }),
  z("screen-explanation", "화면 · 기능 설명", "근거 제시", "주석", "화면 이미지와 주요 기능 설명을 함께 배치합니다.", "화면 1개 · 설명 2–6개 · 위치 표시 최대 5개", ["화면 이미지·대체 텍스트", "기능 설명"], ["위치 표시는 이미지 원본 기준의 백분율 좌표를 사용합니다.", "실제 화면 이미지를 입력하면 원본 비율을 유지합니다."], { ...C, kind: "screen", title: "경영평가 화면에서 확인하는 다섯 영역", subtitle: "화면의 번호와 오른쪽 기능 설명을 함께 확인합니다.", screen: { src: "/presentation/samples/assessment.png", alt: "경영평가 화면 구성 예시" }, items: [
    { title: "조회 조건", body: "연도와 부서를 선택합니다.", point: { x: 94, y: 24 } },
    { title: "총괄표", body: "부문별 목표와 상태를 확인합니다.", point: { x: 92, y: 49 } },
    { title: "추이", body: "기간별 평가 흐름을 비교합니다.", point: { x: 47, y: 72 } },
    { title: "과제 현황", body: "진행 중인 과제를 확인합니다.", point: { x: 94, y: 72 } },
    { title: "지적사항", body: "검토 의견과 후속 조치를 봅니다.", point: { x: 94, y: 89 } }
  ] })
], Le = V.find((e) => e.id === "scenic-cover");
Le.props.background = "/presentation/samples/jeju-sunset.webp";
Le.props.source = "배경 사진: JDC 제안요약서 원본 1쪽 · 제목은 레이아웃 예시";
V.forEach((e, s) => {
  e.props.page = s + 1;
});
function He(e) {
  var i, c, h;
  const s = e.items.length;
  if (!e.title.trim() || e.title.length > 48) throw Error("제목은 1–48자로 작성하세요.");
  const r = { process: [3, 4], closing: [2, 6], metrics: e.metricVariant === "equal" ? [3, 4] : [3, 3], trace: [3, 3], organization: [3, 7], risk: [2, 6], evidence: [2, 6], table: [3, 3], screen: [2, 6], "role-screens": [2, 3], cycle: [4, 5] }, d = e.kind === "process" && e.processVariant && e.processVariant !== "cards" ? [3, 6] : r[e.kind];
  if (d && (s < d[0] || s > d[1])) throw Error(`${e.kind}: ${d.join("–")}개 항목이 필요합니다.`);
  for (const o of e.items)
    if (!o.title.trim() || o.title.length > 20 || o.body.length > 60 || (((i = o.detail) == null ? void 0 : i.length) ?? 0) > 35) throw Error("항목의 제목·본문·설명 길이를 줄이거나 장표를 나누세요.");
  if (e.support && e.support.items.length > 3)
    throw Error("하단 영역은 최대 3개 항목을 지원합니다.");
  if (e.items.some((o) => {
    var u;
    return (((u = o.phrases) == null ? void 0 : u.length) ?? 0) > 4;
  }))
    throw Error("카드의 세부 구절은 최대 4개입니다.");
  if (e.kind === "coverage") {
    const o = e.coverage;
    if (!o || !o.analysisTitle.trim() || o.categories.length < 2 || o.categories.length > 4 || o.rows.length < 1 || o.rows.length > 3 || s < 1 || s > 3)
      throw Error("커버리지에는 분류 2–4개, 비율 행 1–3개, 분석 항목 1–3개가 필요합니다.");
    for (const u of o.rows)
      if (u.values.length !== o.categories.length || u.values.some((p) => !Number.isFinite(p) || p < 0) || Math.abs(u.values.reduce((p, g) => p + g, 0) - 100) > 0.01) throw Error("행별 비율 합계는 100%여야 합니다.");
    if (o.trend && (o.trend.length < 2 || o.trend.length > 12 || o.trend.some((u) => !u.label.trim() || !Number.isFinite(u.value))))
      throw Error("추이는 이름과 값이 있는 2–12개 시점이 필요합니다.");
  }
  if (e.kind === "screen") {
    const o = e.items.flatMap((u) => u.point ? [u.point] : []);
    if (o.length > 5 || o.some((u) => ![u.x, u.y].every((p) => Number.isFinite(p) && p >= 0 && p <= 100))) throw Error("화면 표시는 최대 5개이며 좌표는 0–100%입니다.");
  }
  if (e.kind === "role-screens" && e.items.some((o) => {
    var u;
    return !((u = o.screen) != null && u.src) || !o.screen.alt;
  })) throw Error("각 역할의 화면 이미지와 대체 텍스트가 필요합니다.");
  if (e.kind === "timeline") {
    const o = ((c = e.months) == null ? void 0 : c.length) ?? 0;
    if (o < 4 || o > 8 || !((h = e.tracks) != null && h.length) || e.tracks.length > 5) throw Error("일정은 4–8개월, 1–5개 작업을 지원합니다.");
    for (const u of e.tracks) {
      if (!Number.isInteger(u.start) || !Number.isInteger(u.end) || u.start < 1 || u.end > o || u.start > u.end) throw Error("시작·종료 월이 유효하지 않습니다.");
      if (!u.label.trim() || u.label.length > 8 || u.milestone.length > 5) throw Error("작업명은 8자, 완료 라벨은 5자 이내로 작성하세요.");
    }
  }
  if (e.kind === "architecture" || e.kind === "hierarchy") {
    const o = e.kind === "hierarchy";
    if (!e.layers || e.layers.length < 3 || e.layers.length > (o ? 4 : 3) || e.layers.some((p) => p.nodes.length < (o ? 1 : 2) || p.nodes.length > 4)) throw Error("레이아웃의 계층 수와 노드 수를 확인하세요.");
    const u = e.layers.flatMap((p) => p.nodes.map((g) => g.id));
    if (new Set(u).size !== u.length) throw Error("노드 ID는 중복될 수 없습니다.");
    for (const p of e.connections ?? []) {
      const g = e.layers.findIndex((w) => w.nodes.some((L) => L.id === p.from)), f = e.layers.findIndex((w) => w.nodes.some((L) => L.id === p.to));
      if (g < 0 || f !== g + 1 || p.label.length > 10) throw Error("연결은 인접한 아래 계층으로 지정하고 라벨은 10자 이내로 작성하세요.");
    }
  }
}
V.push(...U);
V.push(...bi);
const N = V.find((e) => e.id === "requirement-trace");
N.name = "요구사항 추적 · 연결 흐름형";
N.optional.push("traceVariant: flow | cards", "행별 highlight", "고객사 강조색 emphasisColor");
N.rules.push("연결 흐름형이 기본이며 화살표는 같은 요구사항의 설계·검증만 연결합니다.", "강조는 고객사 테마의 글자색과 굵기로만 표시합니다.", "설명이 긴 경우 요구사항별 카드형을 선택합니다.");
const J = N.props.data;
J.section = "수행 방법 / 요구사항 추적";
J.subtitle = "요구사항별 반영 위치와 검증 방법을 연결합니다.";
J.traceVariant = "flow";
J.takeawayHighlight = "같은 기록";
J.items.forEach((e, s) => {
  e.highlight = ["원문과 결과", "정의와 데이터", "시나리오별"][s], e.icon = ["deliverable", "data-migration", "people"][s];
});
V.push({ ...N, id: "requirement-trace-cards", name: "요구사항 추적 · 요구사항별 카드형", props: { ...N.props, data: { ...J, traceVariant: "cards" } } });
const re = V.find((e) => e.id === "option-table");
V.find((e) => e.id === "strategy-sources").props.data.criteriaLabel = "전략에 연결할 기준";
const ce = V.find((e) => e.id === "risk-response");
ce.name = "위험과 대응 · 연결형";
ce.optional.push("열 이름(headers)", "요약 강조 구절(takeawayHighlight)");
Object.assign(ce.props.data, {
  section: "수행 관리 / 위험 대응",
  subtitle: "위험 요인과 예상 영향을 확인하고, 대응 기준으로 연결합니다.",
  takeaway: "위험을 사전에 확인하고, 대응 기준을 함께 관리합니다.",
  takeawayHighlight: "사전에 확인"
});
re.name = "대안 비교표 · 양쪽 패널형";
re.optional.push("대안별 부제(optionSubtitles)", "대안별 도식(optionVisuals)", "요약 강조 구절(takeawayHighlight)");
Object.assign(re.props.data, {
  section: "근거 제시 / 대안 비교",
  subtitle: "전환 방식과 운영 조건을 같은 기준에서 나란히 검토합니다.",
  optionSubtitles: ["단계별 전환", "일괄 전환"],
  optionVisuals: ["sequence", "single"],
  takeaway: "대안의 우열보다 사업 조건과 전환 기준을 먼저 확인합니다.",
  takeawayHighlight: "사업 조건과 전환 기준"
});
for (const e of V.filter((s) => {
  var r;
  return ((r = s.props.data) == null ? void 0 : r.kind) === "process";
}))
  e.rules.push(...Ae), e.optional.push("processVariant: cards | rows", "continuesProcess: 前 장 절차 이어짐");
V.push(z("process-rows", "단계형 프로세스 · 가로 행형", "수행 방법", "순서", "실행 내용과 산출물을 가로로 비교하고 단계는 위에서 아래로 읽습니다.", "3–6단계", ["단계명", "실행 내용", "산출물"], Ae, { ...C, kind: "process", processVariant: "rows", section: "02 / 전략 정리", title: "전략 초안을 통합하고 실행 내용을 보존합니다", subtitle: "고객 과제 → 접근 방식 → 실행 과제 → 고객 효익을 연결합니다.", highlightLast: !0, takeaway: "전략 수를 맞추기 위해 서로 다른 실행을 억지로 합치지 않습니다.", takeawayHighlight: "서로 다른 실행", items: [{ title: "묶음별 생성", body: `관련 자료를 분할해
전략 초안 작성`, detail: "실행·산출물·검증", icon: "strategy" }, { title: "중복 통합", body: `유사 전략을 묶고
고유 실행은 보존`, detail: "통합 전략과 원본", icon: "integration" }, { title: "핵심 정리", body: `고객 변화 중심으로
상위 전략 구성`, detail: "핵심 메시지·세부안", icon: "performance-target" }, { title: "담당자 검토", body: `실행 가능성과
근거·연결 확인`, detail: "테마에 전달할 전략", icon: "verified" }] }));
const G = V.find((e) => e.id === "delivery-process");
G.capacity = "3–6단계 · 리본형";
G.optional.push("리본형(processVariant: ribbon)");
G.props.source = "JDC 제안요약서 v1.1 · 조직성과 관리 프로세스";
Object.assign(G.props.data, {
  processVariant: "ribbon",
  title: "조직성과를 관리하는 다섯 단계",
  section: "성과관리 / 조직성과",
  subtitle: "조직과 지표를 설정하고, 실적을 평가해 다음 관리 주기에 반영합니다.",
  items: [
    { title: "성과조직·지표설정", body: "", icon: "organization" },
    { title: "목표·실적관리", body: "", icon: "performance-target" },
    { title: "비계량·지시사항 관리", body: "", icon: "deliverable" },
    { title: "평가결과 산출", body: "", icon: "analytics-review" },
    { title: "성과조회·환류", body: "", icon: "integration" }
  ],
  support: { variant: "cards", items: [
    { title: "성과체계 연계", text: "전사 전략부터 조직성과와 개인 KPI까지 연결합니다. 부서 간 지표 위임과 성과 공유로 책임을 명확히 합니다.", icon: "performance-target" },
    { title: "업무효율·객관성", text: "지표 등록·승인·실적 산출을 일원화합니다. 달성률과 점수를 자동 계산하고 보정 이력을 관리합니다.", icon: "verified" },
    { title: "상시분석·의사결정", text: "목표 대비 실적과 부진 지표를 주기적으로 확인합니다. 조직·지표별 비교와 당월·누계 분석을 지원합니다.", icon: "analytics-review" }
  ] },
  takeaway: "목표·실적·평가·환류를 연결해 조직성과 관리의 실행력을 높입니다."
});
const Me = V.find((e) => e.id === "delivery-schedule");
Me.props.data.support = { variant: "rows", items: [
  { title: "착수 회의", text: "작업별 선행 조건과 책임자를 정합니다." },
  { title: "진척 점검", text: "예정일과 실제 완료일의 차이를 확인합니다." },
  { title: "일정 변경", text: "후속 작업의 영향과 조정 일자를 함께 기록합니다." }
] };
for (const e of [G, Me]) e.optional.push("하단 보조 영역(support): 카드 또는 번호 행 1–3개");
V.push(
  z("hierarchy-links", "계층 연결", "핵심 설명", "상하 연결", "상위 목표가 어느 조직과 개인의 목표로 이어지는지 보여줍니다.", "3–4층 · 층당 1–4개", ["계층", "노드", "연결"], ["입력한 연결만 표시합니다."], { ...C, kind: "hierarchy", title: "전사 목표에서 개인 목표까지", subtitle: "조직별 책임과 개인 목표의 연결 관계", layers: [
    { label: "전사", nodes: [{ id: "company", label: "서비스 품질 향상" }] },
    { label: "조직", nodes: [{ id: "ops", label: "운영 안정성" }, { id: "service", label: "이용자 지원" }] },
    { label: "개인", nodes: [{ id: "check", label: "예방 점검" }, { id: "recover", label: "복구 대응" }, { id: "help", label: "문의 처리" }] }
  ], connections: [{ from: "company", to: "ops", label: "" }, { from: "company", to: "service", label: "" }, { from: "ops", to: "check", label: "" }, { from: "ops", to: "recover", label: "" }, { from: "service", to: "help", label: "" }] }),
  z("role-screens", "역할별 화면", "핵심 설명", "역할 비교", "같은 업무에 참여하는 역할별 화면과 행동을 비교합니다.", "화면 2–3개", ["역할", "화면·대체 텍스트", "행동"], ["역할마다 실제로 수행하는 행동을 한 줄로 작성합니다."], { ...C, kind: "role-screens", title: "교육 신청에서 과정 운영까지", subtitle: "역할별 업무 화면 구성 예시", items: [
    { title: "직원", body: "과정을 선택해 교육을 신청합니다.", screen: { src: "/presentation/samples/employee.png", alt: "직원 교육 신청 목록" } },
    { title: "부서장", body: "부서원의 신청을 검토하고 승인합니다.", screen: { src: "/presentation/samples/manager.png", alt: "부서장 교육 승인함" } },
    { title: "인사담당자", body: "과정별 출석과 결과를 관리합니다.", screen: { src: "/presentation/samples/hr.png", alt: "인사담당자 과정 운영 목록" } }
  ] }),
  z("cycle-flow", "순환 흐름", "수행 방법", "반복", "마지막 결과가 다음 계획으로 돌아가는 업무를 설명합니다.", "4–5단계", ["단계명", "활동"], ["마지막 단계와 첫 단계의 관계를 확인합니다."], { ...C, kind: "cycle", cycleLabel: "교육 운영", title: "교육 결과를 다음 계획에 반영합니다", subtitle: "교육 운영과 개인 경력개발계획(CDP)의 순환", items: [
    { title: "교육계획", body: "역량 목표 설정", icon: "strategy" },
    { title: "운영", body: "교육 참여와 이수", icon: "training" },
    { title: "결과", body: "성과와 의견 수집", icon: "analytics-review" },
    { title: "승인", body: "결과 검토·확정", icon: "verified" },
    { title: "CDP 반영", body: "다음 계획에 연결", icon: "workflow-design" }
  ] })
);
var fe;
for (const e of V)
  ["diagram", "strategy", "comparison", "detailed", "chapter"].includes(e.renderer) && !["cover", "section"].includes(((fe = e.props.data) == null ? void 0 : fe.kind) ?? "") && e.optional.push("받침(support): 카드 또는 번호 행 최대 3개", "하단 띠(takeaway): 생략 가능");
const de = z("tiered-performance", "성과관리 4층 계층도", "핵심 설명", "상하 연결", "평가 단위와 관리 항목을 층별로 설명합니다.", "3–4층", ["계층명", "관리 항목", "연결"], ["한 줄로 이어지는 계층은 단으로 표시합니다."], { ...C, kind: "hierarchy", title: "성과관리 체계" });
V.push(de);
Object.assign(de.props.data, {
  title: "경영목표에서 개인평가까지 이어지는 네 단계",
  subtitle: "성과관리 체계의 평가 단위와 관리 항목",
  layers: [
    { label: "전사전략", nodes: [{ id: "strategy", label: "전략체계 · 전략과제", icon: "strategy" }] },
    { label: "정부경영평가", nodes: [{ id: "evaluation", label: "경영평가지표 · 실적 · 증빙", icon: "analytics-review" }] },
    { label: "내부 조직성과평가", nodes: [{ id: "org", label: "계량·비계량 지표 · 조직 KPI", icon: "organization" }] },
    { label: "개인평가", nodes: [{ id: "person", label: "성과 · 역량 · 다면평가", icon: "people" }] }
  ],
  connections: [{ from: "strategy", to: "evaluation", label: "" }, { from: "evaluation", to: "org", label: "" }, { from: "org", to: "person", label: "" }],
  takeaway: "목표는 아래로 배분하고, 개인과 조직의 실적은 상위 평가로 집계합니다."
});
de.props.source = "JDC 제안요약서 v1.1 · 4단계 성과관리 체계";
V.push(z("coverage-analysis", "요구사항 커버리지와 분석 활용", "근거 제시", "구성비와 활용", "업무별 기능 충족 비율과 데이터를 활용하는 방법을 한 장에 연결합니다.", "비율 행 1–3개 · 분석 항목 1–3개", ["분류", "업무별 비율", "분석 활용"], ["비율 합계는 행마다 100%입니다.", "추이선은 시점별 측정값이 있을 때 표시합니다."], {
  ...C,
  kind: "coverage",
  title: "SFR 요구사항 커버리지",
  section: "요구사항 대응 / 성과·인사평가",
  subtitle: "기능 충족 방식과 지표 데이터의 활용",
  coverage: { categories: ["기본기능 충족", "설정 변경", "맞춤 개발"], rows: [
    { label: "성과관리 (SFR-019~029)", values: [80, 15, 5] },
    { label: "인사평가 (SFR-007~013)", values: [75, 15, 10] }
  ], analysisTitle: "통계 분석 · 실적 예측 시뮬레이션" },
  items: [
    { title: "목표 대비 달성 예측", body: "실적 추이로 연말 달성률을 전망하고 미달 위험 지표를 확인합니다." },
    { title: "평가등급 분포 시뮬레이션", body: "평가 반영 비율과 등급 구간을 바꿔 결과 분포를 비교합니다." },
    { title: "통계 기반 의사결정 지원", body: "평가·교육·직무 데이터를 함께 분석해 경영 판단에 활용합니다." }
  ]
}));
V[V.length - 1].props.source = "JDC 제안요약서 v1.1 · SFR 요구사항 커버리지";
const wi = V.find((e) => e.id === "parallel-message-cards"), O = wi.props.data;
O.evidenceVariant = "illustrated-flow";
O.items.forEach((e, s) => {
  e.illustration = "/presentation/samples/work-" + ["collect", "align", "verify", "act"][s] + ".webp";
});
O.section = "추진 방향 / 자료 검증";
O.title = "원본 자료가 조치 계획이 되기까지";
O.subtitle = "검토 기록과 담당자를 남기는 네 가지 업무";
O.takeaway = "원본에서 검토 기록까지 연결해야 후속 조치의 근거를 찾을 수 있습니다.";
O.takeawayHighlight = "후속 조치의 근거";
const ki = {
  "section-cover-image": "coastal-walk",
  "chapter-divider": "sea-trail",
  "course-agenda": "village",
  "closing-promises": "evening",
  "scenic-cover": "sunset"
};
for (const e of V) {
  const s = ki[e.id];
  (s || !["section-cover", "detailed-cover", "detailed-section"].includes(e.id)) && (e.props.background = `/presentation/samples/jeju-${s ?? "ridge"}.webp`), e.props["data-proposal-family"] = e.group;
}
V.unshift(...gi);
V.filter((e) => !["detailed-cover", "detailed-section"].includes(e.id));
const xi = ["src"], $i = { class: "pl-heading" }, Ai = { "data-fit": "" }, Li = { "data-fit": "" }, Hi = {
  class: "pl-subtitle",
  "data-fit": ""
}, Mi = { class: "pl-cover-emphasis" }, Vi = { class: "pl-body" }, Zi = {
  key: 0,
  class: "pl-chapter",
  "data-fit": ""
}, Ii = {
  key: 1,
  class: "pl-cover-line"
}, Bi = {
  key: 7,
  class: "pl-architecture"
}, zi = {
  class: "pl-edges",
  viewBox: "0 0 944 376",
  role: "img",
  "aria-label": "계층 간 연결 관계"
}, Ci = ["id"], Si = ["d", "marker-end"], Ei = ["x", "y"], qi = ["data-level"], Di = { "data-fit": "" }, Pi = { "data-fit": "" }, Fi = {
  key: 0,
  class: "screen-fit"
}, ji = { class: "screen-image" }, Oi = ["src", "alt"], Ti = {
  key: 1,
  class: "pl-screen-placeholder"
}, Ri = { "data-fit": "" }, Ni = { "data-fit": "" }, Ji = { class: "pl-index" }, Ki = { "data-fit": "" }, Ui = { "data-fit": "" }, Gi = {
  key: 1,
  class: "pl-evidence",
  "data-fit": ""
}, Wi = {
  key: 0,
  class: "support-index"
}, Xi = {
  key: 2,
  class: "pl-takeaway",
  "data-fit": ""
}, Yi = { class: "pl-takeaway-emphasis" }, _i = { class: "pl-footer" }, Qi = /* @__PURE__ */ S({
  __name: "ProposalDiagramSlide",
  props: {
    data: {},
    iconStyle: { default: "illustrated" },
    background: { default: "/presentation/illustrated/jeju-background.png" },
    source: { default: W },
    page: { default: 1 }
  },
  setup(e) {
    const s = e;
    Ce(le, $(() => s.iconStyle)), Se(() => He(s.data));
    const r = we().replace(/[^a-zA-Z0-9_-]/g, "") + "arrow", d = $(() => ["cover", "section"].includes(s.data.kind)), i = $(() => {
      const { kind: f, subtitle: w, subtitleHighlight: L } = s.data;
      if (f !== "cover" || !L) return null;
      const B = w.indexOf(L);
      return B < 0 ? null : { before: w.slice(0, B), phrase: L, after: w.slice(B + L.length) };
    }), c = $(() => {
      const { kind: f, takeaway: w, laneTakeawayHighlights: L } = s.data, B = f === "architecture" ? L : void 0;
      if (!B || !w) return [];
      const q = [], j = B.map((k, D) => ({
        text: k,
        column: D,
        start: w.indexOf(k)
      })).filter((k) => k.text && k.start >= 0).sort((k, D) => k.start - D.start);
      let b = 0;
      for (const k of j)
        k.start < b || (q.push({ text: w.slice(b, k.start) }, k), b = k.start + k.text.length);
      return q.length && q.push({ text: w.slice(b) }), q;
    }), h = ["var(--ds-blue600)", "var(--ds-teal700,#007580)", "var(--ds-navy700)", "var(--ds-orange700)"], o = $(() => {
      var w, L, B, q, j;
      const f = /* @__PURE__ */ new Map();
      (L = (w = s.data.layers) == null ? void 0 : w[1]) == null || L.nodes.forEach((b, k) => f.set(b.id, k));
      for (const b of ((q = (B = s.data.layers) == null ? void 0 : B[2]) == null ? void 0 : q.nodes) ?? []) {
        const k = (s.data.connections ?? []).filter((Y) => Y.to === b.id), D = new Set(k.map((Y) => f.get(Y.from))), ue = f.get((j = k[0]) == null ? void 0 : j.from);
        D.size === 1 && ue !== void 0 && f.set(b.id, ue);
      }
      return f;
    }), u = { "legacy-server": "server", people: "users", staffing: "user", organization: "network", "performance-target": "target", integration: "link", "data-migration": "database", deliverable: "file-text", "converted-data": "database" }, p = (f) => {
      const w = s.data.layers.findIndex((B) => B.nodes.some((q) => q.id === f)), L = s.data.layers[w].nodes;
      return { x: 148 + (L.findIndex((B) => B.id === f) + 0.5) * 796 / L.length, y: w * 132 };
    }, g = $(() => (s.data.connections ?? []).map((f) => ({ ...f, a: p(f.from), b: p(f.to), lane: o.value.get(f.from) ?? o.value.get(f.to) ?? 0 })));
    return (f, w) => {
      var L, B, q, j;
      return t(), l("section", {
        class: Z(["pl-slide", ["pl-kind-" + e.data.kind, { "pl-dark": d.value, "pl-composed": (L = e.data.support) == null ? void 0 : L.items.length }]]),
        style: x(P(Oe))
      }, [
        e.background ? (t(), l("img", {
          key: 0,
          class: "pl-background",
          src: P(R)(e.background),
          alt: ""
        }, null, 8, xi)) : y("", !0),
        w[3] || (w[3] = a("div", { class: "pl-wash" }, null, -1)),
        a("header", $i, [
          a("p", Ai, n(e.data.section), 1),
          a("h1", Li, [
            e.data.kind === "cover" && e.data.coverEmphasis ? (t(), H(K, {
              key: 0,
              text: e.data.title,
              highlight: e.data.coverEmphasis,
              tone: "bold"
            }, null, 8, ["text", "highlight"])) : (t(), l(m, { key: 1 }, [
              A(n(e.data.title), 1)
            ], 64))
          ]),
          a("p", Hi, [
            i.value ? (t(), l(m, { key: 0 }, [
              A(n(i.value.before), 1),
              a("strong", Mi, n(i.value.phrase), 1),
              A(n(i.value.after), 1)
            ], 64)) : (t(), l(m, { key: 1 }, [
              A(n(e.data.subtitle), 1)
            ], 64))
          ])
        ]),
        a("main", Vi, [
          e.data.kind === "section" ? (t(), l("div", Zi, n(e.data.number), 1)) : e.data.kind === "cover" ? (t(), l("div", Ii, n(e.data.takeaway), 1)) : e.data.kind === "process" ? (t(), H(Ta, {
            key: 2,
            items: e.data.items,
            variant: e.data.processVariant,
            "highlight-last": e.data.highlightLast,
            "output-label": e.data.outputLabel,
            "reverse-label": e.data.reverseLabel
          }, null, 8, ["items", "variant", "highlight-last", "output-label", "reverse-label"])) : e.data.kind === "evidence" ? (t(), H(ol, {
            key: 3,
            "illustrated-flow": e.data.evidenceVariant === "illustrated-flow",
            compact: !!((B = e.data.support) != null && B.items.length),
            items: e.data.items,
            "criteria-label": e.data.criteriaLabel
          }, null, 8, ["illustrated-flow", "compact", "items", "criteria-label"])) : e.data.kind === "metrics" ? (t(), H(kl, {
            key: 4,
            items: e.data.items,
            variant: e.data.metricVariant,
            "primary-index": e.data.primaryMetricIndex,
            accent: e.data.emphasisColor
          }, null, 8, ["items", "variant", "primary-index", "accent"])) : e.data.kind === "coverage" && e.data.coverage ? (t(), H(Vt, {
            key: 5,
            coverage: e.data.coverage,
            items: e.data.items
          }, null, 8, ["coverage", "items"])) : ["hierarchy", "role-screens", "cycle"].includes(e.data.kind) ? (t(), H(Jt, {
            key: 6,
            data: e.data
          }, null, 8, ["data"])) : e.data.kind === "architecture" ? (t(), l("div", Bi, [
            (t(), l("svg", zi, [
              a("defs", null, [
                (t(), l(m, null, v(h, (b, k) => a("marker", {
                  key: k,
                  id: r + k,
                  style: x({ color: b }),
                  viewBox: "0 0 10 10",
                  refX: "8",
                  refY: "5",
                  markerWidth: "6",
                  markerHeight: "6",
                  orient: "auto-start-reverse"
                }, [...w[0] || (w[0] = [
                  a("path", {
                    d: "M0 0 L10 5 L0 10Z",
                    fill: "currentColor"
                  }, null, -1)
                ])], 12, Ci)), 64))
              ]),
              (t(!0), l(m, null, v(g.value, (b, k) => (t(), l("g", { key: k }, [
                a("path", {
                  d: `M ${b.a.x} ${b.a.y + 80} L ${b.a.x} ${b.a.y + 106} L ${b.b.x} ${b.a.y + 106} L ${b.b.x} ${b.b.y - 4}`,
                  style: x({ stroke: h[b.lane] }),
                  "marker-end": `url(#${r}${b.lane})`
                }, null, 12, Si),
                a("text", {
                  x: (b.a.x + b.b.x) / 2 + 8,
                  y: b.a.y + 111
                }, n(b.label), 9, Ei)
              ]))), 128))
            ])),
            (t(!0), l(m, null, v(e.data.layers, (b, k) => (t(), l("div", {
              key: b.label,
              class: "pl-layer",
              "data-level": k
            }, [
              a("h2", Di, n(b.label === "data" ? "데이터" : b.label), 1),
              a("div", {
                class: "pl-nodes",
                style: x({ gridTemplateColumns: `repeat(${b.nodes.length},1fr)` })
              }, [
                (t(!0), l(m, null, v(b.nodes, (D) => (t(), l("article", {
                  key: D.id,
                  style: x({ "--lane": h[o.value.get(D.id) ?? -1] || "var(--ds-navy700)" })
                }, [
                  D.lineIcon || D.icon ? (t(), H(Fe, {
                    key: 0,
                    name: D.lineIcon || u[D.icon || ""] || "layers",
                    size: 40,
                    "stroke-width": 1.7,
                    "aria-hidden": "true"
                  }, null, 8, ["name"])) : y("", !0),
                  a("strong", Pi, n(D.label), 1)
                ], 4))), 128))
              ], 4)
            ], 8, qi))), 128))
          ])) : e.data.kind === "timeline" ? (t(), H(Il, {
            key: 8,
            months: e.data.months,
            tracks: e.data.tracks
          }, null, 8, ["months", "tracks"])) : e.data.kind === "organization" ? (t(), H(Tl, {
            key: 9,
            items: e.data.items
          }, null, 8, ["items"])) : e.data.kind === "trace" ? (t(), H(ca, {
            key: 10,
            rows: e.data.items,
            headers: e.data.headers,
            variant: e.data.traceVariant,
            accent: e.data.emphasisColor
          }, null, 8, ["rows", "headers", "variant", "accent"])) : e.data.kind === "table" ? (t(), H(ti, {
            key: 11,
            items: e.data.items,
            headers: e.data.headers,
            subtitles: e.data.optionSubtitles,
            visuals: e.data.optionVisuals
          }, null, 8, ["items", "headers", "subtitles", "visuals"])) : e.data.kind === "risk" ? (t(), H(hi, {
            key: 12,
            items: e.data.items,
            headers: e.data.headers
          }, null, 8, ["items", "headers"])) : e.data.kind === "screen" ? (t(), l("div", {
            key: 13,
            class: Z(["pl-screen", { dense: e.data.items.length > 3 }])
          }, [
            a("figure", null, [
              e.data.screen ? (t(), l("div", Fi, [
                a("div", ji, [
                  a("img", {
                    src: P(R)(e.data.screen.src),
                    alt: e.data.screen.alt
                  }, null, 8, Oi),
                  (t(!0), l(m, null, v(e.data.items, (b, k) => (t(), l(m, { key: k }, [
                    b.point ? (t(), l("b", {
                      key: 0,
                      class: "screen-pin",
                      style: x({ left: `clamp(13px,${b.point.x}%,calc(100% - 13px))`, top: `clamp(13px,${b.point.y}%,calc(100% - 13px))` })
                    }, n(k + 1), 5)) : y("", !0)
                  ], 64))), 128))
                ])
              ])) : (t(), l("div", Ti, [
                M(I, {
                  name: "legacy-server",
                  size: 140
                }),
                w[1] || (w[1] = a("strong", null, "화면 이미지 영역", -1)),
                w[2] || (w[2] = a("p", null, "실제 서비스 화면으로 교체", -1))
              ])),
              a("figcaption", null, n(((q = e.data.screen) == null ? void 0 : q.alt) || "화면 미등록 · 설명용 자리 표시"), 1)
            ]),
            a("ol", null, [
              (t(!0), l(m, null, v(e.data.items, (b, k) => (t(), l("li", { key: k }, [
                a("span", null, n(String(k + 1).padStart(2, "0")), 1),
                a("h2", Ri, [
                  A(n(b.title), 1),
                  M(F, {
                    text: b.badge
                  }, null, 8, ["text"])
                ]),
                a("p", Ni, n(b.body), 1)
              ]))), 128))
            ])
          ], 2)) : (t(), l("div", {
            key: 14,
            class: Z(["pl-cards", { dense: e.data.items.length > 3 }]),
            style: x({ gridTemplateColumns: `repeat(${e.data.items.length > 3 ? Math.ceil(e.data.items.length / 2) : e.data.items.length},minmax(0,1fr))` })
          }, [
            (t(!0), l(m, null, v(e.data.items, (b, k) => (t(), l("article", {
              key: k,
              class: "pl-panel"
            }, [
              a("span", Ji, n(String(k + 1).padStart(2, "0")), 1),
              b.icon ? (t(), H(I, {
                key: 0,
                name: b.icon,
                size: 132
              }, null, 8, ["name"])) : y("", !0),
              a("h2", Ki, [
                A(n(b.title), 1),
                M(F, {
                  text: b.badge
                }, null, 8, ["text"])
              ]),
              a("p", Ui, n(b.body), 1),
              b.detail ? (t(), l("strong", Gi, n(b.detail), 1)) : y("", !0)
            ]))), 128))
          ], 6))
        ]),
        (j = e.data.support) != null && j.items.length ? (t(), l("ol", {
          key: 1,
          class: Z(["pl-support", e.data.support.variant]),
          "aria-label": "보조 설명"
        }, [
          (t(!0), l(m, null, v(e.data.support.items, (b, k) => (t(), l("li", { key: k }, [
            e.data.support.variant === "rows" ? (t(), l("span", Wi, n(String(k + 1).padStart(2, "0")), 1)) : y("", !0),
            b.icon && e.data.support.variant === "cards" ? (t(), H(I, {
              key: 1,
              name: b.icon,
              size: 46
            }, null, 8, ["name"])) : y("", !0),
            a("strong", null, n(b.title), 1),
            a("span", null, [
              M(K, {
                text: b.text,
                highlight: b.highlight,
                tone: "bold"
              }, null, 8, ["text", "highlight"])
            ])
          ]))), 128))
        ], 2)) : y("", !0),
        e.data.takeaway && !d.value ? (t(), l("aside", Xi, [
          c.value.length ? (t(!0), l(m, { key: 0 }, v(c.value, (b, k) => (t(), l(m, { key: k }, [
            b.column !== void 0 ? (t(), l("strong", {
              key: 0,
              style: x({ color: h[b.column] })
            }, n(b.text), 5)) : (t(), l(m, { key: 1 }, [
              A(n(b.text), 1)
            ], 64))
          ], 64))), 128)) : e.data.takeawayHighlight && e.data.takeaway.includes(e.data.takeawayHighlight) ? (t(), l(m, { key: 1 }, [
            A(n(e.data.takeaway.slice(0, e.data.takeaway.indexOf(e.data.takeawayHighlight))), 1),
            a("strong", Yi, n(e.data.takeawayHighlight), 1),
            A(n(e.data.takeaway.slice(e.data.takeaway.indexOf(e.data.takeawayHighlight) + e.data.takeawayHighlight.length)), 1)
          ], 64)) : (t(), l(m, { key: 2 }, [
            A(n(e.data.takeaway), 1)
          ], 64))
        ])) : y("", !0),
        a("footer", _i, [
          a("span", null, n(e.source), 1),
          a("span", null, n(String(e.page).padStart(2, "0")), 1)
        ])
      ], 6);
    };
  }
}), es = /* @__PURE__ */ E(Qi, [["__scopeId", "data-v-0a3b0136"]]), ts = 1, T = X.canvas, as = se.map((e) => e.id), me = { path: "source", label: "출처 문구", type: "text", maxLength: 130, hint: "근거 문서·페이지. 비우면 출처를 표시하지 않습니다." }, ye = (e = 30) => [
  { path: "data.section", label: "상단 라벨", type: "text", maxLength: e, hint: "장 번호 / 장 이름" },
  { path: "data.title", label: "제목", type: "text", required: !0, maxLength: 48 },
  { path: "data.subtitle", label: "부제", type: "text", maxLength: 60 },
  { path: "data.takeaway", label: "하단 핵심 문장", type: "text", maxLength: 45 },
  { path: "data.takeawayHighlight", label: "하단 강조 구절", type: "text", maxLength: 20, hint: "하단 핵심 문장 안에 그대로 들어 있는 구절" }
], ls = (e) => {
  const s = V.find((r) => r.id === e);
  if (!s) throw new Error(`레이아웃을 찾을 수 없습니다: ${e}`);
  return s;
}, Q = (e, s) => {
  const r = ls(e);
  return { id: r.id, name: r.name, group: r.group, relation: r.relation, purpose: r.purpose, capacity: r.capacity, rules: r.rules, renderer: r.renderer, canvas: { width: T.width, height: r.height }, schemaVersion: ts, fields: s, sample: structuredClone(r.props) };
}, is = [
  Q("section-cover", [
    { path: "chapters", label: "발표 목차", type: "list", required: !0, minItems: 3, maxItems: 7, hint: "덱의 대목차에서 자동으로 채웁니다.", fields: [{ path: "id", label: "장 ID", type: "text", required: !0 }, { path: "title", label: "장 이름", type: "text", required: !0, maxLength: 14 }] },
    { path: "activeId", label: "현재 장 ID", type: "text", required: !0 },
    { path: "title", label: "핵심 문구", type: "text", required: !0, maxLength: 24 },
    { path: "emphasis", label: "강조 문구", type: "text", maxLength: 24 },
    { path: "description", label: "설명", type: "textarea", maxLength: 70, hint: "두 줄 이내" },
    { path: "footer", label: "하단 문구", type: "text", maxLength: 40 }
  ]),
  Q("parallel-message-cards", [
    ...ye(),
    { path: "data.criteriaLabel", label: "하단 라벨", type: "text", maxLength: 10 },
    { path: "data.items", label: "항목", type: "list", required: !0, minItems: 2, maxItems: 6, fields: [
      { path: "title", label: "항목명", type: "text", required: !0, maxLength: 20 },
      { path: "badge", label: "구분 표시", type: "text" },
      { path: "category", label: "분류", type: "text", maxLength: 10 },
      { path: "detail", label: "핵심 문구", type: "textarea", maxLength: 35, hint: "두 줄 이내" },
      { path: "body", label: "설명", type: "textarea", required: !0, maxLength: 60 },
      { path: "phrases", label: "세부 구절", type: "list", maxItems: 4, hint: "문자열 목록" },
      { path: "highlight", label: "강조 구절", type: "text" },
      { path: "footerLabel", label: "하단 라벨", type: "text" },
      { path: "outcome", label: "하단 문구", type: "text", maxLength: 20 },
      { path: "icon", label: "아이콘", type: "icon" }
    ] },
    me
  ]),
  Q("focus-process", [
    ...ye(),
    { path: "data.highlightLast", label: "마지막 단계 강조", type: "boolean", hint: "마지막 단계가 실제 최종 판단·승인일 때만" },
    { path: "data.items", label: "단계", type: "list", required: !0, minItems: 3, maxItems: 4, fields: [
      { path: "title", label: "단계명", type: "text", required: !0, maxLength: 20 },
      { path: "badge", label: "구분 표시", type: "text" },
      { path: "stageLabel", label: "단계 라벨", type: "text", maxLength: 12 },
      { path: "body", label: "본문", type: "textarea", required: !0, maxLength: 60 },
      { path: "detail", label: "산출물", type: "text", maxLength: 35 },
      { path: "icon", label: "아이콘", type: "icon" }
    ] },
    me
  ])
], ss = {
  "parallel-message-cards": { data: { kind: "evidence" } },
  "focus-process": { data: { kind: "process", processVariant: "cards" } }
};
function Ve(e, s) {
  const r = JSON.parse(JSON.stringify(s)), d = ss[e];
  return d != null && d.data && (r.data = { ...r.data ?? {}, ...d.data }), r;
}
const Ze = Object.fromEntries(is.map((e) => [e.id, e]));
function ns(e, s) {
  return s.split(".").reduce((r, d) => r == null ? void 0 : r[d], e);
}
function Ie(e, s, r, d) {
  for (const i of e) {
    const c = ns(s, i.path), h = r + i.label;
    if (i.type === "list") {
      const o = Array.isArray(c) ? c : [];
      if (i.required && !o.length) {
        d.push(`${h}이(가) 필요합니다.`);
        continue;
      }
      (i.minItems != null && o.length < i.minItems || i.maxItems != null && o.length > i.maxItems) && d.push(`${h}은(는) ${i.minItems ?? 0}–${i.maxItems ?? "∞"}개가 필요합니다. 현재 ${o.length}개`), o.forEach((u, p) => Ie(i.fields ?? [], u, `${h} ${p + 1} · `, d));
      continue;
    }
    if (i.type === "boolean") {
      c != null && typeof c != "boolean" && d.push(`${h} 값이 올바르지 않습니다.`);
      continue;
    }
    if (c == null || c === "") {
      i.required && d.push(`${h}을(를) 입력하세요.`);
      continue;
    }
    if (typeof c != "string") {
      d.push(`${h}은(는) 문자열이어야 합니다.`);
      continue;
    }
    i.required && !c.trim() && d.push(`${h}을(를) 입력하세요.`), i.maxLength && c.length > i.maxLength && d.push(`${h}은(는) ${i.maxLength}자 이내로 작성하세요. 현재 ${c.length}자`), i.type === "icon" && !as.includes(c) && d.push(`${h}: 등록되지 않은 아이콘입니다 (${c}).`);
  }
}
function os(e, s) {
  var i;
  const r = Ze[e];
  if (!r) return [`지원하지 않는 레이아웃입니다: ${e}`];
  if (!s || typeof s != "object") return ["장표 내용이 없습니다."];
  const d = [];
  if (s = Ve(e, s), Ie(r.fields, s, "", d), r.id === "section-cover") {
    const c = s;
    (i = c.chapters) != null && i.length && !c.chapters.some((h) => h.id === c.activeId) && d.push("현재 장 ID가 발표 목차에 없습니다.");
  }
  if (r.renderer === "diagram" && !d.length)
    try {
      He(s.data);
    } catch (c) {
      d.push(c instanceof Error ? c.message : String(c));
    }
  return d;
}
const rs = ["data-layout"], cs = {
  key: 1,
  class: "presentation-slide-issues",
  role: "alert"
}, ds = /* @__PURE__ */ S({
  __name: "PresentationSlide",
  props: {
    layoutId: {},
    content: {},
    accentColor: {},
    page: { default: 1 },
    interactive: { type: Boolean, default: !0 }
  },
  setup(e) {
    const s = e, r = $(() => /^#[0-9a-f]{6}$/i.test(s.accentColor ?? "") ? s.accentColor : void 0), d = { "section-cover": tt, diagram: es }, i = $(() => Ze[s.layoutId]), c = $(() => os(s.layoutId, s.content)), h = $(() => i.value ? d[i.value.renderer] : void 0), o = $(() => {
      var w;
      return ((w = i.value) == null ? void 0 : w.canvas.height) ?? T.height;
    }), u = $(() => {
      var L;
      const w = Ve(s.layoutId, s.content);
      return ((L = i.value) == null ? void 0 : L.renderer) === "diagram" ? { source: "", ...w, page: s.page } : { ...w, height: o.value };
    }), p = ee(), g = ee(T.width);
    let f;
    return Ee(() => {
      f = new ResizeObserver(([w]) => {
        g.value = w.contentRect.width;
      }), p.value && f.observe(p.value);
    }), qe(() => f == null ? void 0 : f.disconnect()), (w, L) => {
      var B;
      return t(), l("div", {
        ref_key: "host",
        ref: p,
        class: "presentation-slide",
        style: x({ "--presentation-accent": r.value, "--cover-gradient-mid": r.value ? "color-mix(in srgb, var(--presentation-accent), #031328 55%)" : void 0, aspectRatio: `${P(T).width}/${o.value}` }),
        "data-layout": e.layoutId
      }, [
        h.value && !c.value.length ? (t(), l("div", {
          key: 0,
          class: Z(["presentation-slide-canvas", { "is-static": !e.interactive }]),
          style: x({ width: `${P(T).width}px`, height: `${o.value}px`, transform: `scale(${g.value / P(T).width})` })
        }, [
          (t(), H(De(h.value), Pe(u.value, {
            "data-proposal-family": (B = i.value) == null ? void 0 : B.group
          }), null, 16, ["data-proposal-family"]))
        ], 6)) : (t(), l("div", cs, [
          L[0] || (L[0] = a("strong", null, "장표를 그릴 수 없습니다", -1)),
          a("ul", null, [
            (t(!0), l(m, null, v(c.value, (q) => (t(), l("li", { key: q }, n(q), 1))), 128))
          ])
        ]))
      ], 12, rs);
    };
  }
}), gs = /* @__PURE__ */ E(ds, [["__scopeId", "data-v-60b27b5a"]]);
export {
  ts as PRESENTATION_SCHEMA_VERSION,
  gs as PresentationSlide,
  os as checkSlideContent,
  ns as getPath,
  se as illustrationAssets,
  as as illustrationIds,
  R as presentationAssetUrl,
  T as presentationCanvas,
  Ze as presentationLayoutById,
  is as presentationLayouts,
  ps as setPresentationAssetBase,
  Ve as withFixedContent
};
