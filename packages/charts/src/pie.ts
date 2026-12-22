// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file pie.ts
 * @output Pure slice model for PieChart: one slice per row, with its share of
 *   the total and its angles (radians, clockwise from 12 o'clock)
 * @position Data shaping only; presentation lives in PieChart.tsx
 *
 * SYNC: When modified, update /packages/charts/src/PieChart.tsx
 */

import {pie} from 'd3-shape';

export interface PieSlice {
  /** Row index in `data` */
  index: number;
  label: string;
  /** Finite and never negative: a pie has no way to draw anything else */
  value: number;
  /** Share of the total, 0–1 */
  share: number;
  startAngle: number;
  endAngle: number;
}

function toSliceValue(raw: unknown): number {
  return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? raw : 0;
}

/**
 * One slice per row, in `data` order. Missing, non-finite and negative values
 * count as zero, so the row keeps its place in the legend and the table.
 */
export function buildPieSlices(
  data: readonly Record<string, unknown>[],
  labelKey: string,
  valueKey: string,
): PieSlice[] {
  const values = data.map(d => toSliceValue(d[valueKey]));
  const total = values.reduce((sum, v) => sum + v, 0);
  return pie<number>()
    .sort(null)(values)
    .map(({value, startAngle, endAngle}, index) => ({
      index,
      label: String(data[index][labelKey] ?? ''),
      value,
      share: total > 0 ? value / total : 0,
      startAngle,
      endAngle,
    }));
}
