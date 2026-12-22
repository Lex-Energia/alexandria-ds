// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file PieChart.test.tsx
 * @input Uses vitest, @testing-library/react, PieChart, core's Theme and the
 *   Pharos theme source
 * @output Tests: slice angles and shares, drawing, legend, hidden table,
 *   tooltip, empty data and server rendering
 * @position Testing; validates PieChart.tsx and pie.ts
 *
 * SYNC: When PieChart.tsx or pie.ts change, update these tests
 */

import {describe, it, expect, vi} from 'vitest';
import {fireEvent, render, screen, within} from '@testing-library/react';
import {renderToString} from 'react-dom/server';
import {Theme} from '@pharos-ds/core/theme';
import {pharosTheme} from '../../themes/pharos/src/pharosTheme';
import {percent} from './formatters';
import {buildPieSlices} from './pie';
import {PieChart} from './PieChart';

class MockResizeObserver {
  callback: ResizeObserverCallback;
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }
  observe(target: Element) {
    this.callback(
      [{contentRect: {width: 600}, target} as unknown as ResizeObserverEntry],
      this as unknown as ResizeObserver,
    );
  }
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal('ResizeObserver', MockResizeObserver);

const data = [
  {situacao: 'Cancelado', clientes: 50},
  {situacao: 'Inadimplente', clientes: 25},
  {situacao: 'Ambos', clientes: 25},
];
const base = {
  title: 'Clientes por situação',
  data,
  labelKey: 'situacao',
  valueKey: 'clientes',
};

const slicePaths = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<SVGPathElement>('svg path'));
const legendTexts = () =>
  within(screen.getByRole('list'))
    .getAllByRole('listitem')
    .map(item => item.textContent);

describe('buildPieSlices', () => {
  it('splits the circle by share, in data order, from 12 o’clock', () => {
    const slices = buildPieSlices(data, 'situacao', 'clientes');
    expect(slices.map(s => s.label)).toEqual([
      'Cancelado',
      'Inadimplente',
      'Ambos',
    ]);
    expect(slices.map(s => s.share)).toEqual([0.5, 0.25, 0.25]);
    expect(slices[0].startAngle).toBe(0);
    expect(slices[0].endAngle).toBeCloseTo(Math.PI);
    expect(slices[2].endAngle).toBeCloseTo(2 * Math.PI);
  });

  it('keeps the data order when a later slice is larger', () => {
    const slices = buildPieSlices(
      [
        {n: 'a', v: 1},
        {n: 'b', v: 3},
      ],
      'n',
      'v',
    );
    expect(slices[0].startAngle).toBe(0);
    expect(slices[1].startAngle).toBeCloseTo(Math.PI / 2);
  });

  it('counts missing, negative and non-finite values as zero', () => {
    const slices = buildPieSlices(
      [{n: 'a', v: 4}, {n: 'b', v: -2}, {n: 'c', v: NaN}, {n: 'd'}],
      'n',
      'v',
    );
    expect(slices.map(s => s.value)).toEqual([4, 0, 0, 0]);
    expect(slices.map(s => s.share)).toEqual([1, 0, 0, 0]);
  });
});

describe('PieChart', () => {
  it('draws one slice per row, each with its own theme color', () => {
    const {container} = render(
      <Theme theme={pharosTheme} mode="light">
        <PieChart {...base} />
      </Theme>,
    );
    const fills = slicePaths(container).map(p => p.getAttribute('fill'));
    expect(fills).toHaveLength(3);
    expect(new Set(fills).size).toBe(3);
  });

  it('is an image named by the title and described by the description', () => {
    render(<PieChart {...base} description="Metade está cancelada" />);
    const img = screen.getByRole('img', {name: base.title});
    expect(img).toHaveAccessibleDescription('Metade está cancelada');
  });

  it('spells out the value and share of every slice in the legend', () => {
    render(<PieChart {...base} formatValue={v => `${v} clientes`} />);
    expect(legendTexts()).toEqual([
      `Cancelado: 50 clientes (${percent(0.5)})`,
      `Inadimplente: 25 clientes (${percent(0.25)})`,
      `Ambos: 25 clientes (${percent(0.25)})`,
    ]);
  });

  it('carries values and shares in the hidden table', () => {
    render(
      <PieChart
        {...base}
        valueLabel="Clientes"
        dataTable={{labelHeader: 'Situação'}}
      />,
    );
    const table = screen.getByRole('table', {name: base.title});
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map(h => h.textContent),
    ).toEqual(['Situação', 'Clientes', '%']);
    const first = within(table).getAllByRole('row')[1];
    expect(
      within(first)
        .getAllByRole('cell')
        .map(c => c.textContent),
    ).toEqual(['50', percent(0.5)]);
  });

  it('drops the legend and the table when asked', () => {
    render(<PieChart {...base} legend={false} dataTable={false} />);
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.queryByRole('table')).toBeNull();
  });

  it('labels only the slices with room for it, and keeps the rest listed', () => {
    const {container} = render(
      <PieChart
        {...base}
        data={[
          {situacao: 'Grande', clientes: 97},
          {situacao: 'Pequena', clientes: 3},
        ]}
      />,
    );
    const labels = Array.from(container.querySelectorAll('svg text'));
    expect(labels.map(l => l.textContent)).toEqual([percent(0.97)]);
    expect(legendTexts()).toHaveLength(2);
  });

  it('draws a full circle for a single slice', () => {
    const {container} = render(<PieChart {...base} data={[data[0]]} />);
    const [path] = slicePaths(container);
    expect(path.getAttribute('d')?.match(/A/g)).toHaveLength(2);
  });

  it('cuts a hole for a donut', () => {
    const {container} = render(<PieChart {...base} innerRadius={0.6} />);
    for (const path of slicePaths(container)) {
      expect(path.getAttribute('d')?.match(/A/g)).toHaveLength(2);
    }
  });

  it('shows an empty circle, without NaN, when every value is zero', () => {
    const {container} = render(
      <PieChart {...base} data={[{situacao: 'Cancelado', clientes: 0}]} />,
    );
    expect(slicePaths(container)).toHaveLength(0);
    expect(container.querySelector('svg circle')).not.toBeNull();
    expect(container.innerHTML).not.toContain('NaN');
    expect(legendTexts()).toEqual([`Cancelado: 0 (${percent(0)})`]);
  });

  it('shows the hovered slice in the tooltip and hides it on leave', () => {
    const {container} = render(<PieChart {...base} tooltip />);
    expect(screen.queryByRole('tooltip')).toBeNull();
    const [, second] = slicePaths(container);
    fireEvent.pointerMove(second, {clientX: 10, clientY: 10});
    expect(screen.getByRole('tooltip')).toHaveTextContent(
      `Inadimplente25 (${percent(0.25)})`,
    );
    fireEvent.pointerLeave(second);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('sends the table and the legend in the server HTML', () => {
    const html = renderToString(<PieChart {...base} />);
    expect(html).toContain('<table>');
    expect(html).toContain('Cancelado: 50');
  });
});
