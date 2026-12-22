// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file ChartDataTable.tsx
 * @output Visually hidden `<table>` — the charts' text alternative (WCAG 1.1.1)
 * @position Presentation only; Chart and PieChart build the model and render
 *   this next to their `role="img"` SVG
 *
 * SYNC: When modified, update /packages/charts/src/Chart.tsx and
 *   /packages/charts/src/PieChart.tsx
 */

import {VisuallyHidden} from '@pharos-ds/core';
import type {ChartDataTableModel} from './dataTable';

export interface ChartDataTableProps {
  model: ChartDataTableModel;
  /** Table caption — the chart's accessible name. */
  caption?: string;
}

export function ChartDataTable({model, caption}: ChartDataTableProps) {
  return (
    <VisuallyHidden as="div">
      <table>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {model.headers.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {model.rows.map(row => (
            <tr key={row.key}>
              <th scope="row">{row.header}</th>
              {row.cells.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </VisuallyHidden>
  );
}
