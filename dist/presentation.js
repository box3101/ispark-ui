import { defineComponent as S, computed as $, ref as ee, watch as Ae, openBlock as t, createElementBlock as l, normalizeStyle as x, normalizeClass as I, unref as F, createCommentVNode as b, createElementVNode as a, toDisplayString as n, createTextVNode as A, Fragment as p, renderList as f, inject as ue, createVNode as M, useId as he, createBlock as H, createStaticVNode as Le, provide as He, watchEffect as Me, onMounted as Ve, onBeforeUnmount as Ie, resolveDynamicComponent as Ze, mergeProps as Be } from "vue";
import { _ as z, U as Ce } from "./UiIcon-DHbhOFWZ.js";
let ge;
function ls(e) {
  ge = e;
}
function R(e, s = ge ?? "/") {
  return e.startsWith("/presentation/") ? `${s.replace(/\/$/, "")}/${e.slice(1)}` : e;
}
const Ee = {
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
}, Y = {
  canvas: { width: 1040, height: 720 },
  type: { display: 56, title: 40, result: 26, heading: 26, body: 24, supporting: 20, label: 18, source: 12, step: 32, metric: 48, detail: 16, micro: 14 },
  colors: Ee.colors
}, Se = {
  ...Object.fromEntries(Object.entries(Y.colors).map(([e, s]) => [`--ds-${e}`, s])),
  ...Object.fromEntries(Object.entries(Y.type).map(([e, s]) => [`--ds-${e}`, `${s}px`]))
}, ze = ["src"], qe = {
  key: 1,
  class: "image-shade"
}, De = {
  key: 2,
  class: "geometry",
  "aria-hidden": "true"
}, Fe = {
  key: 3,
  class: "watermark",
  "aria-hidden": "true"
}, Pe = { "data-fit": "" }, je = { key: 0 }, Te = {
  key: 0,
  class: "description",
  "data-fit": ""
}, Oe = {
  key: 4,
  class: "chapter-progress",
  "aria-label": "발표 목차와 현재 장"
}, Re = ["aria-current"], Ne = { class: "node" }, Ue = { key: 0 }, Ge = { class: "chapter-name" }, Je = /* @__PURE__ */ S({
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
    height: { default: Y.canvas.height }
  },
  setup(e) {
    const s = e, r = $(() => Math.max(0, s.chapters.findIndex((h) => h.id === s.activeId))), d = $(() => String(r.value + 1).padStart(2, "0")), i = ee(!1);
    Ae(() => s.background, () => {
      i.value = !1;
    });
    const c = $(() => !!s.background && !i.value);
    return (h, o) => {
      var u;
      return t(), l("section", {
        class: I(["section-cover", { "has-image": c.value }]),
        style: x({ height: `${e.height}px`, "--cover-main-top": `${Math.round(e.height * 166 / 585)}px` }),
        "aria-label": "장별 표지"
      }, [
        c.value ? (t(), l("img", {
          key: 0,
          class: "background",
          src: F(R)(e.background),
          style: x({ objectPosition: e.backgroundPosition }),
          alt: "",
          onError: o[0] || (o[0] = (g) => i.value = !0)
        }, null, 44, ze)) : b("", !0),
        c.value ? (t(), l("div", qe)) : (t(), l("div", De, [...o[1] || (o[1] = [
          a("span", null, null, -1),
          a("span", null, null, -1),
          a("span", null, null, -1)
        ])])),
        c.value ? b("", !0) : (t(), l("span", Fe, n(d.value), 1)),
        a("header", null, [
          a("p", null, n(e.eyebrow) + " " + n(d.value), 1),
          a("h2", null, n((u = e.chapters[r.value]) == null ? void 0 : u.title), 1)
        ]),
        a("main", null, [
          a("h1", Pe, [
            A(n(e.title), 1),
            e.emphasis ? (t(), l("span", je, n(e.emphasis), 1)) : b("", !0)
          ]),
          e.description ? (t(), l("p", Te, n(e.description), 1)) : b("", !0)
        ]),
        e.chapters.length ? (t(), l("ol", Oe, [
          (t(!0), l(p, null, f(e.chapters, (g, y) => (t(), l("li", {
            key: g.id,
            class: I({ active: y === r.value, complete: y < r.value }),
            "aria-current": y === r.value ? "step" : void 0
          }, [
            o[2] || (o[2] = a("span", {
              class: "connector",
              "aria-hidden": "true"
            }, null, -1)),
            a("span", Ne, [
              y === r.value ? (t(), l("span", Ue, n(d.value), 1)) : b("", !0)
            ]),
            a("span", Ge, n(g.title), 1)
          ], 10, Re))), 128))
        ])) : b("", !0),
        a("footer", null, [
          a("span", null, n(e.footer), 1),
          a("span", null, n(d.value), 1)
        ])
      ], 6);
    };
  }
}), Ke = /* @__PURE__ */ z(Je, [["__scopeId", "data-v-5977a808"]]), ae = [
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
  { key: "operations-handover", label: "운영 인수인계", glyph: "handshake", tone: "blue", terms: ["운영", "인수인계", "이관", "운영 전환"] }
], te = Object.fromEntries(ae.map((e) => [e.key, e]));
Object.fromEntries(
  ae.filter((e) => e.was).map((e) => [e.was, e.key])
);
const Xe = {
  "arrow-right": { viewBox: "0 0 256 256", paths: [
    "M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"
  ] },
  "arrows-clockwise": { viewBox: "0 0 256 256", paths: [
    "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"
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
  "flow-arrow": { viewBox: "0 0 256 256", paths: [
    "M245.66,85.66l-32,32a8,8,0,0,1-11.32-11.32L220.69,88H208c-38.67,0-46.59,19-56.62,43.08C141.05,155.88,129.33,184,80,184H79a32,32,0,1,1,0-16h1c38.67,0,46.59-19,56.62-43.08C147,100.12,158.67,72,208,72h12.69L202.34,53.66a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,245.66,85.66Z"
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
  heartbeat: { viewBox: "0 0 256 256", paths: [
    "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0c-3.35-1.8-63.55-34.69-92.68-80.89A4,4,0,0,1,34.92,144H72a8,8,0,0,0,6.66-3.56l9.34-14,25.34,38a8,8,0,0,0,9.16,3.16,8.23,8.23,0,0,0,4.28-3.34L140.28,144H160a8,8,0,0,0,8-8.53,8.18,8.18,0,0,0-8.25-7.47H136a8,8,0,0,0-6.66,3.56l-9.34,14-25.34-38a8,8,0,0,0-9.17-3.16,8.25,8.25,0,0,0-4.27,3.34L67.72,128H23.53a4,4,0,0,1-3.83-2.81A76.93,76.93,0,0,1,16,102,62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"
  ] },
  "identification-badge": { viewBox: "0 0 256 256", paths: [
    "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM96,48h64a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16Zm84.81,150.4a8,8,0,0,1-11.21-1.6,52,52,0,0,0-83.2,0,8,8,0,1,1-12.8-9.6A67.88,67.88,0,0,1,101,165.51a40,40,0,1,1,53.94,0A67.88,67.88,0,0,1,182.4,187.2,8,8,0,0,1,180.81,198.4ZM152,136a24,24,0,1,1-24-24A24,24,0,0,1,152,136Z"
  ] },
  lightbulb: { viewBox: "0 0 256 256", paths: [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"
  ] },
  "lock-key": { viewBox: "0 0 256 256", paths: [
    "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm-72,78.63V184a8,8,0,0,1-16,0V158.63a24,24,0,1,1,16,0ZM160,80H96V56a32,32,0,0,1,64,0Z"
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
  "test-tube": { viewBox: "0 0 256 256", paths: [
    "M237.66,86.34l-60-60a8,8,0,0,0-11.32,0L37.11,155.57a44.77,44.77,0,0,0,63.32,63.32L212.32,107l22.21-7.4a8,8,0,0,0,3.13-13.25Zm-32.19,6.07a8,8,0,0,0-3.13,1.93l-39.57,39.57c-8.47,2.9-21.75,4-39.07-5-10.6-5.54-20.18-8-28.56-8.73L172,43.31,217.19,88.5Z"
  ] },
  "tree-structure": { viewBox: "0 0 256 256", paths: [
    "M144,96V80H128a8,8,0,0,0-8,8v80a8,8,0,0,0,8,8h16V160a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16v48a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V192H128a24,24,0,0,1-24-24V136H72v8a16,16,0,0,1-16,16H24A16,16,0,0,1,8,144V112A16,16,0,0,1,24,96H56a16,16,0,0,1,16,16v8h32V88a24,24,0,0,1,24-24h16V48a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16V96a16,16,0,0,1-16,16H160A16,16,0,0,1,144,96Z"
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
}, Ye = ["viewBox", "width", "height"], We = ["d"], Qe = ["title"], _e = ["viewBox", "width", "height"], et = ["d"], tt = /* @__PURE__ */ S({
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
      const o = Xe[r.value.glyph];
      return o || console.warn(`[ProposalIcon] Missing glyph: "${r.value.glyph}" — npm run build:proposal-icons`), o ?? null;
    }), i = $(() => {
      var o;
      return s.tone ?? ((o = r.value) == null ? void 0 : o.tone) ?? "blue";
    }), c = { hero: 0.46, path: 0.48, inline: 1 }, h = $(() => Math.round(s.size * c[s.variant]));
    return (o, u) => {
      var g;
      return d.value && e.variant === "inline" ? (t(), l("svg", {
        key: 0,
        class: "proposal-glyph",
        viewBox: d.value.viewBox,
        width: h.value,
        height: h.value,
        focusable: "false",
        "aria-hidden": "true"
      }, [
        (t(!0), l(p, null, f(d.value.paths, (y, v) => (t(), l("path", {
          key: v,
          d: y,
          fill: "currentColor"
        }, null, 8, We))), 128))
      ], 8, Ye)) : d.value ? (t(), l("span", {
        key: 1,
        class: I(["proposal-icon", [`variant-${e.variant}`, `tone-${i.value}`]]),
        style: x({ "--badge-size": e.size + "px" }),
        title: (g = r.value) == null ? void 0 : g.label
      }, [
        (t(), l("svg", {
          viewBox: d.value.viewBox,
          width: h.value,
          height: h.value,
          focusable: "false",
          "aria-hidden": "true"
        }, [
          (t(!0), l(p, null, f(d.value.paths, (y, v) => (t(), l("path", {
            key: v,
            d: y,
            fill: "currentColor"
          }, null, 8, et))), 128))
        ], 8, _e))
      ], 14, Qe)) : b("", !0);
    };
  }
}), at = /* @__PURE__ */ z(tt, [["__scopeId", "data-v-39614e9c"]]), le = Symbol("presentation-illustration-style"), lt = ["people", "quality", "schedule", "verified", "next", "converted-data", "understanding", "strategy", "organization", "staffing", "risk", "security", "training", "deliverable", "stabilization", "maintenance", "integration", "infrastructure", "testing", "requirements-traceability", "evaluation-criteria", "budget-cost", "data-quality", "user-experience", "ai-assistant", "knowledge-search", "operations-handover"], ye = [
  { id: "legacy-server", label: "노후 시스템 · 이력", concept: "platform", tags: ["서버", "시스템", "레거시", "이력"], file: "legacy-server.png" },
  { id: "system-blocks", label: "제도 · 시스템 구현", concept: "mapping", tags: ["제도", "설계", "블록", "문서"], file: "system-blocks.png" },
  { id: "analytics-review", label: "성과 분석 · 검토", concept: "performance", tags: ["성과", "차트", "분석", "검토"], file: "analytics-review.png" },
  { id: "data-migration", label: "데이터 이관", concept: "data-migration", tags: ["데이터", "이관", "통합", "저장"], file: "data-migration.png" },
  { id: "workflow-design", label: "업무 · 제도 설계", concept: "workflow", tags: ["업무", "절차", "제도", "설계"], file: "workflow-design.png" },
  { id: "performance-target", label: "성과 · 목표 달성", concept: "performance", tags: ["성과", "목표", "지표", "KPI"], file: "performance-target.png" },
  ...lt.map((e) => ({ id: e, label: te[e].label, concept: e, tags: te[e].terms, file: `${e}.png` }))
], it = [
  ...ye,
  { id: "project-lead", label: "프로젝트 책임자", concept: "organization", tags: ["PM", "책임자", "프로젝트", "총괄", "관리자"], file: "project-lead.png" },
  { id: "business-design-team", label: "업무·설계팀", concept: "workflow", tags: ["업무", "설계", "팀", "요구사항", "분석"], file: "business-design-team.png" },
  { id: "development-integration-team", label: "개발·연계팀", concept: "integration", tags: ["개발", "연계", "팀", "코드", "DB"], file: "development-integration-team.png" },
  { id: "quality-assurance-team", label: "품질·검증팀", concept: "quality", tags: ["품질", "검증", "QA", "테스트", "팀"], file: "quality-assurance-team.png" },
  { id: "cloud-service", label: "클라우드 서비스", concept: "infrastructure", tags: ["클라우드", "서버", "서비스", "인프라", "SaaS"], file: "cloud-service.png" },
  { id: "api-connection", label: "API 연계", concept: "integration", tags: ["API", "연계", "인터페이스", "연결", "통합"], file: "api-connection.png" },
  { id: "document-search", label: "문서 검색", concept: "understanding", tags: ["문서", "검색", "조회", "분석", "탐색"], file: "document-search.png" },
  { id: "approval-workflow", label: "결재 승인", concept: "verified", tags: ["결재", "승인", "검토", "확인", "완료"], file: "approval-workflow.png" },
  { id: "calendar-notice", label: "일정 안내 · 통지", concept: "schedule", tags: ["일정", "통지", "안내"], file: "calendar-notice.webp" }
], st = /* @__PURE__ */ new Set(["schedule", "training", "quality", "performance-target", "people", "evaluation-criteria", "calendar-notice", "deliverable", "analytics-review"]), me = it.map((e) => ({
  ...e,
  file: st.has(e.id) ? `studio/${e.id}.webp` : "jdc-glass/" + e.file
})), pe = Object.fromEntries(me.map((e) => [e.id, e])), nt = (e) => R(`/presentation/illustrated/icons/${pe[e].file}`), ot = Object.fromEntries(ye.map((e) => [e.concept, e.id]));
ae.map((e) => ({ concept: e.key, label: e.label, illustration: ot[e.key] }));
const rt = ["role", "aria-hidden", "aria-label"], ct = ["src", "alt", "width", "height"], dt = /* @__PURE__ */ S({
  __name: "IllustrationIcon",
  props: {
    name: {},
    size: { default: 160 },
    decorative: { type: Boolean, default: !0 }
  },
  setup(e) {
    const s = e, r = ue(le, void 0), d = $(() => {
      const i = pe[s.name];
      if (!i) throw Error(`Unknown illustration: ${s.name}`);
      return i;
    });
    return (i, c) => F(r) === "flat" ? (t(), l("span", {
      key: 0,
      class: "proposal-flat-icon",
      style: x({ width: e.size + "px", height: e.size + "px" }),
      role: e.decorative ? void 0 : "img",
      "aria-hidden": e.decorative ? !0 : void 0,
      "aria-label": e.decorative ? void 0 : d.value.label
    }, [
      M(at, {
        concept: d.value.concept,
        variant: "inline",
        size: Math.round(e.size * 0.5)
      }, null, 8, ["concept", "size"])
    ], 12, rt)) : (t(), l("img", {
      key: 1,
      class: "proposal-illustration-icon",
      src: F(nt)(d.value.id),
      alt: e.decorative ? "" : d.value.label,
      width: e.size,
      height: e.size,
      style: { "object-fit": "contain", display: "block" },
      decoding: "async"
    }, null, 8, ct));
  }
}), Z = /* @__PURE__ */ z(dt, [["__scopeId", "data-v-ccf9a5d2"]]), ut = { class: "coverage" }, ht = { class: "breakdown" }, gt = ["aria-label"], yt = ["title"], mt = { key: 0 }, pt = { class: "legend" }, bt = { class: "analysis" }, vt = { key: 0 }, ft = ["aria-label"], kt = ["points"], wt = /* @__PURE__ */ S({
  __name: "CoverageAnalysis",
  props: {
    coverage: {},
    items: {}
  },
  setup(e) {
    const s = e, r = ["#075470", "#095fbd", "#a54e08", "#69559a"], d = $(() => {
      const i = s.coverage.trend ?? [], c = i.map((u) => u.value), h = Math.min(...c), o = Math.max(...c);
      return i.map((u, g) => [5 + 190 * g / (i.length - 1), o === h ? 25 : 45 - 40 * (u.value - h) / (o - h)].join(",")).join(" ");
    });
    return (i, c) => {
      var h;
      return t(), l("div", ut, [
        a("div", ht, [
          (t(!0), l(p, null, f(e.coverage.rows, (o) => (t(), l("div", {
            key: o.label,
            class: "measure"
          }, [
            a("h2", null, n(o.label), 1),
            a("div", {
              class: "bar",
              "aria-label": o.label
            }, [
              (t(!0), l(p, null, f(o.values, (u, g) => (t(), l("span", {
                key: g,
                style: x({ flexBasis: u + "%", background: r[g] }),
                title: e.coverage.categories[g] + " " + u + "%"
              }, [
                u >= 5 ? (t(), l("b", {
                  key: 0,
                  class: I({ narrow: u < 8 })
                }, n(u) + "%", 3)) : b("", !0)
              ], 12, yt))), 128))
            ], 8, gt),
            o.values.some((u) => u > 0 && u < 5) ? (t(), l("small", mt, n(o.values.map((u, g) => u > 0 && u < 5 ? e.coverage.categories[g] + " " + u + "%" : "").filter(Boolean).join(" · ")), 1)) : b("", !0)
          ]))), 128)),
          a("div", pt, [
            (t(!0), l(p, null, f(e.coverage.categories, (o, u) => (t(), l("span", { key: o }, [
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
        a("section", bt, [
          a("header", null, [
            M(Z, {
              name: "analytics-review",
              size: 40
            }),
            a("h2", null, n(e.coverage.analysisTitle), 1)
          ]),
          (h = e.coverage.trend) != null && h.length ? (t(), l("figure", vt, [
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
              }, null, 8, kt)
            ], 8, ft)),
            a("figcaption", null, n(e.coverage.trend[0].label) + " — " + n(e.coverage.trend[e.coverage.trend.length - 1].label), 1)
          ])) : b("", !0),
          (t(!0), l(p, null, f(e.items, (o) => (t(), l("article", {
            key: o.title
          }, [
            a("h3", null, n(o.title), 1),
            a("p", null, n(o.body), 1)
          ]))), 128))
        ])
      ]);
    };
  }
}), xt = /* @__PURE__ */ z(wt, [["__scopeId", "data-v-00e0e8a3"]]), $t = {
  key: 0,
  class: "presentation-badge"
}, At = /* @__PURE__ */ S({
  __name: "PresentationBadge",
  props: {
    text: {}
  },
  setup(e) {
    return (s, r) => e.text ? (t(), l("small", $t, n(e.text), 1)) : b("", !0);
  }
}), P = /* @__PURE__ */ z(At, [["__scopeId", "data-v-c411c885"]]), Lt = {
  key: 0,
  class: "tier-diagram"
}, Ht = { "data-fit": "" }, Mt = {
  key: 1,
  class: "relation hierarchy"
}, Vt = {
  viewBox: "0 0 944 360",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, It = ["d", "marker-end"], Zt = ["src", "alt"], Bt = { "data-fit": "" }, Ct = {
  key: 3,
  class: "relation cycle"
}, Et = {
  key: 0,
  class: "cycle-core"
}, St = {
  viewBox: "0 0 944 360",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, zt = ["transform"], qt = {
  key: 0,
  class: "cycle-icon"
}, Dt = { "data-fit": "" }, Ft = /* @__PURE__ */ S({
  __name: "RelationshipDiagram",
  props: {
    data: {}
  },
  setup(e) {
    const s = e, r = "relation-" + he().replace(/[^a-z0-9_-]/gi, ""), d = $(() => s.data.layers ?? []), i = $(() => {
      const u = d.value, g = s.data.connections ?? [];
      return u.length > 1 && u.every((y) => y.nodes.length === 1) && g.length === u.length - 1 && u.slice(1).every((y, v) => g.some((k) => k.from === u[v].nodes[0].id && k.to === y.nodes[0].id && !k.label));
    }), c = $(() => d.value.flatMap((u, g) => u.nodes.map((y, v) => ({
      ...y,
      x: 170 + (v + 0.5) * 754 / u.nodes.length,
      y: (g + 0.5) * 360 / d.value.length
    })))), h = $(() => (s.data.connections ?? []).map((u) => ({
      from: c.value.find((g) => g.id === u.from),
      to: c.value.find((g) => g.id === u.to),
      label: u.label
    })));
    function o(u) {
      const g = 2 * Math.PI * u / s.data.items.length - Math.PI / 2;
      return { x: 472 + 320 * Math.cos(g), y: 180 + 120 * Math.sin(g) };
    }
    return (u, g) => e.data.kind === "hierarchy" && i.value ? (t(), l("div", Lt, [
      (t(!0), l(p, null, f(d.value, (y, v) => (t(), l("div", {
        key: y.nodes[0].id,
        class: "tier",
        style: x({ width: 50 + v * 12 + "%" })
      }, [
        y.nodes[0].icon ? (t(), H(Z, {
          key: 0,
          name: y.nodes[0].icon,
          size: 46
        }, null, 8, ["name"])) : b("", !0),
        a("div", null, [
          a("small", null, n(y.label), 1),
          a("strong", Ht, n(y.nodes[0].label), 1)
        ])
      ], 4))), 128))
    ])) : e.data.kind === "hierarchy" ? (t(), l("div", Mt, [
      (t(), l("svg", Vt, [
        a("defs", null, [
          a("marker", {
            id: r,
            markerWidth: "6",
            markerHeight: "6",
            refX: "5",
            refY: "3",
            orient: "auto"
          }, [...g[0] || (g[0] = [
            a("path", {
              d: "M0 0L6 3L0 6",
              fill: "#2376a3"
            }, null, -1)
          ])])
        ]),
        (t(!0), l(p, null, f(h.value, (y) => (t(), l("g", {
          key: y.from.id + ":" + y.to.id
        }, [
          a("path", {
            d: `M${y.from.x} ${y.from.y + 18} V${(y.from.y + y.to.y) / 2} H${y.to.x} V${y.to.y - 21}`,
            "marker-end": `url(#${r})`,
            fill: "none",
            stroke: "#2376a3",
            "stroke-width": "2"
          }, null, 8, It),
          a("title", null, n(y.label), 1)
        ]))), 128))
      ])),
      (t(!0), l(p, null, f(d.value, (y, v) => (t(), l("b", {
        key: v,
        class: "level",
        style: x({ top: (v + 0.5) * 100 / d.value.length + "%" })
      }, n(y.label), 5))), 128)),
      (t(!0), l(p, null, f(c.value, (y) => (t(), l("strong", {
        key: y.id,
        class: "node",
        style: x({ left: y.x / 944 * 100 + "%", top: y.y / 360 * 100 + "%" }),
        "data-fit": ""
      }, n(y.label), 5))), 128))
    ])) : e.data.kind === "role-screens" ? (t(), l("div", {
      key: 2,
      class: "role-screens",
      style: x({ gridTemplateColumns: `repeat(${e.data.items.length},minmax(0,1fr))` })
    }, [
      (t(!0), l(p, null, f(e.data.items, (y) => (t(), l("article", {
        key: y.title
      }, [
        a("h2", null, [
          A(n(y.title), 1),
          M(P, {
            text: y.badge
          }, null, 8, ["text"])
        ]),
        y.screen ? (t(), l("img", {
          key: 0,
          src: F(R)(y.screen.src),
          alt: y.screen.alt
        }, null, 8, Zt)) : b("", !0),
        a("p", Bt, n(y.body), 1)
      ]))), 128))
    ], 4)) : (t(), l("div", Ct, [
      e.data.cycleLabel ? (t(), l("div", Et, [
        a("strong", null, n(e.data.cycleLabel), 1)
      ])) : b("", !0),
      (t(), l("svg", St, [
        g[1] || (g[1] = a("ellipse", {
          cx: "472",
          cy: "180",
          rx: "320",
          ry: "120",
          fill: "none",
          stroke: "#b8e5eb",
          "stroke-width": "14"
        }, null, -1)),
        g[2] || (g[2] = a("ellipse", {
          cx: "472",
          cy: "180",
          rx: "320",
          ry: "120",
          fill: "none",
          stroke: "#08798b",
          "stroke-width": "3"
        }, null, -1)),
        (t(!0), l(p, null, f(e.data.items, (y, v) => (t(), l("path", {
          key: v,
          d: "M-8 -7 L6 0 L-8 7",
          fill: "none",
          stroke: "#006979",
          "stroke-width": "4",
          transform: `translate(${o(v + 0.5).x} ${o(v + 0.5).y}) rotate(${Math.atan2(o(v + 0.51).y - o(v + 0.49).y, o(v + 0.51).x - o(v + 0.49).x) * 180 / Math.PI})`
        }, null, 8, zt))), 128))
      ])),
      (t(!0), l(p, null, f(e.data.items, (y, v) => (t(), l("article", {
        key: v,
        style: x({ left: o(v).x / 944 * 100 + "%", top: o(v).y / 360 * 100 + "%" })
      }, [
        y.icon ? (t(), l("div", qt, [
          M(Z, {
            name: y.icon,
            size: 65
          }, null, 8, ["name"])
        ])) : b("", !0),
        a("b", null, n(String(v + 1).padStart(2, "0")), 1),
        a("div", null, [
          a("h2", null, [
            A(n(y.title), 1),
            M(P, {
              text: y.badge
            }, null, 8, ["text"])
          ]),
          a("p", Dt, n(y.body), 1)
        ])
      ], 4))), 128))
    ]));
  }
}), Pt = /* @__PURE__ */ z(Ft, [["__scopeId", "data-v-c2d7ce87"]]), jt = { key: 0 }, Tt = { key: 1 }, Ot = /* @__PURE__ */ S({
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
      return r.value < 0 ? (t(), l("span", jt, n(e.text), 1)) : (t(), l("span", Tt, [
        A(n((c = e.text) == null ? void 0 : c.slice(0, r.value)), 1),
        a("mark", {
          class: I(e.tone)
        }, n(e.highlight), 3),
        A(n((o = e.text) == null ? void 0 : o.slice(r.value + (((h = e.highlight) == null ? void 0 : h.length) || 0))), 1)
      ]));
    };
  }
}), G = /* @__PURE__ */ z(Ot, [["__scopeId", "data-v-274df330"]]), Rt = {
  key: 0,
  class: "trace-head"
}, Nt = { class: "trace-identity" }, Ut = { class: "trace-number" }, Gt = { "data-fit": "" }, Jt = {
  key: 0,
  class: "trace-arrow",
  "aria-hidden": "true"
}, Kt = { class: "trace-design" }, Xt = { key: 1 }, Yt = { "data-fit": "" }, Wt = {
  key: 1,
  class: "trace-arrow",
  "aria-hidden": "true"
}, Qt = { class: "trace-verification" }, _t = { key: 1 }, ea = { "data-fit": "" }, ta = { class: "trace-emphasis" }, aa = /* @__PURE__ */ S({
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
      class: I(["trace-diagram", `trace-${e.variant}`]),
      style: x({ "--trace-row-count": d.value.length, ...e.accent ? { "--trace-accent": e.accent } : {} })
    }, [
      e.variant === "flow" ? (t(), l("div", Rt, [
        (t(!0), l(p, null, f(e.headers, (o, u) => (t(), l("div", { key: o }, [
          M(Z, {
            name: i[u] || "quality",
            size: 44
          }, null, 8, ["name"]),
          a("strong", null, n(o), 1)
        ]))), 128))
      ])) : b("", !0),
      (t(!0), l(p, null, f(d.value, (o, u) => (t(), l("article", {
        key: u,
        class: "trace-row"
      }, [
        a("div", Nt, [
          M(Z, {
            name: o.icon || ["deliverable", "data-migration", "people"][u % 3],
            size: e.variant === "flow" ? 70 : 60
          }, null, 8, ["name", "size"]),
          a("div", null, [
            a("span", Ut, n(String(u + 1).padStart(2, "0")), 1),
            a("h2", Gt, n(o.title), 1)
          ])
        ]),
        e.variant === "flow" ? (t(), l("span", Jt, "→")) : b("", !0),
        a("div", Kt, [
          e.variant === "flow" ? (t(), H(Z, {
            key: 0,
            name: ["workflow-design", "system-blocks", "organization"][u % 3],
            size: 62
          }, null, 8, ["name"])) : b("", !0),
          e.variant === "cards" ? (t(), l("small", Xt, n(e.headers[1]), 1)) : b("", !0),
          a("p", Yt, n(o.body), 1)
        ]),
        e.variant === "flow" ? (t(), l("span", Wt, "→")) : b("", !0),
        a("div", Qt, [
          e.variant === "flow" ? (t(), H(Z, {
            key: 0,
            name: ["analytics-review", "verified", "quality"][u % 3],
            size: 62
          }, null, 8, ["name"])) : b("", !0),
          e.variant === "cards" ? (t(), l("small", _t, n(e.headers[2]), 1)) : b("", !0),
          a("p", ea, [
            a("span", null, [
              A(n(o.parts[0]), 1),
              a("strong", ta, n(o.parts[1]), 1),
              A(n(o.parts[2]), 1)
            ])
          ])
        ])
      ]))), 128))
    ], 6));
  }
}), la = /* @__PURE__ */ z(aa, [["__scopeId", "data-v-41f2c514"]]), ia = { class: "row-head" }, sa = { class: "row-number" }, na = { class: "row-identity" }, oa = {
  key: 0,
  "data-fit": ""
}, ra = { "data-fit": "" }, ca = { "data-fit": "" }, da = { class: "row-output" }, ua = { "data-fit": "" }, ha = /* @__PURE__ */ S({
  __name: "ProcessDiagramRows",
  props: {
    items: {},
    highlightLast: { type: Boolean, default: !0 },
    outputLabel: { default: "주요 산출물" }
  },
  setup(e) {
    return (s, r) => (t(), l("div", {
      class: I(["process-rows", { "is-dense": e.items.length > 4 }]),
      style: x({ "--row-count": e.items.length })
    }, [
      a("div", ia, [
        r[0] || (r[0] = a("span", null, "단계", -1)),
        r[1] || (r[1] = a("span", null, "실행 내용", -1)),
        a("span", null, n(e.outputLabel), 1)
      ]),
      a("ol", null, [
        (t(!0), l(p, null, f(e.items, (d, i) => (t(), l("li", {
          key: i,
          class: I({ "is-final": e.highlightLast && i === e.items.length - 1 })
        }, [
          a("span", sa, n(String(i + 1).padStart(2, "0")), 1),
          a("div", na, [
            d.icon ? (t(), H(Z, {
              key: 0,
              name: d.icon,
              size: e.items.length > 4 ? 42 : 56
            }, null, 8, ["name", "size"])) : b("", !0),
            a("div", null, [
              d.stageLabel ? (t(), l("small", oa, n(d.stageLabel), 1)) : b("", !0),
              a("h2", ra, [
                A(n(d.title), 1),
                M(P, {
                  text: d.badge
                }, null, 8, ["text"])
              ])
            ])
          ]),
          a("p", ca, n(d.body), 1),
          a("div", da, [
            a("strong", ua, n(d.detail), 1)
          ])
        ], 2))), 128))
      ])
    ], 6));
  }
}), ga = /* @__PURE__ */ z(ha, [["__scopeId", "data-v-f48d3ee9"]]), ya = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='46'%20cy='50'%20r='31'%20fill='%23E5F2F7'/%3e%3ccircle%20cx='46'%20cy='50'%20r='30'/%3e%3ccircle%20cx='46'%20cy='50'%20r='19'/%3e%3ccircle%20cx='46'%20cy='50'%20r='8'%20fill='%23fff'/%3e%3cpath%20d='m46%2050%2027-27'%20stroke='%23C36924'/%3e%3cpath%20d='m66%2022%202-10%206%206%2010%201-11%2010-8%201z'%20fill='%23EBA659'%20stroke='%23A8561A'/%3e%3c/g%3e%3c/svg%3e", ma = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M24%2013h39l12%2012v56H24z'%20fill='%23F2F8FA'/%3e%3cpath%20d='M63%2013v13h12'/%3e%3cpath%20d='M35%2034h19M35%2044h27'%20stroke='%236896A8'/%3e%3cpath%20d='M36%2068v-9m10%209V53m10%2015V49'%20stroke-width='5'/%3e%3ccircle%20cx='72'%20cy='68'%20r='13'%20fill='%23FFF0DC'%20stroke='%23B86725'/%3e%3cpath%20d='m65%2068%205%205%209-11'%20stroke='%23AB571B'/%3e%3c/g%3e%3c/svg%3e", pa = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M21%2064V46h54v18M48%2032v32'/%3e%3crect%20x='34'%20y='12'%20width='28'%20height='21'%20rx='4'%20fill='%23DDEEF4'/%3e%3crect%20x='10'%20y='63'%20width='22'%20height='18'%20rx='3'%20fill='%23EAF4F7'/%3e%3crect%20x='37'%20y='63'%20width='22'%20height='18'%20rx='3'%20fill='%23FFF0DC'%20stroke='%23AE6025'/%3e%3crect%20x='64'%20y='63'%20width='22'%20height='18'%20rx='3'%20fill='%23EAF4F7'/%3e%3c/g%3e%3c/svg%3e", ba = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2096%2096'%3e%3cg%20fill='none'%20stroke='%23214E64'%20stroke-width='3.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='15'%20y='22'%20width='66'%20height='56'%20rx='6'%20fill='%23EFF7FA'/%3e%3crect%20x='37'%20y='15'%20width='22'%20height='10'%20rx='3'%20fill='%23D6E8EF'/%3e%3ccircle%20cx='36'%20cy='45'%20r='7'%20fill='%23BEDBE6'/%3e%3cpath%20d='M23%2066c1-8%206-12%2013-12s12%204%2013%2012z'%20fill='%23D6E8EF'/%3e%3cpath%20d='M56%2042h13m-13%208h9'%20stroke='%237397A6'/%3e%3cpath%20d='m56%2063%205%205%2011-13'%20stroke='%23BB661F'%20stroke-width='4'/%3e%3c/g%3e%3c/svg%3e", va = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z'/%3e%3c/svg%3e", fa = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z'/%3e%3c/svg%3e", ka = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z'/%3e%3c/svg%3e", wa = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20fill='%2336393c'%3e%3cpath%20d='M112,120a16,16,0,1,1-16-16A16,16,0,0,1,112,120ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM135.75,166a39.76,39.76,0,0,0-17.19-23.34,32,32,0,1,0-45.12,0A39.84,39.84,0,0,0,56.25,166a8,8,0,0,0,15.5,4c2.64-10.25,13.06-18,24.25-18s21.62,7.73,24.25,18a8,8,0,1,0,15.5-4ZM200,144a8,8,0,0,0-8-8H152a8,8,0,0,0,0,16h40A8,8,0,0,0,200,144Zm0-32a8,8,0,0,0-8-8H152a8,8,0,0,0,0,16h40A8,8,0,0,0,200,112Z'/%3e%3c/svg%3e", xa = {
  key: 1,
  class: "process-ribbon"
}, $a = { class: "medal" }, Aa = { key: 0 }, La = { key: 1 }, Ha = { class: "step-number" }, Ma = {
  key: 0,
  class: "stage-label",
  "data-fit": ""
}, Va = { class: "icon-slot" }, Ia = ["src"], Za = { "data-fit": "" }, Ba = {
  class: "step-body",
  "data-fit": ""
}, Ca = {
  key: 0,
  class: "step-output"
}, Ea = { "data-fit": "" }, Sa = {
  key: 0,
  class: "reverse-route"
}, za = /* @__PURE__ */ S({
  __name: "ProcessDiagramCards",
  props: {
    items: {},
    variant: { default: "cards" },
    highlightLast: { type: Boolean, default: !0 },
    outputLabel: { default: "주요 산출물" },
    reverseLabel: {}
  },
  setup(e) {
    const s = { goal: ya, evaluation: ma, department: pa, individual: ba, solidGoal: va, solidEvaluation: fa, solidDepartment: ka, solidIndividual: wa }, r = ue(le, void 0);
    return (d, i) => e.variant === "rows" ? (t(), H(ga, {
      key: 0,
      items: e.items,
      "highlight-last": e.highlightLast,
      "output-label": e.outputLabel
    }, null, 8, ["items", "highlight-last", "output-label"])) : e.variant === "ribbon" ? (t(), l("ol", xa, [
      (t(!0), l(p, null, f(e.items, (c, h) => (t(), l("li", { key: h }, [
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
        a("div", $a, [
          c.icon ? (t(), H(Z, {
            key: 0,
            name: c.icon,
            size: 72
          }, null, 8, ["name"])) : b("", !0),
          a("span", null, n(String(h + 1).padStart(2, "0")), 1)
        ]),
        a("h2", null, [
          A(n(c.title), 1),
          M(P, {
            text: c.badge
          }, null, 8, ["text"])
        ]),
        c.body ? (t(), l("p", Aa, n(c.body), 1)) : b("", !0),
        c.detail ? (t(), l("small", La, n(c.detail), 1)) : b("", !0)
      ]))), 128))
    ])) : (t(), l("div", {
      key: 2,
      class: I(["process-flow", { "has-reverse": e.reverseLabel }])
    }, [
      a("div", {
        class: "process-cards",
        style: x({ gridTemplateColumns: `repeat(${e.items.length},minmax(0,1fr))` })
      }, [
        (t(!0), l(p, null, f(e.items, (c, h) => (t(), l("article", {
          key: h,
          class: I(["process-card", { "is-final": e.highlightLast && h === e.items.length - 1 }])
        }, [
          a("header", null, [
            a("span", Ha, n(String(h + 1).padStart(2, "0")), 1),
            c.stageLabel ? (t(), l("span", Ma, n(c.stageLabel), 1)) : b("", !0)
          ]),
          a("div", Va, [
            c.pictogram && F(r) === "flat" ? (t(), l("img", {
              key: 0,
              class: "card-pictogram",
              src: s[c.pictogram],
              width: "90",
              height: "90",
              alt: ""
            }, null, 8, Ia)) : c.icon ? (t(), H(Z, {
              key: 1,
              name: c.icon,
              size: 90
            }, null, 8, ["name"])) : b("", !0)
          ]),
          a("h2", Za, [
            A(n(c.title), 1),
            M(P, {
              text: c.badge
            }, null, 8, ["text"])
          ]),
          a("p", Ba, n(c.body), 1),
          c.detail ? (t(), l("div", Ca, [
            a("small", null, n(e.outputLabel), 1),
            a("strong", Ea, n(c.detail), 1)
          ])) : b("", !0),
          h < e.items.length - 1 ? (t(), l("span", {
            key: 1,
            class: I(["step-arrow", { "to-final": e.highlightLast && h === e.items.length - 2 }]),
            "aria-hidden": "true"
          }, "→", 2)) : b("", !0)
        ], 2))), 128))
      ], 4),
      e.reverseLabel ? (t(), l("div", Sa, [
        a("span", null, n(e.reverseLabel), 1)
      ])) : b("", !0)
    ], 2));
  }
}), qa = /* @__PURE__ */ z(za, [["__scopeId", "data-v-1440bbce"]]), Da = {
  key: 0,
  class: "work-sequence"
}, Fa = { class: "work-art" }, Pa = ["src"], ja = { class: "work-copy" }, Ta = { key: 0 }, Oa = { key: 1 }, Ra = {
  key: 2,
  class: "work-result"
}, Na = { key: 0 }, Ua = {
  key: 0,
  class: "category",
  "data-fit": ""
}, Ga = { "data-fit": "" }, Ja = {
  key: 1,
  class: "key-message",
  "data-fit": ""
}, Ka = {
  class: "source-body",
  "data-fit": ""
}, Xa = {
  key: 2,
  class: "source-phrases"
}, Ya = {
  key: 3,
  class: "criteria"
}, Wa = { "data-fit": "" }, Qa = /* @__PURE__ */ S({
  __name: "EvidenceSourceCards",
  props: {
    items: {},
    criteriaLabel: { default: "핵심 포인트" },
    illustratedFlow: { type: Boolean },
    compact: { type: Boolean }
  },
  setup(e) {
    const s = ["#0064c8", "#007b83", "#5946b5"];
    return (r, d) => e.illustratedFlow && !e.compact && e.items.length <= 4 ? (t(), l("div", Da, [
      (t(!0), l(p, null, f(e.items, (i) => {
        var c;
        return t(), l("article", {
          key: i.title,
          style: x({ "--work-ink": i.accent })
        }, [
          a("div", Fa, [
            i.illustration ? (t(), l("img", {
              key: 0,
              src: F(R)(i.illustration),
              alt: ""
            }, null, 8, Pa)) : i.icon ? (t(), H(Z, {
              key: 1,
              name: i.icon,
              size: 116
            }, null, 8, ["name"])) : b("", !0)
          ]),
          a("div", ja, [
            a("h2", null, [
              A(n(i.title), 1),
              M(P, {
                text: i.badge
              }, null, 8, ["text"])
            ]),
            i.category || i.detail ? (t(), l("strong", Ta, n([i.category, i.detail].filter(Boolean).join(" · ")), 1)) : b("", !0),
            a("p", null, n(i.body), 1),
            (c = i.phrases) != null && c.length ? (t(), l("ul", Oa, [
              (t(!0), l(p, null, f(i.phrases, (h) => (t(), l("li", { key: h }, [
                M(G, {
                  text: h,
                  highlight: i.highlight,
                  tone: "bold"
                }, null, 8, ["text", "highlight"])
              ]))), 128))
            ])) : b("", !0),
            i.outcome || i.question ? (t(), l("div", Ra, [
              a("small", null, n(i.footerLabel || e.criteriaLabel), 1),
              a("b", null, n(i.outcome || i.question), 1)
            ])) : b("", !0)
          ])
        ], 4);
      }), 128))
    ])) : (t(), l("div", {
      key: 1,
      class: I(["source-cards", { dense: e.items.length > 3, exhibit: !e.compact && e.items.length === 4 && e.items.every((i) => {
        var c;
        return i.category && i.detail && !((c = i.phrases) != null && c.length) && !i.outcome && !i.question;
      }), illustrated: e.items.length === 4 && e.items.every((i) => {
        var c;
        return i.icon && ((c = i.phrases) == null ? void 0 : c.length) && !i.detail && !i.category;
      }) }]),
      style: x({ gridTemplateColumns: `repeat(${e.items.length},minmax(0,1fr))` })
    }, [
      (t(!0), l(p, null, f(e.items, (i, c) => {
        var h;
        return t(), l("article", {
          key: c,
          class: "source-card",
          style: x({ "--source-accent": i.accent || s[c % s.length] })
        }, [
          i.category || i.icon ? (t(), l("header", Na, [
            i.category ? (t(), l("span", Ua, n(i.category), 1)) : b("", !0),
            i.icon ? (t(), H(Z, {
              key: 1,
              name: i.icon,
              size: 64
            }, null, 8, ["name"])) : b("", !0)
          ])) : b("", !0),
          a("h2", Ga, [
            A(n(i.title), 1),
            M(P, {
              text: i.badge
            }, null, 8, ["text"])
          ]),
          i.detail ? (t(), l("strong", Ja, n(i.detail), 1)) : b("", !0),
          a("p", Ka, [
            M(G, {
              text: i.body,
              highlight: i.highlight,
              tone: "bold"
            }, null, 8, ["text", "highlight"])
          ]),
          (h = i.phrases) != null && h.length ? (t(), l("ul", Xa, [
            (t(!0), l(p, null, f(i.phrases, (o, u) => (t(), l("li", { key: u }, [
              M(G, {
                text: o,
                highlight: i.highlight,
                tone: "bold"
              }, null, 8, ["text", "highlight"])
            ]))), 128))
          ])) : b("", !0),
          i.outcome || i.question ? (t(), l("div", Ya, [
            a("small", null, n(i.footerLabel || e.criteriaLabel), 1),
            a("p", Wa, n(i.outcome || i.question), 1)
          ])) : b("", !0)
        ], 4);
      }), 128))
    ], 6));
  }
}), _a = /* @__PURE__ */ z(Qa, [["__scopeId", "data-v-7ff300d4"]]), el = { "data-fit": "" }, tl = ["aria-label"], al = ["stroke-dasharray"], ll = { class: "metric-hero-copy" }, il = {
  class: "metric-number",
  "data-fit": ""
}, sl = { "data-fit": "" }, nl = { "data-fit": "" }, ol = { class: "metric-support" }, rl = { class: "metric-copy" }, cl = { "data-fit": "" }, dl = {
  class: "metric-number",
  "data-fit": ""
}, ul = { "data-fit": "" }, hl = /* @__PURE__ */ S({
  __name: "KeyMetricsDashboard",
  props: {
    items: {},
    primaryIndex: { default: 2 },
    accent: {},
    variant: {}
  },
  setup(e) {
    const s = e, r = $(() => s.items[s.primaryIndex] ?? s.items[2]), d = $(() => s.items.filter((h) => h !== r.value)), i = $(() => {
      var u, g;
      const h = (g = (u = r.value) == null ? void 0 : u.value) == null ? void 0 : g.trim().match(/^(\d+(?:\.\d+)?)\s*%$/);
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
      (t(!0), l(p, null, f(e.items, (u) => (t(), l("article", {
        key: u.title
      }, [
        u.icon ? (t(), H(Z, {
          key: 0,
          name: u.icon,
          size: 68
        }, null, 8, ["name"])) : b("", !0),
        a("h2", null, n(u.title), 1),
        a("strong", el, n(u.value), 1),
        a("p", null, n(u.body), 1)
      ]))), 128))
    ], 4)) : (t(), l("div", {
      key: 1,
      class: "metrics-dashboard",
      style: x({ "--metric-accent": e.accent || "var(--ds-blue600)" })
    }, [
      a("article", {
        class: I(["metric-hero", { "has-ring": i.value !== null }])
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
          }, null, 8, al)
        ], 8, tl)) : b("", !0),
        a("div", ll, [
          a("div", il, [
            A(n(c(r.value.value).number), 1),
            a("span", null, n(c(r.value.value).unit), 1)
          ]),
          a("h2", sl, n(r.value.title), 1),
          a("p", nl, n(r.value.body), 1)
        ])
      ], 2),
      a("div", ol, [
        (t(!0), l(p, null, f(d.value, (u, g) => (t(), l("article", {
          key: g,
          class: "metric-card"
        }, [
          M(Z, {
            name: u.icon || (g === 0 ? "deliverable" : "verified"),
            size: 108
          }, null, 8, ["name"]),
          a("div", rl, [
            a("h2", cl, n(u.title), 1),
            a("div", dl, [
              A(n(c(u.value).number), 1),
              a("span", null, n(c(u.value).unit), 1)
            ]),
            a("p", ul, n(u.body), 1)
          ])
        ]))), 128))
      ])
    ], 4));
  }
}), gl = /* @__PURE__ */ z(hl, [["__scopeId", "data-v-0650d13f"]]), yl = {
  class: "gantt-head",
  role: "row"
}, ml = { class: "gantt-months" }, pl = {
  class: "gantt-stage",
  role: "rowheader"
}, bl = { "data-fit": "" }, vl = ["aria-label"], fl = {
  class: "gantt-grid",
  "aria-hidden": "true"
}, kl = { "data-fit": "" }, wl = /* @__PURE__ */ S({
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
      a("div", yl, [
        d[0] || (d[0] = a("span", {
          role: "columnheader",
          class: "work-heading"
        }, "주요 작업", -1)),
        a("div", ml, [
          (t(!0), l(p, null, f(e.months, (i) => (t(), l("strong", {
            key: i,
            role: "columnheader"
          }, n(i), 1))), 128))
        ])
      ]),
      (t(!0), l(p, null, f(e.tracks, (i, c) => (t(), l("div", {
        key: c,
        class: "gantt-row",
        role: "row"
      }, [
        a("div", pl, [
          M(Z, {
            name: i.icon || s[i.label] || "schedule",
            size: 52
          }, null, 8, ["name"]),
          a("div", null, [
            a("small", null, n(String(c + 1).padStart(2, "0")), 1),
            a("h2", bl, n(i.label), 1)
          ])
        ]),
        a("div", {
          class: "gantt-lane",
          role: "cell",
          "aria-label": `${e.months[i.start - 1]}부터 ${e.months[i.end - 1]}까지, ${i.milestone}`
        }, [
          a("div", fl, [
            (t(!0), l(p, null, f(e.months, (h) => (t(), l("span", { key: h }))), 128))
          ]),
          a("div", {
            class: "gantt-duration",
            style: x({ left: `${(i.start - 1) / e.months.length * 100}%`, width: `${(i.end - i.start + 1) / e.months.length * 100}%` })
          }, [
            a("span", kl, n(i.milestone), 1),
            d[1] || (d[1] = a("i", {
              class: "gantt-end",
              "aria-hidden": "true"
            }, null, -1))
          ], 4)
        ], 8, vl)
      ]))), 128))
    ], 4));
  }
}), xl = /* @__PURE__ */ z(wl, [["__scopeId", "data-v-32661123"]]), $l = { class: "organization-leader" }, Al = { "data-fit": "" }, Ll = { "data-fit": "" }, Hl = {
  class: "organization-connectors",
  viewBox: "0 0 944 38",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, Ml = ["d"], Vl = ["d"], Il = ["cx"], Zl = { class: "organization-number" }, Bl = { "data-fit": "" }, Cl = { "data-fit": "" }, El = /* @__PURE__ */ S({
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
      class: I(["delivery-organization", { dense: e.items.length > 4 }]),
      "aria-label": "책임자와 수행팀의 보고 관계"
    }, [
      a("article", $l, [
        M(Z, {
          name: e.items[0].icon || "staffing",
          size: 94
        }, null, 8, ["name"]),
        a("div", null, [
          a("h2", Al, n(e.items[0].title), 1),
          a("p", Ll, n(e.items[0].body), 1)
        ])
      ]),
      (t(), l("svg", Hl, [
        a("path", {
          d: `M472 0 V18 M${r(0)} 18 H${r(e.items.length - 2)}`
        }, null, 8, Ml),
        (t(!0), l(p, null, f(e.items.slice(1), (c, h) => (t(), l("path", {
          key: h,
          d: `M${r(h)} 18 V38`
        }, null, 8, Vl))), 128)),
        i[0] || (i[0] = a("circle", {
          cx: "472",
          cy: "2",
          r: "4"
        }, null, -1)),
        (t(!0), l(p, null, f(e.items.slice(1), (c, h) => (t(), l("circle", {
          key: h,
          cx: r(h),
          cy: "36",
          r: "4"
        }, null, 8, Il))), 128))
      ])),
      a("div", {
        class: "organization-teams",
        style: x({ gridTemplateColumns: `repeat(${e.items.length - 1},minmax(0,1fr))` })
      }, [
        (t(!0), l(p, null, f(e.items.slice(1), (c, h) => (t(), l("article", {
          key: h,
          class: "organization-team"
        }, [
          a("span", Zl, n(String(h + 1).padStart(2, "0")), 1),
          M(Z, {
            name: c.icon || "organization",
            size: 78
          }, null, 8, ["name"]),
          a("h2", Bl, [
            A(n(c.title), 1),
            M(P, {
              text: c.badge
            }, null, 8, ["text"])
          ]),
          a("ul", null, [
            (t(!0), l(p, null, f(c.body.split(`
`), (o, u) => (t(), l("li", { key: u }, [
              i[1] || (i[1] = a("span", {
                "aria-hidden": "true",
                class: "role-mark"
              }, "✓", -1)),
              a("span", Cl, n(o), 1)
            ]))), 128))
          ])
        ]))), 128))
      ], 4)
    ], 2));
  }
}), Sl = /* @__PURE__ */ z(El, [["__scopeId", "data-v-3419cff0"]]), zl = {
  class: "alternative-table",
  "aria-label": "동일 기준의 대안 비교"
}, ql = {
  scope: "col",
  class: "criteria-heading"
}, Dl = { class: "heading-content" }, Fl = {
  key: 0,
  class: "option-visual",
  viewBox: "0 0 108 38",
  "aria-hidden": "true"
}, Pl = {
  key: 1,
  x: "31",
  y: "3",
  width: "46",
  height: "32",
  rx: "4"
}, jl = { "data-fit": "" }, Tl = {
  key: 0,
  "data-fit": ""
}, Ol = {
  scope: "row",
  class: "criterion"
}, Rl = { "data-fit": "" }, Nl = { "data-fit": "" }, Ul = { "data-fit": "" }, Gl = /* @__PURE__ */ S({
  __name: "AlternativeComparisonTable",
  props: {
    items: {},
    headers: { default: () => ["비교 기준", "대안 A", "대안 B"] },
    subtitles: { default: () => [] },
    visuals: { default: () => [] }
  },
  setup(e) {
    return (s, r) => (t(), l("table", zl, [
      r[1] || (r[1] = a("colgroup", null, [
        a("col", { class: "criteria-column" }),
        a("col"),
        a("col")
      ], -1)),
      a("thead", null, [
        a("tr", null, [
          a("th", ql, n(e.headers[0]), 1),
          (t(), l(p, null, f(2, (d) => a("th", {
            key: d,
            scope: "col",
            class: I(["option-heading", `option-${d}`])
          }, [
            a("div", Dl, [
              e.visuals[d - 1] && e.visuals[d - 1] !== "none" ? (t(), l("svg", Fl, [
                e.visuals[d - 1] === "sequence" ? (t(), l(p, { key: 0 }, [
                  r[0] || (r[0] = Le('<rect x="1" y="8" width="22" height="22" rx="3" data-v-b77bf2a0></rect><path d="M27 19h12m-5-5 5 5-5 5" data-v-b77bf2a0></path><rect x="43" y="8" width="22" height="22" rx="3" data-v-b77bf2a0></rect><path d="M69 19h12m-5-5 5 5-5 5" data-v-b77bf2a0></path><rect x="84" y="8" width="22" height="22" rx="3" data-v-b77bf2a0></rect>', 5))
                ], 64)) : (t(), l("rect", Pl))
              ])) : b("", !0),
              a("div", null, [
                a("strong", jl, n(e.headers[d]), 1),
                e.subtitles[d - 1] ? (t(), l("span", Tl, n(e.subtitles[d - 1]), 1)) : b("", !0)
              ])
            ])
          ], 2)), 64))
        ])
      ]),
      a("tbody", null, [
        (t(!0), l(p, null, f(e.items, (d, i) => (t(), l("tr", { key: i }, [
          a("th", Ol, [
            a("div", null, [
              a("span", null, n(String(i + 1).padStart(2, "0")), 1),
              a("strong", Rl, n(d.title), 1)
            ])
          ]),
          a("td", {
            class: I(["option-cell option-1", { "first-value": i === 0 }])
          }, [
            a("span", Nl, n(d.body), 1)
          ], 2),
          a("td", {
            class: I(["option-cell option-2", { "first-value": i === 0 }])
          }, [
            a("span", Ul, n(d.detail), 1)
          ], 2)
        ]))), 128))
      ])
    ]));
  }
}), Jl = /* @__PURE__ */ z(Gl, [["__scopeId", "data-v-b77bf2a0"]]), Kl = {
  class: "risk-head",
  role: "row"
}, Xl = {
  viewBox: "0 0 32 32",
  "aria-hidden": "true"
}, Yl = {
  class: "risk-name",
  role: "rowheader"
}, Wl = { class: "risk-number" }, Ql = { "data-fit": "" }, _l = {
  class: "risk-impact",
  role: "cell"
}, ei = { "data-fit": "" }, ti = {
  class: "risk-response",
  role: "cell"
}, ai = { "data-fit": "" }, li = /* @__PURE__ */ S({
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
      a("div", Kl, [
        (t(!0), l(p, null, f(e.headers, (d, i) => (t(), l("div", {
          key: i,
          role: "columnheader"
        }, [
          (t(), l("svg", Xl, [
            i === 0 ? (t(), l(p, { key: 0 }, [
              r[0] || (r[0] = a("path", { d: "M16 4 30 28H2Z" }, null, -1)),
              r[1] || (r[1] = a("path", { d: "M16 12v7m0 4v1" }, null, -1))
            ], 64)) : i === 1 ? (t(), l(p, { key: 1 }, [
              r[2] || (r[2] = a("ellipse", {
                cx: "16",
                cy: "23",
                rx: "13",
                ry: "5"
              }, null, -1)),
              r[3] || (r[3] = a("path", { d: "M8 15c-6 2-5 5 0 7m16-7c6 2 5 5 0 7M16 3c-6 7-6 12 0 12s6-5 0-12Z" }, null, -1))
            ], 64)) : (t(), l(p, { key: 2 }, [
              r[4] || (r[4] = a("path", { d: "m16 3 12 5v9c0 6-6 10-12 13C10 27 4 23 4 17V8Z" }, null, -1)),
              r[5] || (r[5] = a("path", { d: "m10 16 4 4 8-9" }, null, -1))
            ], 64))
          ])),
          a("strong", null, n(d), 1)
        ]))), 128))
      ]),
      (t(!0), l(p, null, f(e.items, (d, i) => (t(), l("div", {
        key: i,
        class: "risk-row",
        role: "row"
      }, [
        a("div", Yl, [
          a("span", Wl, n(String(i + 1).padStart(2, "0")), 1),
          a("strong", Ql, [
            A(n(d.title), 1),
            M(P, {
              text: d.badge
            }, null, 8, ["text"])
          ])
        ]),
        a("div", _l, [
          a("span", ei, n(d.body), 1),
          r[6] || (r[6] = a("span", {
            class: "risk-arrow",
            "aria-hidden": "true"
          }, "→", -1))
        ]),
        a("div", ti, [
          r[7] || (r[7] = a("span", {
            class: "response-check",
            "aria-hidden": "true"
          }, "✓", -1)),
          a("strong", ai, n(d.detail), 1)
        ])
      ]))), 128))
    ], 4));
  }
}), ii = /* @__PURE__ */ z(li, [["__scopeId", "data-v-a02b9d05"]]), si = ["full", "compact"].map((e) => ({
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
})), ni = [{ id: "understanding", title: "사업 이해" }, { id: "strategy", title: "추진 전략" }, { id: "implementation", title: "구현 방안" }, { id: "delivery", title: "수행 계획" }, { id: "outcomes", title: "기대 효과" }], Q = {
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
  props: { chapters: ni, activeId: "strategy", title: "방향은 명확하게,", emphasis: "실행은 단단하게.", description: `핵심 과제를 연결하고
실행 가능한 변화의 구조를 만듭니다`, footer: "STRATEGY & EXECUTION" }
}, oi = [Q, {
  ...Q,
  id: "section-cover-image",
  name: "장별 표지 · 프로젝트 이미지",
  props: { ...Q.props, background: "/presentation/illustrated/jeju-background.png" }
}], J = ["cover", "section", "cards", "comparison", "migration", "roadmap", "portal"].map((e) => ({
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
})), ri = [{ title: "정보의 연결", body: "부서별 정보를 같은 기준으로 정리합니다.", icon: "data-migration" }, { title: "업무의 연결", body: "기준을 업무 절차와 화면에 반영합니다.", icon: "workflow-design" }, { title: "성과의 확인", body: "검증 기준에 따라 결과를 확인합니다.", icon: "quality" }];
for (const e of J) {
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
J.push({ ...J.find((e) => e.id === "detailed-cards"), id: "detailed-course", name: "코스형 전략 카드", relation: "병렬 전략", props: { data: { kind: "cards", variant: "course", section: "추진 방향", title: "네 가지 방향을 하나의 여정으로", items: [...ri, { title: "운영의 지속", body: "운영 기준으로 업무를 지원합니다.", icon: "maintenance" }].map((e, s) => ({ ...e, eyebrow: `${s + 1}코스`, label: ["공통 항목 정의", "절차별 화면 설계", "결과 검증", "운영 기준 정립"][s] })) } }, rules: ["코스 연결선은 여정의 은유이며 일정이나 선후 의존성을 뜻하지 않습니다.", "아이콘·전략명·슬로건은 중앙 정렬, 설명은 왼쪽 정렬합니다.", "기간이 있는 병행 일정은 별도의 병행 트랙 레이아웃을 사용합니다."] });
const ci = J.find((e) => e.id === "detailed-cards");
Object.assign(ci.props.data, { title: "정보를 업무와 성과에 연결하는 기준", variant: "split", featureArt: "/presentation/samples/linked-acrylic.webp", featureMessage: `정보에서 업무로,
업무에서 성과로`, featureCaption: "연결의 세 가지 기준", subtitle: "정보·업무·성과를 하나의 흐름으로 연결합니다" });
const be = [
  "세로 카드형은 3–4단계의 전체 흐름과 산출물을 한눈에 비교할 때 사용합니다.",
  "가로 행형은 3–6단계의 실행 내용과 산출물을 나란히 읽을 때 사용합니다. 5–6단계는 짧은 문구로 작성합니다.",
  "단계형 장표가 연속될 때 같은 배치를 반복하지 않습니다. 단, 앞 장의 절차가 이어지면 continuesProcess:true로 유지할 수 있습니다.",
  "단계 순서·아이콘 의미·강조 규칙은 배치가 바뀌어도 유지합니다.",
  "마지막 단계는 실제 최종 판단·승인인 경우 강조합니다. 그 외에는 highlightLast:false를 지정합니다.",
  "6단계를 넘거나 문장이 길면 글자를 더 줄이지 말고 장표를 분리합니다."
], X = "디자인 검토용 가상 예시 · 실제 RFP 근거 아님", C = (e, s, r, d, i, c, h, o, u) => ({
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
}), E = { section: "제안발표 / 디자인 예시", subtitle: "내용과 그래픽을 분리한 재사용 레이아웃", takeaway: "", items: [] }, V = [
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
  ...oi,
  { id: "course-agenda", name: "풍경 분할 목차", group: "시작·전환", relation: "목록", purpose: "발표의 전체 흐름과 장 구성을 안내합니다.", capacity: "3–8개 장", required: ["장 제목", "장별 이름·설명"], optional: ["장 번호", "항목 수 표시", "배경"], rules: ["장 수는 입력 데이터에서 계산합니다.", "장명은 두 줄 이내로 작성합니다.", "홀수인 마지막 항목은 전체 폭을 사용합니다."], renderer: "agenda", height: 720, props: { title: `오늘 함께 걸을
일곱 구간의 길`, sectionLabel: "코스 안내", background: "/presentation/jeju-horizon-v1.png", source: X, page: 1, items: [{ section: "시점", title: "사업의 이해", description: "현황과 추진 방향" }, { section: "1코스", title: "재구축 전략·방법론", description: "수행 전략과 단계별 접근" }, { section: "2코스", title: "컨설팅·제도 반영", description: "제도의 취지를 시스템으로" }, { section: "3코스", title: "성과관리 구현", description: "목표와 실적의 연결" }, { section: "4코스", title: "인사포털 구현", description: "업무 기준에 맞춘 설계" }, { section: "5코스", title: "조직·일정·품질·운영", description: "수행 계획과 운영 지원" }, { section: "종점", title: "요약과 추가 제안", description: "핵심 제안의 정리" }] } },
  { id: "strategy-cards", name: "입체 전략 카드", group: "핵심 설명", relation: "병렬", purpose: "동등한 중요도의 전략을 설명합니다.", capacity: "2–6개 카드", required: ["제목", "카드별 주제·본문·결과"], optional: ["입체 아이콘", "하단 메시지"], rules: ["동등한 전략 사이에는 진행 화살표를 사용하지 않습니다.", "본문은 카드당 두 줄을 권장합니다.", "4개 이상은 두 줄로 배치합니다."], renderer: "strategy", height: 1040 * 1042 / 1510, props: { width: 1040, section: "추진 방향 / 핵심 전략", titleBefore: "다섯 가지", titleEmphasis: "추진 방향", titleAfter: "", subtitle: "데이터 · 업무 · 성과를 같은 기준으로 연결", takeaway: "정보와 업무를 연결해 실행 결과를 확인합니다", takeawayLabel: "추진 방향", source: X, page: 2, showConnectors: !1, items: [{ category: "데이터 기반", headline: "신뢰할 수 있는 정보", body: `분산된 정보를 모아
같은 기준으로 관리`, outcome: "판단을 돕는 정보", artwork: "server", outcomeIcon: "data-migration" }, { category: "업무의 연결", headline: "일관된 업무 흐름", body: `부서 간 절차를 연결해
협업의 기반 마련`, outcome: "함께 일하는 방식", artwork: "system", outcomeIcon: "workflow" }, { category: "성과의 확인", headline: "실행 결과의 가시화", body: `목표와 결과를 비교해
개선 방향을 확인`, outcome: "다음 실행의 근거", artwork: "analytics", outcomeIcon: "performance" }, { category: "접근 통제", headline: "역할별 권한", body: "역할에 맞게 접근 범위 설정", outcome: "권한 관리", artwork: "system", outcomeIcon: "security", badge: "설정 변경" }, { category: "운영 인수", headline: "지속적인 개선", body: "검토 의견을 다음 과제로 연결", outcome: "운영 개선", artwork: "analytics", outcomeIcon: "performance" }] } },
  { id: "current-target", name: "현재 → 목표 비교", group: "핵심 설명", relation: "대비", purpose: "같은 대상의 현재 상태와 목표를 나란히 비교합니다.", capacity: "2–6개 비교 행", required: ["대상", "현재", "목표", "목표 설명"], optional: ["열 이름", "아이콘", "색상 테마"], rules: ["한 행에는 같은 대상의 현재와 목표를 넣습니다.", "현재와 목표의 비교 기준을 일치시킵니다.", "항목이 많을 때는 각 행의 설명을 두 줄 이내로 작성합니다."], renderer: "comparison", height: 1040 * 1024 / 1536, props: { width: 1040, section: "추진 방향 / 업무 개선", title: "현재의 과제와", emphasis: "목표 상태", subtitle: "정보 · 업무 · 성과를 같은 기준으로 비교", headers: ["개선 대상", "현재", "목표"], source: X, page: 3, takeawayLabel: "목표 상태", takeaway: "같은 정보와 기준으로 업무를 연결합니다", rows: [{ label: "정보", current: `부서별로 분산된
업무 자료와 이력`, result: "정보의 통합 관리", detail: "같은 기준으로 조회", artwork: "data" }, { label: "업무", current: `담당자마다 다른
처리 절차와 방식`, result: "표준 절차의 적용", detail: "업무 단계별 기준 정립", artwork: "system" }, { label: "성과", current: `수작업으로 집계하는
주요 업무 지표`, result: "성과 현황의 공유", detail: "지표 기반 개선점 확인", artwork: "performance" }, { label: "권한", current: "개별 신청과 수기 검토", result: "역할 기반 승인", detail: "권한 변경 이력 확인", artwork: "system" }] } },
  C("delivery-process", "단계형 프로세스", "수행 방법", "순서", "활동과 산출물을 단계별로 연결합니다.", "3–4단계", ["단계명", "활동", "산출물"], ["화살표는 실행 순서를 뜻합니다.", "단계별 산출물은 한 줄로 작성합니다."], { ...E, kind: "process", title: "설계부터 검증까지", subtitle: "단계별 활동과 산출물을 연결한 수행 절차", takeaway: "각 단계의 결과를 다음 단계의 입력으로 연결합니다", items: [{ title: "분석", body: `현황과 요구사항
확인`, detail: "요구사항 목록", icon: "understanding" }, { title: "설계", body: `화면·데이터·절차
상세 설계`, detail: "상세 설계서", icon: "workflow-design" }, { title: "구현", body: `기능 구현과
단위 시험`, detail: "구현 결과", icon: "integration" }, { title: "검증", body: `요구사항별
충족 여부 확인`, detail: "검증 결과서", icon: "quality" }] }),
  C("system-architecture", "시스템 구성도", "수행 방법", "구조", "계층별 구성요소와 명시적인 연결 관계를 보여줍니다.", "3계층 · 계층당 2–4노드", ["계층", "노드 ID·이름", "연결 출발·도착"], ["연결선은 입력한 관계만 표시합니다.", "연결 라벨은 10자 이내로 작성합니다.", "복잡한 연결은 상세 구성도로 분리합니다."], { ...E, kind: "architecture", title: "연결된 시스템 구조", takeaway: "업무 요청은 업무 데이터로, 실적 조회는 이력·증빙으로, 연계 관리는 연계 데이터로 이어집니다.", laneTakeawayHighlights: ["업무 데이터", "이력·증빙", "연계 데이터"], subtitle: "채널 · 서비스 · 데이터의 구성과 연결", layers: [{ label: "채널", nodes: [{ id: "portal", label: "업무 포털", icon: "legacy-server" }, { id: "mobile", label: "모바일 업무", icon: "people" }, { id: "admin", label: "관리자", icon: "staffing" }] }, { label: "서비스", nodes: [{ id: "hr", label: "인사 서비스", icon: "organization" }, { id: "performance", label: "성과 서비스", icon: "performance-target" }, { id: "link", label: "연계 서비스", icon: "integration" }] }, { label: "data", nodes: [{ id: "db", label: "업무 데이터", icon: "data-migration" }, { id: "history", label: "이력·증빙", icon: "deliverable" }, { id: "external", label: "연계 데이터", icon: "converted-data" }] }], connections: [{ from: "portal", to: "hr", label: "업무 요청" }, { from: "mobile", to: "performance", label: "실적 조회" }, { from: "admin", to: "link", label: "연계 관리" }, { from: "hr", to: "db", label: "저장·조회" }, { from: "performance", to: "history", label: "증빙 조회" }, { from: "link", to: "external", label: "데이터 교환" }] }),
  C("delivery-schedule", "수행 일정 · 간트", "수행 관리", "시간", "작업 기간과 완료 지점을 시간축으로 표시합니다.", "4–8개월 · 1–5개 작업", ["월 목록", "작업명", "시작·종료 월"], ["시작·종료는 1부터 세는 월 번호입니다.", "막대 너비는 기간에 비례합니다.", "예시 일정은 실제 수행 기간이 아닙니다."], { ...E, kind: "timeline", title: "단계별 수행 일정", subtitle: "작업의 기간과 완료 지점을 함께 확인", months: ["1개월", "2개월", "3개월", "4개월", "5개월", "6개월"], tracks: [{ label: "분석", start: 1, end: 2, milestone: "분석 완료" }, { label: "설계", start: 2, end: 3, milestone: "설계 완료" }, { label: "구현", start: 3, end: 5, milestone: "개발 완료" }, { label: "검증", start: 5, end: 6, milestone: "검증 완료" }], takeaway: "단계별 완료 기준과 전체 일정을 함께 관리합니다" }),
  C("scenic-cover", "풍경 표지", "시작·전환", "표지", "사업명과 제안의 핵심 방향을 전달합니다.", "제목 2줄", ["사업명", "제안 제목"], ["제목은 최대 두 줄을 권장합니다.", "제출용 로고·문서 구분은 사업 규정에 맞춰 추가합니다."], { ...E, kind: "cover", coverEmphasis: "하나의 흐름으로", title: `사람과 성과를
하나의 흐름으로`, section: "JDC · 제안발표 디자인 예시", subtitle: "인사포털 및 성과관리 시스템 재구축", takeaway: "데이터 · 제도 · 성과의 연결" }),
  C("chapter-divider", "장 구분", "시작·전환", "전환", "새로운 장의 주제와 범위를 안내합니다.", "주제 1개", ["장 번호", "장명", "설명"], ["긴 설명은 다음 본문 장표로 이동합니다."], { ...E, kind: "section", number: "01", title: "재구축 전략과 방법론", section: "첫 번째 코스", subtitle: "수행 단계와 주요 산출물을 연결합니다" }),
  C("closing-promises", "핵심 제안 요약", "시작·전환", "요약", "앞에서 설명한 핵심 방향을 정리합니다.", "2–6개 메시지", ["메시지", "설명"], ["새로운 실적이나 검증하지 않은 약속을 추가하지 않습니다."], { ...E, kind: "closing", title: "제안의 핵심을 다시 확인합니다", subtitle: "데이터 기준, 업무 절차, 성과 확인의 추진 약속", items: [{ title: "데이터의 연결", body: "업무 이력을 같은 기준으로 관리", icon: "data-migration" }, { title: "제도의 구현", body: "기준을 화면과 절차에 반영", icon: "workflow-design" }, { title: "성과의 확인", body: "목표와 실행 결과를 연결", icon: "performance-target" }, { title: "접근 보호", body: "역할에 맞는 권한으로 접근", icon: "security" }, { title: "운영 인수", body: "점검 결과를 담당자에게 전달", icon: "maintenance" }] }),
  C("key-metrics", "핵심 수치", "핵심 설명", "지표", "핵심 달성률과 보조 수치 2개를 함께 제시합니다.", "대표 1개 + 보조 2개 또는 동등 지표 3–4개", ["값·단위", "지표명", "산정 근거"], ["숫자는 근거 확인 후 사용합니다.", "예시의 숫자를 실제 제안 수치로 사용하지 않습니다.", "primaryMetricIndex로 핵심 지표를 선택합니다(기본 2). 0~100% 값에만 달성률 링을 표시합니다."], { ...E, kind: "metrics", primaryMetricIndex: 2, title: "수치로 확인하는 수행 현황", subtitle: "가상 데이터로 보는 지표 배치 예시", takeaway: "검토 대상과 반영 결과를 같은 기준으로 확인합니다", items: [{ title: "검토 요구사항", value: "120건", body: "검토 목록 기준 · 예시", icon: "deliverable" }, { title: "반영 완료", value: "96건", body: "설계 반영 기준 · 예시", icon: "verified" }, { title: "요구사항 반영률", value: "80%", body: "96 ÷ 120 · 예시" }] }),
  C("requirement-trace", "요구사항 추적표", "수행 방법", "추적", "원문·설계·검증을 같은 행에서 추적합니다.", "3개 행", ["원문 항목", "설계 반영", "검증 방법"], ["각 행에 실제 근거 식별자를 함께 기록합니다.", "설계와 검증이 동일한 요구사항을 다뤄야 합니다."], { ...E, kind: "trace", title: "원문에서 설계와 검증까지", headers: ["요구사항", "설계 반영", "검증 방법"], items: [{ title: "업무 기준", body: "화면·처리 절차에 반영", detail: "원문과 결과 대조" }, { title: "데이터 기준", body: "항목·코드 정의에 반영", detail: "정의와 데이터 비교" }, { title: "승인 기준", body: "승인 단계·역할 설정", detail: "시나리오별 처리 확인" }], takeaway: "반영 위치와 검증 결과를 같은 기록으로 관리합니다" }),
  C("delivery-team", "수행조직", "수행 관리", "위계", "책임자와 수행팀의 역할을 설명합니다.", "책임자 1명 · 팀 2–6개", ["책임자", "팀명", "역할"], ["선은 보고 관계를 뜻합니다.", "인력 실명은 해당 제출 규정에 따라 표시합니다."], { ...E, kind: "organization", title: "역할과 책임이 명확한 수행조직", subtitle: "프로젝트 책임자를 중심으로 분야별 역할을 배분", items: [{ title: "프로젝트 책임자", body: "통합 관리 · 의사결정", icon: "staffing" }, { title: "업무·설계팀", body: `요구사항 분석
업무·화면 설계`, icon: "workflow-design" }, { title: "개발·연계팀", body: `기능 구현
데이터·시스템 연계`, icon: "integration" }, { title: "품질·검증팀", body: `시험 계획
결함·품질 관리`, icon: "quality" }, { title: "데이터팀", body: `원천 분석
이관 대사`, icon: "data-migration" }, { title: "운영지원팀", body: `인수 교육
문의 대응`, icon: "maintenance" }] }),
  C("risk-response", "위험과 대응", "수행 관리", "대응", "위험별 영향과 대응 방안을 연결합니다.", "2–6개 위험", ["위험", "영향", "대응"], ["위험과 대응을 일대일로 연결합니다.", "추정 영향은 확정 사실과 구분합니다."], { ...E, kind: "risk", title: "주요 위험과 대응 방향", headers: ["위험 요인", "예상 영향", "대응 방향"], items: [{ title: "원천 데이터 누락", body: "이관 결과 불일치", detail: "사전 진단·대사 검증" }, { title: "요구사항 변경", body: "범위·일정 변동", detail: "변경 영향 검토·승인" }, { title: "연계 지연", body: "통합 시험 지연", detail: "연계 일정 사전 협의" }, { title: "권한 과다", body: "접근 범위 확대", detail: "역할별 권한 점검" }, { title: "인수 누락", body: "운영 대응 지연", detail: "담당자별 인수 확인" }] }),
  C("project-evidence", "실적 · 근거 카드", "근거 제시", "근거", "프로젝트 경험과 적용 가능한 근거를 정리합니다.", "2–6개 사례", ["사업명", "수행 범위", "근거"], ["실제 수행 실적만 입력합니다.", "발주처 공개 범위와 블라인드 규정을 확인합니다."], { ...E, kind: "evidence", title: "경험과 근거를 함께 제시합니다", subtitle: "아래 사례는 레이아웃 검토를 위한 가상 예시", items: [{ title: "업무 포털 구축", body: "화면·승인 절차 설계", detail: "화면 설계서", category: "근거 자료 예시", icon: "legacy-server" }, { title: "데이터 통합", body: "기준 정비·이관 검증", detail: "이관 대사표", category: "근거 자료 예시", icon: "data-migration" }, { title: "성과관리 구축", body: "목표·실적 관리 구현", detail: "기능 검수 기록", category: "근거 자료 예시", icon: "performance-target" }, { title: "권한 체계 정비", body: "역할별 권한 구성", detail: "권한 점검표", category: "근거 자료 예시", icon: "security" }] }),
  C("option-table", "대안 비교표", "근거 제시", "비교", "동일한 평가 기준으로 대안을 비교합니다.", "3개 기준 · 2개 대안", ["비교 기준", "대안 A", "대안 B"], ["같은 단위·범위로 비교합니다.", "선정 이유는 근거와 함께 설명합니다."], { ...E, kind: "table", title: "같은 기준으로 비교하는 대안", headers: ["비교 기준", "대안 A", "대안 B"], items: [{ title: "전환 방식", body: "단계별 전환", detail: "일괄 전환" }, { title: "운영 방식", body: "기존·신규 병행", detail: "전환 시점 일원화" }, { title: "확인 사항", body: "단계 간 연계 관리", detail: "전환 시점 집중 검증" }] }),
  C("screen-explanation", "화면 · 기능 설명", "근거 제시", "주석", "화면 이미지와 주요 기능 설명을 함께 배치합니다.", "화면 1개 · 설명 2–6개 · 위치 표시 최대 5개", ["화면 이미지·대체 텍스트", "기능 설명"], ["위치 표시는 이미지 원본 기준의 백분율 좌표를 사용합니다.", "실제 화면 이미지를 입력하면 원본 비율을 유지합니다."], { ...E, kind: "screen", title: "경영평가 화면에서 확인하는 다섯 영역", subtitle: "화면의 번호와 오른쪽 기능 설명을 함께 확인합니다.", screen: { src: "/presentation/samples/assessment.png", alt: "경영평가 화면 구성 예시" }, items: [
    { title: "조회 조건", body: "연도와 부서를 선택합니다.", point: { x: 94, y: 24 } },
    { title: "총괄표", body: "부문별 목표와 상태를 확인합니다.", point: { x: 92, y: 49 } },
    { title: "추이", body: "기간별 평가 흐름을 비교합니다.", point: { x: 47, y: 72 } },
    { title: "과제 현황", body: "진행 중인 과제를 확인합니다.", point: { x: 94, y: 72 } },
    { title: "지적사항", body: "검토 의견과 후속 조치를 봅니다.", point: { x: 94, y: 89 } }
  ] })
], ve = V.find((e) => e.id === "scenic-cover");
ve.props.background = "/presentation/samples/jeju-sunset.webp";
ve.props.source = "배경 사진: JDC 제안요약서 원본 1쪽 · 제목은 레이아웃 예시";
V.forEach((e, s) => {
  e.props.page = s + 1;
});
function fe(e) {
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
      if (u.values.length !== o.categories.length || u.values.some((g) => !Number.isFinite(g) || g < 0) || Math.abs(u.values.reduce((g, y) => g + y, 0) - 100) > 0.01) throw Error("행별 비율 합계는 100%여야 합니다.");
    if (o.trend && (o.trend.length < 2 || o.trend.length > 12 || o.trend.some((u) => !u.label.trim() || !Number.isFinite(u.value))))
      throw Error("추이는 이름과 값이 있는 2–12개 시점이 필요합니다.");
  }
  if (e.kind === "screen") {
    const o = e.items.flatMap((u) => u.point ? [u.point] : []);
    if (o.length > 5 || o.some((u) => ![u.x, u.y].every((g) => Number.isFinite(g) && g >= 0 && g <= 100))) throw Error("화면 표시는 최대 5개이며 좌표는 0–100%입니다.");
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
    if (!e.layers || e.layers.length < 3 || e.layers.length > (o ? 4 : 3) || e.layers.some((g) => g.nodes.length < (o ? 1 : 2) || g.nodes.length > 4)) throw Error("레이아웃의 계층 수와 노드 수를 확인하세요.");
    const u = e.layers.flatMap((g) => g.nodes.map((y) => y.id));
    if (new Set(u).size !== u.length) throw Error("노드 ID는 중복될 수 없습니다.");
    for (const g of e.connections ?? []) {
      const y = e.layers.findIndex((k) => k.nodes.some((L) => L.id === g.from)), v = e.layers.findIndex((k) => k.nodes.some((L) => L.id === g.to));
      if (y < 0 || v !== y + 1 || g.label.length > 10) throw Error("연결은 인접한 아래 계층으로 지정하고 라벨은 10자 이내로 작성하세요.");
    }
  }
}
V.push(...J);
V.push(...si);
const N = V.find((e) => e.id === "requirement-trace");
N.name = "요구사항 추적 · 연결 흐름형";
N.optional.push("traceVariant: flow | cards", "행별 highlight", "고객사 강조색 emphasisColor");
N.rules.push("연결 흐름형이 기본이며 화살표는 같은 요구사항의 설계·검증만 연결합니다.", "강조는 고객사 테마의 글자색과 굵기로만 표시합니다.", "설명이 긴 경우 요구사항별 카드형을 선택합니다.");
const U = N.props.data;
U.section = "수행 방법 / 요구사항 추적";
U.subtitle = "요구사항별 반영 위치와 검증 방법을 연결합니다.";
U.traceVariant = "flow";
U.takeawayHighlight = "같은 기록";
U.items.forEach((e, s) => {
  e.highlight = ["원문과 결과", "정의와 데이터", "시나리오별"][s], e.icon = ["deliverable", "data-migration", "people"][s];
});
V.push({ ...N, id: "requirement-trace-cards", name: "요구사항 추적 · 요구사항별 카드형", props: { ...N.props, data: { ...U, traceVariant: "cards" } } });
const ie = V.find((e) => e.id === "option-table");
V.find((e) => e.id === "strategy-sources").props.data.criteriaLabel = "전략에 연결할 기준";
const se = V.find((e) => e.id === "risk-response");
se.name = "위험과 대응 · 연결형";
se.optional.push("열 이름(headers)", "요약 강조 구절(takeawayHighlight)");
Object.assign(se.props.data, {
  section: "수행 관리 / 위험 대응",
  subtitle: "위험 요인과 예상 영향을 확인하고, 대응 기준으로 연결합니다.",
  takeaway: "위험을 사전에 확인하고, 대응 기준을 함께 관리합니다.",
  takeawayHighlight: "사전에 확인"
});
ie.name = "대안 비교표 · 양쪽 패널형";
ie.optional.push("대안별 부제(optionSubtitles)", "대안별 도식(optionVisuals)", "요약 강조 구절(takeawayHighlight)");
Object.assign(ie.props.data, {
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
  e.rules.push(...be), e.optional.push("processVariant: cards | rows", "continuesProcess: 前 장 절차 이어짐");
V.push(C("process-rows", "단계형 프로세스 · 가로 행형", "수행 방법", "순서", "실행 내용과 산출물을 가로로 비교하고 단계는 위에서 아래로 읽습니다.", "3–6단계", ["단계명", "실행 내용", "산출물"], be, { ...E, kind: "process", processVariant: "rows", section: "02 / 전략 정리", title: "전략 초안을 통합하고 실행 내용을 보존합니다", subtitle: "고객 과제 → 접근 방식 → 실행 과제 → 고객 효익을 연결합니다.", highlightLast: !0, takeaway: "전략 수를 맞추기 위해 서로 다른 실행을 억지로 합치지 않습니다.", takeawayHighlight: "서로 다른 실행", items: [{ title: "묶음별 생성", body: `관련 자료를 분할해
전략 초안 작성`, detail: "실행·산출물·검증", icon: "strategy" }, { title: "중복 통합", body: `유사 전략을 묶고
고유 실행은 보존`, detail: "통합 전략과 원본", icon: "integration" }, { title: "핵심 정리", body: `고객 변화 중심으로
상위 전략 구성`, detail: "핵심 메시지·세부안", icon: "performance-target" }, { title: "담당자 검토", body: `실행 가능성과
근거·연결 확인`, detail: "테마에 전달할 전략", icon: "verified" }] }));
const K = V.find((e) => e.id === "delivery-process");
K.capacity = "3–6단계 · 리본형";
K.optional.push("리본형(processVariant: ribbon)");
K.props.source = "JDC 제안요약서 v1.1 · 조직성과 관리 프로세스";
Object.assign(K.props.data, {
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
const ke = V.find((e) => e.id === "delivery-schedule");
ke.props.data.support = { variant: "rows", items: [
  { title: "착수 회의", text: "작업별 선행 조건과 책임자를 정합니다." },
  { title: "진척 점검", text: "예정일과 실제 완료일의 차이를 확인합니다." },
  { title: "일정 변경", text: "후속 작업의 영향과 조정 일자를 함께 기록합니다." }
] };
for (const e of [K, ke]) e.optional.push("하단 보조 영역(support): 카드 또는 번호 행 1–3개");
V.push(
  C("hierarchy-links", "계층 연결", "핵심 설명", "상하 연결", "상위 목표가 어느 조직과 개인의 목표로 이어지는지 보여줍니다.", "3–4층 · 층당 1–4개", ["계층", "노드", "연결"], ["입력한 연결만 표시합니다."], { ...E, kind: "hierarchy", title: "전사 목표에서 개인 목표까지", subtitle: "조직별 책임과 개인 목표의 연결 관계", layers: [
    { label: "전사", nodes: [{ id: "company", label: "서비스 품질 향상" }] },
    { label: "조직", nodes: [{ id: "ops", label: "운영 안정성" }, { id: "service", label: "이용자 지원" }] },
    { label: "개인", nodes: [{ id: "check", label: "예방 점검" }, { id: "recover", label: "복구 대응" }, { id: "help", label: "문의 처리" }] }
  ], connections: [{ from: "company", to: "ops", label: "" }, { from: "company", to: "service", label: "" }, { from: "ops", to: "check", label: "" }, { from: "ops", to: "recover", label: "" }, { from: "service", to: "help", label: "" }] }),
  C("role-screens", "역할별 화면", "핵심 설명", "역할 비교", "같은 업무에 참여하는 역할별 화면과 행동을 비교합니다.", "화면 2–3개", ["역할", "화면·대체 텍스트", "행동"], ["역할마다 실제로 수행하는 행동을 한 줄로 작성합니다."], { ...E, kind: "role-screens", title: "교육 신청에서 과정 운영까지", subtitle: "역할별 업무 화면 구성 예시", items: [
    { title: "직원", body: "과정을 선택해 교육을 신청합니다.", screen: { src: "/presentation/samples/employee.png", alt: "직원 교육 신청 목록" } },
    { title: "부서장", body: "부서원의 신청을 검토하고 승인합니다.", screen: { src: "/presentation/samples/manager.png", alt: "부서장 교육 승인함" } },
    { title: "인사담당자", body: "과정별 출석과 결과를 관리합니다.", screen: { src: "/presentation/samples/hr.png", alt: "인사담당자 과정 운영 목록" } }
  ] }),
  C("cycle-flow", "순환 흐름", "수행 방법", "반복", "마지막 결과가 다음 계획으로 돌아가는 업무를 설명합니다.", "4–5단계", ["단계명", "활동"], ["마지막 단계와 첫 단계의 관계를 확인합니다."], { ...E, kind: "cycle", cycleLabel: "교육 운영", title: "교육 결과를 다음 계획에 반영합니다", subtitle: "교육 운영과 개인 경력개발계획(CDP)의 순환", items: [
    { title: "교육계획", body: "역량 목표 설정", icon: "strategy" },
    { title: "운영", body: "교육 참여와 이수", icon: "training" },
    { title: "결과", body: "성과와 의견 수집", icon: "analytics-review" },
    { title: "승인", body: "결과 검토·확정", icon: "verified" },
    { title: "CDP 반영", body: "다음 계획에 연결", icon: "workflow-design" }
  ] })
);
var de;
for (const e of V)
  ["diagram", "strategy", "comparison", "detailed", "chapter"].includes(e.renderer) && !["cover", "section"].includes(((de = e.props.data) == null ? void 0 : de.kind) ?? "") && e.optional.push("받침(support): 카드 또는 번호 행 최대 3개", "하단 띠(takeaway): 생략 가능");
const ne = C("tiered-performance", "성과관리 4층 계층도", "핵심 설명", "상하 연결", "평가 단위와 관리 항목을 층별로 설명합니다.", "3–4층", ["계층명", "관리 항목", "연결"], ["한 줄로 이어지는 계층은 단으로 표시합니다."], { ...E, kind: "hierarchy", title: "성과관리 체계" });
V.push(ne);
Object.assign(ne.props.data, {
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
ne.props.source = "JDC 제안요약서 v1.1 · 4단계 성과관리 체계";
V.push(C("coverage-analysis", "요구사항 커버리지와 분석 활용", "근거 제시", "구성비와 활용", "업무별 기능 충족 비율과 데이터를 활용하는 방법을 한 장에 연결합니다.", "비율 행 1–3개 · 분석 항목 1–3개", ["분류", "업무별 비율", "분석 활용"], ["비율 합계는 행마다 100%입니다.", "추이선은 시점별 측정값이 있을 때 표시합니다."], {
  ...E,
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
const di = V.find((e) => e.id === "parallel-message-cards"), T = di.props.data;
T.evidenceVariant = "illustrated-flow";
T.items.forEach((e, s) => {
  e.illustration = "/presentation/samples/work-" + ["collect", "align", "verify", "act"][s] + ".webp";
});
T.section = "추진 방향 / 자료 검증";
T.title = "원본 자료가 조치 계획이 되기까지";
T.subtitle = "검토 기록과 담당자를 남기는 네 가지 업무";
T.takeaway = "원본에서 검토 기록까지 연결해야 후속 조치의 근거를 찾을 수 있습니다.";
T.takeawayHighlight = "후속 조치의 근거";
const ui = {
  "section-cover-image": "coastal-walk",
  "chapter-divider": "sea-trail",
  "course-agenda": "village",
  "closing-promises": "evening",
  "scenic-cover": "sunset"
};
for (const e of V) {
  const s = ui[e.id];
  (s || !["section-cover", "detailed-cover", "detailed-section"].includes(e.id)) && (e.props.background = `/presentation/samples/jeju-${s ?? "ridge"}.webp`), e.props["data-proposal-family"] = e.group;
}
V.filter((e) => !["detailed-cover", "detailed-section"].includes(e.id));
const hi = ["src"], gi = { class: "pl-heading" }, yi = { "data-fit": "" }, mi = { "data-fit": "" }, pi = {
  class: "pl-subtitle",
  "data-fit": ""
}, bi = { class: "pl-cover-emphasis" }, vi = { class: "pl-body" }, fi = {
  key: 0,
  class: "pl-chapter",
  "data-fit": ""
}, ki = {
  key: 1,
  class: "pl-cover-line"
}, wi = {
  key: 7,
  class: "pl-architecture"
}, xi = {
  class: "pl-edges",
  viewBox: "0 0 944 376",
  role: "img",
  "aria-label": "계층 간 연결 관계"
}, $i = ["id"], Ai = ["d", "marker-end"], Li = ["x", "y"], Hi = ["data-level"], Mi = { "data-fit": "" }, Vi = { "data-fit": "" }, Ii = {
  key: 0,
  class: "screen-fit"
}, Zi = { class: "screen-image" }, Bi = ["src", "alt"], Ci = {
  key: 1,
  class: "pl-screen-placeholder"
}, Ei = { "data-fit": "" }, Si = { "data-fit": "" }, zi = { class: "pl-index" }, qi = { "data-fit": "" }, Di = { "data-fit": "" }, Fi = {
  key: 1,
  class: "pl-evidence",
  "data-fit": ""
}, Pi = {
  key: 0,
  class: "support-index"
}, ji = {
  key: 2,
  class: "pl-takeaway",
  "data-fit": ""
}, Ti = { class: "pl-takeaway-emphasis" }, Oi = { class: "pl-footer" }, Ri = /* @__PURE__ */ S({
  __name: "ProposalDiagramSlide",
  props: {
    data: {},
    iconStyle: { default: "illustrated" },
    background: { default: "/presentation/illustrated/jeju-background.png" },
    source: { default: X },
    page: { default: 1 }
  },
  setup(e) {
    const s = e;
    He(le, $(() => s.iconStyle)), Me(() => fe(s.data));
    const r = he().replace(/[^a-zA-Z0-9_-]/g, "") + "arrow", d = $(() => ["cover", "section"].includes(s.data.kind)), i = $(() => {
      const { kind: v, subtitle: k, subtitleHighlight: L } = s.data;
      if (v !== "cover" || !L) return null;
      const B = k.indexOf(L);
      return B < 0 ? null : { before: k.slice(0, B), phrase: L, after: k.slice(B + L.length) };
    }), c = $(() => {
      const { kind: v, takeaway: k, laneTakeawayHighlights: L } = s.data, B = v === "architecture" ? L : void 0;
      if (!B || !k) return [];
      const q = [], j = B.map((w, D) => ({
        text: w,
        column: D,
        start: k.indexOf(w)
      })).filter((w) => w.text && w.start >= 0).sort((w, D) => w.start - D.start);
      let m = 0;
      for (const w of j)
        w.start < m || (q.push({ text: k.slice(m, w.start) }, w), m = w.start + w.text.length);
      return q.length && q.push({ text: k.slice(m) }), q;
    }), h = ["var(--ds-blue600)", "var(--ds-teal700,#007580)", "var(--ds-navy700)", "var(--ds-orange700)"], o = $(() => {
      var k, L, B, q, j;
      const v = /* @__PURE__ */ new Map();
      (L = (k = s.data.layers) == null ? void 0 : k[1]) == null || L.nodes.forEach((m, w) => v.set(m.id, w));
      for (const m of ((q = (B = s.data.layers) == null ? void 0 : B[2]) == null ? void 0 : q.nodes) ?? []) {
        const w = (s.data.connections ?? []).filter((W) => W.to === m.id), D = new Set(w.map((W) => v.get(W.from))), oe = v.get((j = w[0]) == null ? void 0 : j.from);
        D.size === 1 && oe !== void 0 && v.set(m.id, oe);
      }
      return v;
    }), u = { "legacy-server": "server", people: "users", staffing: "user", organization: "network", "performance-target": "target", integration: "link", "data-migration": "database", deliverable: "file-text", "converted-data": "database" }, g = (v) => {
      const k = s.data.layers.findIndex((B) => B.nodes.some((q) => q.id === v)), L = s.data.layers[k].nodes;
      return { x: 148 + (L.findIndex((B) => B.id === v) + 0.5) * 796 / L.length, y: k * 132 };
    }, y = $(() => (s.data.connections ?? []).map((v) => ({ ...v, a: g(v.from), b: g(v.to), lane: o.value.get(v.from) ?? o.value.get(v.to) ?? 0 })));
    return (v, k) => {
      var L, B, q, j;
      return t(), l("section", {
        class: I(["pl-slide", ["pl-kind-" + e.data.kind, { "pl-dark": d.value, "pl-composed": (L = e.data.support) == null ? void 0 : L.items.length }]]),
        style: x(F(Se))
      }, [
        e.background ? (t(), l("img", {
          key: 0,
          class: "pl-background",
          src: F(R)(e.background),
          alt: ""
        }, null, 8, hi)) : b("", !0),
        k[3] || (k[3] = a("div", { class: "pl-wash" }, null, -1)),
        a("header", gi, [
          a("p", yi, n(e.data.section), 1),
          a("h1", mi, [
            e.data.kind === "cover" && e.data.coverEmphasis ? (t(), H(G, {
              key: 0,
              text: e.data.title,
              highlight: e.data.coverEmphasis,
              tone: "bold"
            }, null, 8, ["text", "highlight"])) : (t(), l(p, { key: 1 }, [
              A(n(e.data.title), 1)
            ], 64))
          ]),
          a("p", pi, [
            i.value ? (t(), l(p, { key: 0 }, [
              A(n(i.value.before), 1),
              a("strong", bi, n(i.value.phrase), 1),
              A(n(i.value.after), 1)
            ], 64)) : (t(), l(p, { key: 1 }, [
              A(n(e.data.subtitle), 1)
            ], 64))
          ])
        ]),
        a("main", vi, [
          e.data.kind === "section" ? (t(), l("div", fi, n(e.data.number), 1)) : e.data.kind === "cover" ? (t(), l("div", ki, n(e.data.takeaway), 1)) : e.data.kind === "process" ? (t(), H(qa, {
            key: 2,
            items: e.data.items,
            variant: e.data.processVariant,
            "highlight-last": e.data.highlightLast,
            "output-label": e.data.outputLabel,
            "reverse-label": e.data.reverseLabel
          }, null, 8, ["items", "variant", "highlight-last", "output-label", "reverse-label"])) : e.data.kind === "evidence" ? (t(), H(_a, {
            key: 3,
            "illustrated-flow": e.data.evidenceVariant === "illustrated-flow",
            compact: !!((B = e.data.support) != null && B.items.length),
            items: e.data.items,
            "criteria-label": e.data.criteriaLabel
          }, null, 8, ["illustrated-flow", "compact", "items", "criteria-label"])) : e.data.kind === "metrics" ? (t(), H(gl, {
            key: 4,
            items: e.data.items,
            variant: e.data.metricVariant,
            "primary-index": e.data.primaryMetricIndex,
            accent: e.data.emphasisColor
          }, null, 8, ["items", "variant", "primary-index", "accent"])) : e.data.kind === "coverage" && e.data.coverage ? (t(), H(xt, {
            key: 5,
            coverage: e.data.coverage,
            items: e.data.items
          }, null, 8, ["coverage", "items"])) : ["hierarchy", "role-screens", "cycle"].includes(e.data.kind) ? (t(), H(Pt, {
            key: 6,
            data: e.data
          }, null, 8, ["data"])) : e.data.kind === "architecture" ? (t(), l("div", wi, [
            (t(), l("svg", xi, [
              a("defs", null, [
                (t(), l(p, null, f(h, (m, w) => a("marker", {
                  key: w,
                  id: r + w,
                  style: x({ color: m }),
                  viewBox: "0 0 10 10",
                  refX: "8",
                  refY: "5",
                  markerWidth: "6",
                  markerHeight: "6",
                  orient: "auto-start-reverse"
                }, [...k[0] || (k[0] = [
                  a("path", {
                    d: "M0 0 L10 5 L0 10Z",
                    fill: "currentColor"
                  }, null, -1)
                ])], 12, $i)), 64))
              ]),
              (t(!0), l(p, null, f(y.value, (m, w) => (t(), l("g", { key: w }, [
                a("path", {
                  d: `M ${m.a.x} ${m.a.y + 80} L ${m.a.x} ${m.a.y + 106} L ${m.b.x} ${m.a.y + 106} L ${m.b.x} ${m.b.y - 4}`,
                  style: x({ stroke: h[m.lane] }),
                  "marker-end": `url(#${r}${m.lane})`
                }, null, 12, Ai),
                a("text", {
                  x: (m.a.x + m.b.x) / 2 + 8,
                  y: m.a.y + 111
                }, n(m.label), 9, Li)
              ]))), 128))
            ])),
            (t(!0), l(p, null, f(e.data.layers, (m, w) => (t(), l("div", {
              key: m.label,
              class: "pl-layer",
              "data-level": w
            }, [
              a("h2", Mi, n(m.label === "data" ? "데이터" : m.label), 1),
              a("div", {
                class: "pl-nodes",
                style: x({ gridTemplateColumns: `repeat(${m.nodes.length},1fr)` })
              }, [
                (t(!0), l(p, null, f(m.nodes, (D) => (t(), l("article", {
                  key: D.id,
                  style: x({ "--lane": h[o.value.get(D.id) ?? -1] || "var(--ds-navy700)" })
                }, [
                  D.lineIcon || D.icon ? (t(), H(Ce, {
                    key: 0,
                    name: D.lineIcon || u[D.icon || ""] || "layers",
                    size: 40,
                    "stroke-width": 1.7,
                    "aria-hidden": "true"
                  }, null, 8, ["name"])) : b("", !0),
                  a("strong", Vi, n(D.label), 1)
                ], 4))), 128))
              ], 4)
            ], 8, Hi))), 128))
          ])) : e.data.kind === "timeline" ? (t(), H(xl, {
            key: 8,
            months: e.data.months,
            tracks: e.data.tracks
          }, null, 8, ["months", "tracks"])) : e.data.kind === "organization" ? (t(), H(Sl, {
            key: 9,
            items: e.data.items
          }, null, 8, ["items"])) : e.data.kind === "trace" ? (t(), H(la, {
            key: 10,
            rows: e.data.items,
            headers: e.data.headers,
            variant: e.data.traceVariant,
            accent: e.data.emphasisColor
          }, null, 8, ["rows", "headers", "variant", "accent"])) : e.data.kind === "table" ? (t(), H(Jl, {
            key: 11,
            items: e.data.items,
            headers: e.data.headers,
            subtitles: e.data.optionSubtitles,
            visuals: e.data.optionVisuals
          }, null, 8, ["items", "headers", "subtitles", "visuals"])) : e.data.kind === "risk" ? (t(), H(ii, {
            key: 12,
            items: e.data.items,
            headers: e.data.headers
          }, null, 8, ["items", "headers"])) : e.data.kind === "screen" ? (t(), l("div", {
            key: 13,
            class: I(["pl-screen", { dense: e.data.items.length > 3 }])
          }, [
            a("figure", null, [
              e.data.screen ? (t(), l("div", Ii, [
                a("div", Zi, [
                  a("img", {
                    src: F(R)(e.data.screen.src),
                    alt: e.data.screen.alt
                  }, null, 8, Bi),
                  (t(!0), l(p, null, f(e.data.items, (m, w) => (t(), l(p, { key: w }, [
                    m.point ? (t(), l("b", {
                      key: 0,
                      class: "screen-pin",
                      style: x({ left: `clamp(13px,${m.point.x}%,calc(100% - 13px))`, top: `clamp(13px,${m.point.y}%,calc(100% - 13px))` })
                    }, n(w + 1), 5)) : b("", !0)
                  ], 64))), 128))
                ])
              ])) : (t(), l("div", Ci, [
                M(Z, {
                  name: "legacy-server",
                  size: 140
                }),
                k[1] || (k[1] = a("strong", null, "화면 이미지 영역", -1)),
                k[2] || (k[2] = a("p", null, "실제 서비스 화면으로 교체", -1))
              ])),
              a("figcaption", null, n(((q = e.data.screen) == null ? void 0 : q.alt) || "화면 미등록 · 설명용 자리 표시"), 1)
            ]),
            a("ol", null, [
              (t(!0), l(p, null, f(e.data.items, (m, w) => (t(), l("li", { key: w }, [
                a("span", null, n(String(w + 1).padStart(2, "0")), 1),
                a("h2", Ei, [
                  A(n(m.title), 1),
                  M(P, {
                    text: m.badge
                  }, null, 8, ["text"])
                ]),
                a("p", Si, n(m.body), 1)
              ]))), 128))
            ])
          ], 2)) : (t(), l("div", {
            key: 14,
            class: I(["pl-cards", { dense: e.data.items.length > 3 }]),
            style: x({ gridTemplateColumns: `repeat(${e.data.items.length > 3 ? Math.ceil(e.data.items.length / 2) : e.data.items.length},minmax(0,1fr))` })
          }, [
            (t(!0), l(p, null, f(e.data.items, (m, w) => (t(), l("article", {
              key: w,
              class: "pl-panel"
            }, [
              a("span", zi, n(String(w + 1).padStart(2, "0")), 1),
              m.icon ? (t(), H(Z, {
                key: 0,
                name: m.icon,
                size: 132
              }, null, 8, ["name"])) : b("", !0),
              a("h2", qi, [
                A(n(m.title), 1),
                M(P, {
                  text: m.badge
                }, null, 8, ["text"])
              ]),
              a("p", Di, n(m.body), 1),
              m.detail ? (t(), l("strong", Fi, n(m.detail), 1)) : b("", !0)
            ]))), 128))
          ], 6))
        ]),
        (j = e.data.support) != null && j.items.length ? (t(), l("ol", {
          key: 1,
          class: I(["pl-support", e.data.support.variant]),
          "aria-label": "보조 설명"
        }, [
          (t(!0), l(p, null, f(e.data.support.items, (m, w) => (t(), l("li", { key: w }, [
            e.data.support.variant === "rows" ? (t(), l("span", Pi, n(String(w + 1).padStart(2, "0")), 1)) : b("", !0),
            m.icon && e.data.support.variant === "cards" ? (t(), H(Z, {
              key: 1,
              name: m.icon,
              size: 46
            }, null, 8, ["name"])) : b("", !0),
            a("strong", null, n(m.title), 1),
            a("span", null, [
              M(G, {
                text: m.text,
                highlight: m.highlight,
                tone: "bold"
              }, null, 8, ["text", "highlight"])
            ])
          ]))), 128))
        ], 2)) : b("", !0),
        e.data.takeaway && !d.value ? (t(), l("aside", ji, [
          c.value.length ? (t(!0), l(p, { key: 0 }, f(c.value, (m, w) => (t(), l(p, { key: w }, [
            m.column !== void 0 ? (t(), l("strong", {
              key: 0,
              style: x({ color: h[m.column] })
            }, n(m.text), 5)) : (t(), l(p, { key: 1 }, [
              A(n(m.text), 1)
            ], 64))
          ], 64))), 128)) : e.data.takeawayHighlight && e.data.takeaway.includes(e.data.takeawayHighlight) ? (t(), l(p, { key: 1 }, [
            A(n(e.data.takeaway.slice(0, e.data.takeaway.indexOf(e.data.takeawayHighlight))), 1),
            a("strong", Ti, n(e.data.takeawayHighlight), 1),
            A(n(e.data.takeaway.slice(e.data.takeaway.indexOf(e.data.takeawayHighlight) + e.data.takeawayHighlight.length)), 1)
          ], 64)) : (t(), l(p, { key: 2 }, [
            A(n(e.data.takeaway), 1)
          ], 64))
        ])) : b("", !0),
        a("footer", Oi, [
          a("span", null, n(e.source), 1),
          a("span", null, n(String(e.page).padStart(2, "0")), 1)
        ])
      ], 6);
    };
  }
}), Ni = /* @__PURE__ */ z(Ri, [["__scopeId", "data-v-0a3b0136"]]), Ui = 1, O = Y.canvas, Gi = me.map((e) => e.id), re = { path: "source", label: "출처 문구", type: "text", maxLength: 130, hint: "근거 문서·페이지. 비우면 출처를 표시하지 않습니다." }, ce = (e = 30) => [
  { path: "data.section", label: "상단 라벨", type: "text", maxLength: e, hint: "장 번호 / 장 이름" },
  { path: "data.title", label: "제목", type: "text", required: !0, maxLength: 48 },
  { path: "data.subtitle", label: "부제", type: "text", maxLength: 60 },
  { path: "data.takeaway", label: "하단 핵심 문장", type: "text", maxLength: 45 },
  { path: "data.takeawayHighlight", label: "하단 강조 구절", type: "text", maxLength: 20, hint: "하단 핵심 문장 안에 그대로 들어 있는 구절" }
], Ji = (e) => {
  const s = V.find((r) => r.id === e);
  if (!s) throw new Error(`레이아웃을 찾을 수 없습니다: ${e}`);
  return s;
}, _ = (e, s) => {
  const r = Ji(e);
  return { id: r.id, name: r.name, group: r.group, relation: r.relation, purpose: r.purpose, capacity: r.capacity, rules: r.rules, renderer: r.renderer, canvas: { width: O.width, height: r.height }, schemaVersion: Ui, fields: s, sample: structuredClone(r.props) };
}, Ki = [
  _("section-cover", [
    { path: "chapters", label: "발표 목차", type: "list", required: !0, minItems: 3, maxItems: 7, hint: "덱의 대목차에서 자동으로 채웁니다.", fields: [{ path: "id", label: "장 ID", type: "text", required: !0 }, { path: "title", label: "장 이름", type: "text", required: !0, maxLength: 14 }] },
    { path: "activeId", label: "현재 장 ID", type: "text", required: !0 },
    { path: "title", label: "핵심 문구", type: "text", required: !0, maxLength: 24 },
    { path: "emphasis", label: "강조 문구", type: "text", maxLength: 24 },
    { path: "description", label: "설명", type: "textarea", maxLength: 70, hint: "두 줄 이내" },
    { path: "footer", label: "하단 문구", type: "text", maxLength: 40 }
  ]),
  _("parallel-message-cards", [
    ...ce(),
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
    re
  ]),
  _("focus-process", [
    ...ce(),
    { path: "data.highlightLast", label: "마지막 단계 강조", type: "boolean", hint: "마지막 단계가 실제 최종 판단·승인일 때만" },
    { path: "data.items", label: "단계", type: "list", required: !0, minItems: 3, maxItems: 4, fields: [
      { path: "title", label: "단계명", type: "text", required: !0, maxLength: 20 },
      { path: "badge", label: "구분 표시", type: "text" },
      { path: "stageLabel", label: "단계 라벨", type: "text", maxLength: 12 },
      { path: "body", label: "본문", type: "textarea", required: !0, maxLength: 60 },
      { path: "detail", label: "산출물", type: "text", maxLength: 35 },
      { path: "icon", label: "아이콘", type: "icon" }
    ] },
    re
  ])
], Xi = {
  "parallel-message-cards": { data: { kind: "evidence" } },
  "focus-process": { data: { kind: "process", processVariant: "cards" } }
};
function we(e, s) {
  const r = JSON.parse(JSON.stringify(s)), d = Xi[e];
  return d != null && d.data && (r.data = { ...r.data ?? {}, ...d.data }), r;
}
const xe = Object.fromEntries(Ki.map((e) => [e.id, e]));
function Yi(e, s) {
  return s.split(".").reduce((r, d) => r == null ? void 0 : r[d], e);
}
function $e(e, s, r, d) {
  for (const i of e) {
    const c = Yi(s, i.path), h = r + i.label;
    if (i.type === "list") {
      const o = Array.isArray(c) ? c : [];
      if (i.required && !o.length) {
        d.push(`${h}이(가) 필요합니다.`);
        continue;
      }
      (i.minItems != null && o.length < i.minItems || i.maxItems != null && o.length > i.maxItems) && d.push(`${h}은(는) ${i.minItems ?? 0}–${i.maxItems ?? "∞"}개가 필요합니다. 현재 ${o.length}개`), o.forEach((u, g) => $e(i.fields ?? [], u, `${h} ${g + 1} · `, d));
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
    i.required && !c.trim() && d.push(`${h}을(를) 입력하세요.`), i.maxLength && c.length > i.maxLength && d.push(`${h}은(는) ${i.maxLength}자 이내로 작성하세요. 현재 ${c.length}자`), i.type === "icon" && !Gi.includes(c) && d.push(`${h}: 등록되지 않은 아이콘입니다 (${c}).`);
  }
}
function Wi(e, s) {
  var i;
  const r = xe[e];
  if (!r) return [`지원하지 않는 레이아웃입니다: ${e}`];
  if (!s || typeof s != "object") return ["장표 내용이 없습니다."];
  const d = [];
  if (s = we(e, s), $e(r.fields, s, "", d), r.id === "section-cover") {
    const c = s;
    (i = c.chapters) != null && i.length && !c.chapters.some((h) => h.id === c.activeId) && d.push("현재 장 ID가 발표 목차에 없습니다.");
  }
  if (r.renderer === "diagram" && !d.length)
    try {
      fe(s.data);
    } catch (c) {
      d.push(c instanceof Error ? c.message : String(c));
    }
  return d;
}
const Qi = ["data-layout"], _i = {
  key: 1,
  class: "presentation-slide-issues",
  role: "alert"
}, es = /* @__PURE__ */ S({
  __name: "PresentationSlide",
  props: {
    layoutId: {},
    content: {},
    accentColor: {},
    page: { default: 1 },
    interactive: { type: Boolean, default: !0 }
  },
  setup(e) {
    const s = e, r = $(() => /^#[0-9a-f]{6}$/i.test(s.accentColor ?? "") ? s.accentColor : void 0), d = { "section-cover": Ke, diagram: Ni }, i = $(() => xe[s.layoutId]), c = $(() => Wi(s.layoutId, s.content)), h = $(() => i.value ? d[i.value.renderer] : void 0), o = $(() => {
      var k;
      return ((k = i.value) == null ? void 0 : k.canvas.height) ?? O.height;
    }), u = $(() => {
      var L;
      const k = we(s.layoutId, s.content);
      return ((L = i.value) == null ? void 0 : L.renderer) === "diagram" ? { source: "", ...k, page: s.page } : { ...k, height: o.value };
    }), g = ee(), y = ee(O.width);
    let v;
    return Ve(() => {
      v = new ResizeObserver(([k]) => {
        y.value = k.contentRect.width;
      }), g.value && v.observe(g.value);
    }), Ie(() => v == null ? void 0 : v.disconnect()), (k, L) => {
      var B;
      return t(), l("div", {
        ref_key: "host",
        ref: g,
        class: "presentation-slide",
        style: x({ "--presentation-accent": r.value, "--cover-gradient-mid": r.value ? "color-mix(in srgb, var(--presentation-accent), #031328 55%)" : void 0, aspectRatio: `${F(O).width}/${o.value}` }),
        "data-layout": e.layoutId
      }, [
        h.value && !c.value.length ? (t(), l("div", {
          key: 0,
          class: I(["presentation-slide-canvas", { "is-static": !e.interactive }]),
          style: x({ width: `${F(O).width}px`, height: `${o.value}px`, transform: `scale(${y.value / F(O).width})` })
        }, [
          (t(), H(Ze(h.value), Be(u.value, {
            "data-proposal-family": (B = i.value) == null ? void 0 : B.group
          }), null, 16, ["data-proposal-family"]))
        ], 6)) : (t(), l("div", _i, [
          L[0] || (L[0] = a("strong", null, "장표를 그릴 수 없습니다", -1)),
          a("ul", null, [
            (t(!0), l(p, null, f(c.value, (q) => (t(), l("li", { key: q }, n(q), 1))), 128))
          ])
        ]))
      ], 12, Qi);
    };
  }
}), is = /* @__PURE__ */ z(es, [["__scopeId", "data-v-60b27b5a"]]);
export {
  Ui as PRESENTATION_SCHEMA_VERSION,
  is as PresentationSlide,
  Wi as checkSlideContent,
  Yi as getPath,
  me as illustrationAssets,
  Gi as illustrationIds,
  R as presentationAssetUrl,
  O as presentationCanvas,
  xe as presentationLayoutById,
  Ki as presentationLayouts,
  ls as setPresentationAssetBase,
  we as withFixedContent
};
