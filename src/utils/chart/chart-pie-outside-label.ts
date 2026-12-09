/**
 * 원형 차트 바깥 라벨
 * - 작은 조각의 비율 글자가 조각 안에서 서로 겹쳐 읽히지 않을 때 원 밖으로 빼서 보여 준다.
 * - style 'line': 조각에서 바깥으로 뺀 선을 꺾어 가로선으로 잇고 그 끝에 글자를 둔다(보고서형 도넛 차트). 선은 조각 색.
 * - style 'dot' : 조각 바깥 끝에 점을 찍고 바로 바깥에 글자를 둔다. 몰린 글자는 원 둘레를 따라 부채꼴로 벌린다(연결선 없음).
 * @module PieOutsideLabel
 */
import type { ArcElement, Chart, Plugin } from 'chart.js'

export type PieDataLabelPosition = 'inside' | 'outside' | 'auto'
export type PieOutsideLabelStyle = 'line' | 'dot'

/** auto 모드에서 이 비율(%) 미만 조각은 바깥으로 뺀다. */
export const DEFAULT_OUTSIDE_LABEL_THRESHOLD = 8
/** line: 조각 끝에서 꺾이는 지점까지 거리 — 길게 빼야 꺾임이 직각에 가깝게 또렷이 보인다 */
const ELBOW_OFFSET = 16
/** line: 꺾인 뒤 가로선 길이 */
const HORIZONTAL_LENGTH = 22
/** 선 끝과 글자 사이 간격 */
const TEXT_GAP = 4
/** dot: 조각 끝에서 글자까지 거리 */
const DOT_TEXT_OFFSET = 8
/** 12시·6시 근처(이 각도 이내) 라벨은 덜 붐비는 쪽으로 옮길 수 있다. */
const NEAR_VERTICAL = Math.sin((25 * Math.PI) / 180)
const LINE_COLOR = '#aab3c0'

export interface PieOutsideLabelOptions {
  fontSize: number
  fontFamily: string
  /** 글자색. 비우면 테마 본문 글자색(--color-text-primary, 기본 #4d5462) — 제목색보다 연하고 범례보다 또렷하다.
   *  'slice'면 조각 색을 흰 바탕에서 읽힐 만큼(대비 4.5:1) 어둡게 만든 색 */
  color?: string
  style?: PieOutsideLabelStyle
}

