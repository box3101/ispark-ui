import { describe, expect, it } from 'vitest'
import { getOutsideLabelPadding, getOutsideLabelRotation, getPieLabelSides, getPieMidAngles, isOutsidePieLabel, spreadLabelAngles, spreadLabelY } from './chart-pie-outside-label'

describe('원형 차트 바깥 라벨', () => {
  it('표시 방식과 비율로 바깥 라벨 대상을 고른다', () => {
    expect(isOutsidePieLabel(undefined, 1)).toBe(false)
    expect(isOutsidePieLabel('inside', 1)).toBe(false)
    expect(isOutsidePieLabel('outside', 82)).toBe(true)
    expect(isOutsidePieLabel('auto', 4.9)).toBe(true)
    expect(isOutsidePieLabel('auto', 11.6)).toBe(false)
    expect(isOutsidePieLabel('auto', 11.6, 12)).toBe(true)
    expect(isOutsidePieLabel('outside', 0)).toBe(false)
  })

  it('몰려 있는 라벨은 최소 간격만큼 벌리고 영역 밖으로 나가지 않는다', () => {
    const ys = spreadLabelY([10, 11, 12], 15, 0, 100)
    expect(ys).toEqual([10, 25, 40])
    const bottom = spreadLabelY([95, 96, 97], 15, 0, 100)
    expect(bottom).toEqual([70, 85, 100])
    // 입력 순서를 유지한다
    expect(spreadLabelY([50, 10], 15, 0, 100)).toEqual([50, 10])
  })

  it('가장 긴 글자 폭만큼, 라벨이 있는 쪽에만 여백을 잡는다', () => {
    const padding = getOutsideLabelPadding(30, 12)
    expect(padding.left).toBe(padding.right)
    expect(padding.left).toBeGreaterThan(30)
    expect(padding.top).toBeGreaterThan(6)
    const leftOnly = getOutsideLabelPadding(30, 12, { left: true, right: false })
    expect(leftOnly.left).toBeGreaterThan(30)
    expect(leftOnly.right).toBe(6)
  })

  it('12시에서 시계 방향으로 조각 중간 위치를 계산해 좌우를 정한다', () => {
    // 일반 82% 뒤 작은 조각들은 11~12시에 몰리므로, 12시 가까운 라벨은 오른쪽으로 나눠 쌓임을 줄인다
    expect(getPieLabelSides([283, 2, 40, 17, 2, 1], [1, 3, 4, 5])).toMatchObject({ left: true, right: true, vertical: true })
    expect(getPieLabelSides([283, 2, 40], [1])).toMatchObject({ left: true, right: false })
    // 점 스타일은 위·아래 라벨이 좌우로 퍼질 수 있어 양쪽을 연다
    expect(getPieLabelSides([283, 2, 40], [1], 'dot')).toMatchObject({ left: true, right: true })
    // 9시 방향으로 회전하면 위·아래 라벨이 없어 위아래 여백이 필요 없다
    const rotation = getOutsideLabelRotation([283, 2, 40, 17, 2, 1], [1, 3, 4, 5]) as number
    expect(getPieLabelSides([283, 2, 40, 17, 2, 1], [1, 3, 4, 5], 'line', rotation).vertical).toBe(false)
    expect(getOutsideLabelPadding(30, 13, { left: true, right: false, vertical: false }).top).toBe(6)
    expect(getPieLabelSides([10, 80, 10], [0])).toMatchObject({ left: false, right: true })
    expect(getPieLabelSides([10, 80, 10], [0, 2])).toMatchObject({ left: true, right: true })
  })

  it('점 스타일 각도는 몰린 묶음을 원래 가운데 기준으로 벌리고 떨어진 라벨은 그대로 둔다', () => {
    const angles = spreadLabelAngles([1, 1.01, 1.02, 3], [0.2, 0.2, 0.2, 0.2])
    expect(angles[1]).toBeCloseTo(1.01)
    expect(angles[0]).toBeCloseTo(0.81)
    expect(angles[2]).toBeCloseTo(1.21)
    expect(angles[3]).toBeCloseTo(3)
  })

  it('작은 조각 묶음이 9시 방향에 오도록 회전 각도를 구한다', () => {
    const values = [283, 2, 40, 17, 2, 1]
    const small = [1, 3, 4, 5]
    const rotation = getOutsideLabelRotation(values, small) as number
    expect(rotation).toBeGreaterThanOrEqual(0)
    expect(rotation).toBeLessThan(360)
    const angles = getPieMidAngles(values, rotation)
    const center = Math.atan2(
      small.reduce((sum, i) => sum + Math.sin(angles[i]), 0),
      small.reduce((sum, i) => sum + Math.cos(angles[i]), 0),
    )
    expect(Math.abs(Math.abs(center) - Math.PI)).toBeLessThan(0.01)
    expect(getOutsideLabelRotation(values, [])).toBeUndefined()
  })
})
