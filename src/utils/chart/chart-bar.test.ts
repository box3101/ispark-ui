import { beforeEach, describe, expect, it, vi } from 'vitest'
import { BarChartModule } from './chart-bar'
import { ChartConfig } from './chart-config'

const chartMocks = vi.hoisted(() => ({ configs: [] as any[] }))
vi.mock('chart.js/auto', () => ({
  Chart: class {
    data: any
    options: any
    destroy = vi.fn()
    update = vi.fn()

    constructor(_canvas: HTMLCanvasElement, config: any) {
      this.data = config.data
      this.options = config.options
      chartMocks.configs.push(config)
    }
  },
}))

describe('막대 차트 thinBars', () => {
  beforeEach(() => {
    chartMocks.configs.length = 0
    document.body.innerHTML = '<canvas id="bar"></canvas>'
  })

  it('고정 barThickness를 지워 칸이 좁아도 막대가 칸 비율(barPercentage)대로 그려진다', () => {
    BarChartModule.create({ id: 'bar', categories: ['a', 'b', 'c', 'd', 'e', 'f'], data: [283, 2, 40, 17, 2, 1], thinBars: true })
    const dataset = chartMocks.configs[0].data.datasets[0]
    expect(dataset.barThickness).toBeUndefined()
    expect(dataset.maxBarThickness).toBe(60)
    expect(dataset.barPercentage).toBe(0.75)
  })

  it('thinBars가 아니면 기존 막대 스타일을 유지한다', () => {
    BarChartModule.create({ id: 'bar', categories: ['a', 'b'], data: [1, 2] })
    expect(chartMocks.configs[0].data.datasets[0].barThickness).toBe(60)
  })
})

describe('공통 툴팁', () => {
  it('뒤 글자가 비치지 않도록 배경을 거의 불투명하게 쓴다', () => {
    expect(ChartConfig.tooltipConfig.backgroundColor).toBe('rgba(0, 0, 0, 0.92)')
  })
})