function relativeLuminance(r: number, g: number, b: number) {
  const channel = (v: number) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/**
 * 조각 색을 같은 색조로 어둡게 만들어 흰 바탕 글자 대비 4.5:1(WCAG AA) 이상이 되게 한다.
 * 연한 색(하늘·주황)도 같은 계열로 읽히되 글자로는 충분히 진해진다.
 */
export function readableSliceColor(color: string, fallback = '#1e2124') {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(color || '').trim())
  if (!match) return fallback
  const hex = match[1]
  let r = parseInt(hex.slice(0, 2), 16)
  let g = parseInt(hex.slice(2, 4), 16)
  let b = parseInt(hex.slice(4, 6), 16)
  for (let i = 0; i < 40 && (1.05 / (relativeLuminance(r, g, b) + 0.05)) < 4.5; i += 1) {
    r = Math.floor(r * 0.94)
    g = Math.floor(g * 0.94)
    b = Math.floor(b * 0.94)
  }
  const toHex = (v: number) => v.toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

function labelTextColor(options: PieOutsideLabelOptions, sliceColor: string | undefined, themeColor: string) {
  if (options.color === 'slice') return readableSliceColor(sliceColor || '')
  return options.color || themeColor
}

/** 조각 비율(%)과 표시 방식으로 바깥 라벨 대상인지 판단한다. 값이 0인 조각은 라벨이 없다. */
export function isOutsidePieLabel(position: PieDataLabelPosition | undefined, percentage: number, threshold = DEFAULT_OUTSIDE_LABEL_THRESHOLD) {
  if (!(percentage > 0)) return false
  if (position === 'outside') return true
  if (position === 'auto') return percentage < threshold
  return false
}

/**
 * line 스타일: 라벨을 원의 왼쪽/오른쪽에 나눈다.
 * 12시·6시 근처 라벨은 한쪽에 2개 이상 더 몰리면 반대쪽으로 옮겨 세로로 길게 쌓이지 않게 한다.
 * @param angles 조각 중간 각도(Chart.js 기준 라디안, 12시 = -π/2)
 * @returns 각 라벨이 왼쪽이면 true
 */
export function assignLabelSides(angles: number[]): boolean[] {
  const isLeft = angles.map((angle) => Math.cos(angle) < 0)
  const nearVertical = (index: number) => Math.abs(Math.cos(angles[index])) < NEAR_VERTICAL
  for (let guard = 0; guard < angles.length; guard += 1) {
    const left = isLeft.filter(Boolean).length
    const right = isLeft.length - left
    if (Math.abs(left - right) < 2) break
    const fromLeft = left > right
    // 옮길 쪽과 가장 가까운(경계에 붙은) 라벨부터 옮겨야 선이 서로 엇갈리지 않는다.
    const candidates = angles
      .map((angle, index) => ({ index, x: Math.cos(angle) }))
      .filter((item) => isLeft[item.index] === fromLeft && nearVertical(item.index))
      .sort((a, b) => (fromLeft ? b.x - a.x : a.x - b.x))
    if (!candidates.length) break
    isLeft[candidates[0].index] = !fromLeft
  }
  return isLeft
}

/** 조각 값으로 Chart.js 배치(12시 시작 + rotation, 시계 방향)의 조각 중간 각도를 계산한다. */
export function getPieMidAngles(values: number[], rotationDeg = 0) {
  const total = values.reduce((sum, value) => sum + value, 0)
  const offset = -Math.PI / 2 + (rotationDeg * Math.PI) / 180
  let cumulative = 0
  return values.map((value) => {
    const mid = cumulative + value / 2
    cumulative += value
    return offset + (total > 0 ? (mid / total) * Math.PI * 2 : 0)
  })
}

/**
 * 작은 조각 묶음이 원의 9시 방향(왼쪽 옆)에 오도록 하는 회전 각도(도)를 구한다.
 * 12시에 몰리면 라벨 선이 위로 삐죽삐죽 솟지만, 옆에 오면 라벨이 위아래로 차곡차곡 쌓이고 선이 수평으로 곧게 나간다.
 * @returns 회전할 조각이 없으면 undefined
 */
export function getOutsideLabelRotation(values: number[], indexes: number[]): number | undefined {
  if (!indexes.length) return undefined
  const angles = getPieMidAngles(values)
  // 조각 중간 각도의 원형 평균 = 묶음의 가운데
  let sumSin = 0
  let sumCos = 0
  indexes.forEach((index) => {
    sumSin += Math.sin(angles[index])
    sumCos += Math.cos(angles[index])
  })
  if (Math.abs(sumSin) < 1e-9 && Math.abs(sumCos) < 1e-9) return undefined
  const center = Math.atan2(sumSin, sumCos)
  const deg = ((Math.PI - center) * 180) / Math.PI
  return Math.round((((deg % 360) + 360) % 360) * 10) / 10
}

/** 라벨이 원의 왼쪽/오른쪽 중 어디에 붙는지 미리 계산한다(여백 계산용). */
export function getPieLabelSides(values: number[], indexes: number[], style: PieOutsideLabelStyle = 'line', rotationDeg = 0) {
  const angles = getPieMidAngles(values, rotationDeg)
  const picked = indexes.map((index) => angles[index])
  // 12시·6시 근처(위·아래) 라벨이 있을 때만 위아래 여백이 필요하다. 9시·3시 쪽 라벨은 원 높이 안에 들어간다.
  const vertical = picked.some((angle) => Math.abs(Math.sin(angle)) > 0.8)
  if (style === 'dot') {
    // 점 스타일은 글자가 원 둘레를 따라 놓여 위·아래 라벨도 좌우로 퍼질 수 있으므로 양쪽을 연다.
    return { left: picked.length > 0, right: picked.length > 0, vertical: true }
  }
  const sides = assignLabelSides(picked)
  return { left: sides.some(Boolean), right: sides.some((side) => !side), vertical }
}

/** 바깥 라벨이 들어갈 여백: 라벨이 있는 쪽만 연다. */
export function getOutsideLabelPadding(maxTextWidth: number, fontSize: number, sides: { left: boolean; right: boolean; vertical?: boolean } = { left: true, right: true }, style: PieOutsideLabelStyle = 'line') {
  const base = 6
  if (style === 'dot') {
    const side = Math.ceil(DOT_TEXT_OFFSET + maxTextWidth + 4)
    const vertical = Math.ceil(DOT_TEXT_OFFSET + fontSize + 4)
    return { left: sides.left ? side : base, right: sides.right ? side : base, top: vertical, bottom: vertical }
  }
  const side = Math.ceil(ELBOW_OFFSET + HORIZONTAL_LENGTH + TEXT_GAP + maxTextWidth + 2)
  // 위·아래 라벨이 없으면 위아래 여백을 기본값으로 둬 원 크기를 최대한 유지한다.
  const vertical = sides.vertical === false ? base : Math.ceil(fontSize / 2 + ELBOW_OFFSET)
  return {
    left: sides.left ? side : base,
    right: sides.right ? side : base,
    top: vertical,
    bottom: vertical,
  }
}

/**
 * 한쪽(좌/우) 라벨의 세로 위치를 겹치지 않게 펼친다.
 * 위에서부터 최소 간격만큼 아래로 밀고, 아래 경계를 넘으면 다시 위로 끌어올린다.
 */
export function spreadLabelY(ys: number[], minGap: number, top: number, bottom: number): number[] {
  const order = ys.map((y, index) => ({ y, index })).sort((a, b) => a.y - b.y)
  const placed = order.map((item) => item.y)
  for (let i = 0; i < placed.length; i += 1) {
    const min = i === 0 ? top : placed[i - 1] + minGap
    if (placed[i] < min) placed[i] = min
  }
  for (let i = placed.length - 1; i >= 0; i -= 1) {
    const max = i === placed.length - 1 ? bottom : placed[i + 1] - minGap
    if (placed[i] > max) placed[i] = max
  }
  const result = new Array<number>(ys.length)
  order.forEach((item, i) => { result[item.index] = placed[i] })
  return result
}

/**
 * dot 스타일: 원 둘레 위 라벨 각도를 필요한 간격만큼 벌린다.
 * 몰린 라벨 묶음은 원래 각도의 가운데를 기준으로 부채꼴로 펼쳐 한쪽으로 쏠리지 않게 한다.
 * @param angles 원래 각도(라디안)
 * @param gaps 각 라벨이 이웃과 떨어져야 하는 최소 각도(라디안)
 */
export function spreadLabelAngles(angles: number[], gaps: number[]): number[] {
  const n = angles.length
  if (n < 2) return angles.slice()
  const TAU = Math.PI * 2
  const norm = (angle: number) => ((angle % TAU) + TAU) % TAU
  const order = angles.map((angle, index) => ({ angle: norm(angle), index })).sort((a, b) => a.angle - b.angle)
  // 가장 넓게 빈 곳을 시작점으로 삼아 원의 이음매(12시)를 넘는 묶음도 한 줄로 다룬다.
  let start = 0
  let widest = -1
  order.forEach((item, i) => {
    const next = order[(i + 1) % n]
    const gap = i === n - 1 ? next.angle + TAU - item.angle : next.angle - item.angle
    if (gap > widest) { widest = gap; start = (i + 1) % n }
  })
  const seq = order.slice(start).concat(order.slice(0, start)).map((item, i) => ({
    index: item.index,
    angle: i > 0 && start > 0 && item.angle < order[start].angle ? item.angle + TAU : item.angle,
  }))
  const need = (a: number, b: number) => (gaps[seq[a].index] + gaps[seq[b].index]) / 2

  // 겹치는 이웃을 묶음으로 합치고, 묶음은 원래 각도 평균을 중심으로 펼친다.
  let clusters = seq.map((item, i) => ({ from: i, to: i, center: item.angle }))
  const layout = (cluster: { from: number; to: number; center: number }) => {
    let span = 0
    for (let i = cluster.from; i < cluster.to; i += 1) span += need(i, i + 1)
    const positions: number[] = []
    let current = cluster.center - span / 2
    for (let i = cluster.from; i <= cluster.to; i += 1) {
      positions.push(current)
      if (i < cluster.to) current += need(i, i + 1)
    }
    return positions
  }
  for (let guard = 0; guard < n; guard += 1) {
    let merged = false
    const next: typeof clusters = []
    clusters.forEach((cluster) => {
      const prev = next[next.length - 1]
      if (prev) {
        const prevEnd = layout(prev).at(-1) as number
        const curStart = layout(cluster)[0]
        if (curStart - prevEnd < need(prev.to, cluster.from)) {
          const from = prev.from
          const to = cluster.to
          let sum = 0
          for (let i = from; i <= to; i += 1) sum += seq[i].angle
          next[next.length - 1] = { from, to, center: sum / (to - from + 1) }
          merged = true
          return
        }
      }
      next.push(cluster)
    })
    clusters = next
    if (!merged) break
  }
  const result = new Array<number>(n)
  clusters.forEach((cluster) => {
    layout(cluster).forEach((angle, i) => { result[seq[cluster.from + i].index] = angle })
  })
  return result
}

interface OutsideLabel {
  index: number
  mid: number
  x: number
  y: number
  radius: number
  text: string
  width: number
}

/** 실제 조각 위치를 사용해 그리므로 애니메이션·리사이즈·범례 토글에 그대로 따라간다. */
export function createPieOutsideLabelPlugin(
  isOutside: (index: number) => boolean,
  format: (index: number) => string,
  options: PieOutsideLabelOptions,
): Plugin<'pie'> {
  return {
    id: 'pieOutsideLabel',
    afterDatasetsDraw(chart: Chart<'pie'>) {
      const meta = chart.getDatasetMeta(0)
      const colors = (chart.data.datasets[0]?.backgroundColor ?? []) as string[]
      const { ctx } = chart
      // 기본 글자색은 테마 본문 글자색 — 제목색(#1e2124)보다 차분하고 범례(#64748b)보다 또렷하다.
      const theme = chart.canvas && typeof getComputedStyle === 'function' ? getComputedStyle(chart.canvas) : undefined
      const textColor = theme?.getPropertyValue('--color-text-primary').trim() || '#4d5462'
      ctx.save()
      ctx.font = `600 ${options.fontSize}px ${options.fontFamily}, sans-serif`

      const labels: OutsideLabel[] = []
      meta.data.forEach((element, index) => {
        if (!isOutside(index) || !chart.getDataVisibility(index)) return
        const { x, y, startAngle, endAngle, outerRadius } = (element as ArcElement).getProps(['x', 'y', 'startAngle', 'endAngle', 'outerRadius'], true) as any
        if (!(outerRadius > 0) || endAngle - startAngle <= 0) return
        const text = format(index)
        labels.push({ index, mid: (startAngle + endAngle) / 2, x, y, radius: outerRadius, text, width: ctx.measureText(text).width })
      })
      if (!labels.length) {
        ctx.restore()
        return
      }

      if (options.style === 'dot') drawDotLabels(ctx, labels, colors, options, textColor)
      else drawLineLabels(ctx, labels, { height: chart.height }, colors, options, textColor)
      ctx.restore()
    },
  }
}

/** line: 조각 끝 → 원 둘레의 꺾임점 → 가로선 → 좌·우 세로줄에 맞춘 글자 */
function drawLineLabels(ctx: CanvasRenderingContext2D, labels: OutsideLabel[], area: { height: number }, colors: string[], options: PieOutsideLabelOptions, textColor: string) {
  const lineHeight = options.fontSize + 4
  // 글자가 캔버스 밖으로 잘리지 않는 범위 안에서 세로로 펼친다.
  const top = options.fontSize / 2 + 1
  const bottom = area.height - options.fontSize / 2 - 1
  const sides = assignLabelSides(labels.map((label) => label.mid))

  ctx.textBaseline = 'middle'
  ctx.lineWidth = 1
  ctx.lineJoin = 'round'
  ;[true, false].forEach((isLeft) => {
    const side = labels.filter((_, i) => sides[i] === isLeft)
    if (!side.length) return
    const ring = side[0].radius + ELBOW_OFFSET
    // 원래 위치는 조각 방향의 꺾임점 높이. 옮겨 온 12시 근처 라벨도 같은 높이에서 시작한다.
    const ys = spreadLabelY(side.map((label) => label.y + Math.sin(label.mid) * ring), lineHeight, top, bottom)
    const elbowXs = ys.map((labelY, i) => {
      const dy = labelY - side[i].y
      const dx = Math.abs(dy) < ring ? Math.sqrt(ring * ring - dy * dy) : 0
      return isLeft ? side[i].x - dx : side[i].x + dx
    })
    // 쌓인 라벨은 가장 바깥 꺾임점 기준 한 세로줄에 맞춰 가지런히 놓는다.
    const columnX = isLeft ? Math.min(...elbowXs) - HORIZONTAL_LENGTH : Math.max(...elbowXs) + HORIZONTAL_LENGTH
    side.forEach((label, i) => {
      const labelY = ys[i]
      const startX = label.x + Math.cos(label.mid) * label.radius
      const startY = label.y + Math.sin(label.mid) * label.radius
      // 꺾임점을 원 둘레(반지름+간격) 위에 두어 선이 도넛을 가로지르지 않게 한다.
      const elbowX = elbowXs[i]
      const lineEndX = columnX

      // 선은 조각 색을 따라가 어느 조각의 숫자인지 바로 보이게 한다.
      ctx.strokeStyle = colors[label.index] || LINE_COLOR
      ctx.beginPath()
      ctx.moveTo(startX, startY)
      ctx.lineTo(elbowX, labelY)
      ctx.lineTo(lineEndX, labelY)
      ctx.stroke()

      ctx.fillStyle = labelTextColor(options, colors[label.index], textColor)
      ctx.textAlign = isLeft ? 'right' : 'left'
      ctx.fillText(label.text, isLeft ? lineEndX - TEXT_GAP : lineEndX + TEXT_GAP, labelY)
    })
  })
}

/** dot: 조각 바깥 끝에 점, 바로 바깥에 글자. 몰리면 원 둘레를 따라 벌린다(선은 그리지 않는다). */
function drawDotLabels(ctx: CanvasRenderingContext2D, labels: OutsideLabel[], colors: string[], options: PieOutsideLabelOptions, textColor: string) {
  const radius = labels[0].radius
  const textRadius = radius + DOT_TEXT_OFFSET
  // 12시·6시 근처는 글자 폭만큼, 3시·9시 근처는 글자 높이만큼 떨어져야 겹치지 않는다.
  const gaps = labels.map((label) => {
    const horizontal = Math.abs(Math.sin(label.mid)) * (label.width + 6)
    const vertical = Math.abs(Math.cos(label.mid)) * (options.fontSize + 4)
    return Math.max(horizontal, vertical, options.fontSize) / textRadius
  })
  const angles = spreadLabelAngles(labels.map((label) => label.mid), gaps)

  ctx.lineWidth = 1
  labels.forEach((label, i) => {
    const angle = angles[i]
    const dotX = label.x + Math.cos(label.mid) * radius
    const dotY = label.y + Math.sin(label.mid) * radius
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const textX = label.x + cos * textRadius
    const textY = label.y + sin * textRadius

    ctx.fillStyle = colors[label.index] || textColor
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.arc(dotX, dotY, 3.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.lineWidth = 1

    ctx.fillStyle = labelTextColor(options, colors[label.index], textColor)
    ctx.textAlign = cos > 0.35 ? 'left' : cos < -0.35 ? 'right' : 'center'
    ctx.textBaseline = sin > 0.35 ? 'top' : sin < -0.35 ? 'bottom' : 'middle'
    ctx.fillText(label.text, textX, textY)
  })
}
