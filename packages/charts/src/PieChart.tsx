// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file PieChart.tsx
 * @output Pie / donut chart — the share of each row in the total
 * @position Top-level, sibling of Chart. It has no x/y scale, so it does not go
 *   through Chart's `series`; it shares the palette, the legend, the swatches
 *   and the hidden data table.
 *
 * Text alternative (WCAG 1.1.1): the SVG is `role="img"` named by `aria-label`
 * → `title` → `valueLabel`, with a visually hidden table of values and shares.
 * Color is never the only cue (WCAG 1.4.1): the legend spells out each slice's
 * value and share, in slice order, clockwise from 12 o'clock.
 *
 * SYNC: When modified, update /packages/charts/src/PieChart.doc.mjs and
 *   /packages/charts/README.md
 */

'use client';

import {
  type PointerEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {createPortal} from 'react-dom';
import {arc} from 'd3-shape';
import * as stylex from '@stylexjs/stylex';
import {HStack, Text, VStack} from '@pharos-ds/core';
import {
  colorVars,
  radiusVars,
  shadowVars,
  spacingVars,
} from '@pharos-ds/core/theme/tokens.stylex';
import {ChartDataTable} from './ChartDataTable';
import {ChartLegend, type ChartLegendProps} from './ChartLegend';
import {ChartSwatch} from './ChartSwatch';
import {percent} from './formatters';
import {buildPieSlices, type PieSlice} from './pie';
import {useChartColors} from './useChartColors';

export interface PieChartProps {
  /** One row per slice, drawn in order, clockwise from 12 o'clock. */
  data: Record<string, unknown>[];
  /** Key of the slice name. */
  labelKey: string;
  /** Key of the slice value. Missing or negative values count as zero. */
  valueKey: string;
  /** Name of the value, for the hidden table's header. Default: `valueKey`. */
  valueLabel?: string;
  /** Formats a value in the legend, tooltip and table. Default: locale number. */
  formatValue?: (value: number) => string;
  /**
   * Hole size as a fraction of the radius: `0` (default) is a pie, `0.6` a
   * donut.
   */
  innerRadius?: number;
  /**
   * Slice colors, by row. Default: the theme's categorical palette, in order,
   * for the active light/dark mode.
   */
  colors?: readonly string[];
  /** Height of the plot in px. Width always fills the container. */
  height?: number;
  /**
   * Legend with the value and share of every slice. Default `true`; pass an
   * object for position and alignment.
   */
  legend?: boolean | Omit<ChartLegendProps, 'items'>;
  /** Pointer tooltip with the hovered slice's value and share. */
  tooltip?: boolean;
  /** Visible heading. Also the accessible name unless `aria-label` is given. */
  title?: string;
  /** Visible supporting line under the title; part of the SVG description. */
  subtitle?: string;
  /** Accessible name when the visible title lives outside the chart. */
  'aria-label'?: string;
  /** Text alternative with the takeaway. Not rendered visibly. */
  description?: string;
  /**
   * Visually hidden `<table>` with values and shares. Default `true`. Pass
   * `false` when the same data is already on the page, or an object to name the
   * label column.
   */
  dataTable?: boolean | {labelHeader?: string; shareHeader?: string};
}

/** Room around the pie for the share labels. */
const LABEL_SPACE = 36;
/** Distance from the pie to the middle of the label. */
const LABEL_OFFSET = 20;
/** Smaller slices get no label on the plot, only in the legend. */
const MIN_LABELED_SHARE = 0.05;

const styles = stylex.create({
  container: {
    width: '100%',
  },
  title: {
    marginBottom: 16,
  },
  plot: {
    width: '100%',
  },
  plotBesideLegend: {
    flex: 1,
    minWidth: 0,
  },
  slice: {
    stroke: colorVars['--color-background-surface'],
    strokeWidth: 2,
    strokeLinejoin: 'round',
  },
  empty: {
    fill: 'none',
    stroke: colorVars['--color-border'],
    strokeWidth: 1,
  },
  card: {
    position: 'fixed',
    backgroundColor: colorVars['--color-background-popover'],
    border: `1px solid ${colorVars['--color-border']}`,
    borderRadius: radiusVars['--radius-container'],
    paddingBlock: spacingVars['--spacing-2'],
    paddingInline: spacingVars['--spacing-3'],
    boxShadow: shadowVars['--shadow-med'],
    pointerEvents: 'none',
    whiteSpace: 'nowrap',
    zIndex: 9999,
  },
  cardAt: (left: number, top: number, transform: string) => ({
    left,
    top,
    transform,
  }),
});

interface Hover {
  index: number;
  x: number;
  y: number;
}

/** Opens the card toward the middle of the viewport, so it never clips. */
function cardTransform({x, y}: Hover): string {
  const toLeft = x > window.innerWidth / 2;
  const toTop = y > window.innerHeight / 2;
  return `translate(${toLeft ? 'calc(-100% - 12px)' : '12px'}, ${
    toTop ? 'calc(-100% - 12px)' : '12px'
  })`;
}

const defaultFormatValue = (value: number): string => value.toLocaleString();

/**
 * Pie / donut chart: how a total splits between a few categories.
 *
 * @example
 * ```
 * <PieChart
 *   title="Clientes por situação"
 *   data={[
 *     {situacao: 'Cancelado', clientes: 45},
 *     {situacao: 'Inadimplente', clientes: 30},
 *   ]}
 *   labelKey="situacao"
 *   valueKey="clientes"
 *   tooltip
 * />
 * ```
 */
export function PieChart({
  data,
  labelKey,
  valueKey,
  valueLabel = valueKey,
  formatValue = defaultFormatValue,
  innerRadius = 0,
  colors,
  height = 300,
  legend = true,
  tooltip = false,
  title,
  subtitle,
  'aria-label': ariaLabel,
  description,
  dataTable = true,
}: PieChartProps) {
  const descId = `${useId()}-desc`;
  const plotRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hover, setHover] = useState<Hover | null>(null);
  const chartColors = useChartColors();

  useLayoutEffect(() => {
    if (!plotRef.current) {
      return;
    }
    const observer = new ResizeObserver(entries => {
      const entry = entries[0];
      if (entry) {
        setWidth(entry.contentRect.width);
      }
    });
    observer.observe(plotRef.current);
    return () => observer.disconnect();
  }, []);

  const slices = useMemo(
    () => buildPieSlices(data, labelKey, valueKey),
    [data, labelKey, valueKey],
  );
  const palette =
    colors && colors.length > 0
      ? colors
      : chartColors.categorical(slices.length);
  const colorOf = (slice: PieSlice) => palette[slice.index % palette.length];
  const valueAndShare = (slice: PieSlice) =>
    `${formatValue(slice.value)} (${percent(slice.share)})`;

  const safeHeight = Number.isFinite(height) ? Math.max(0, height) : 0;
  const radius = Math.max(0, Math.min(width, safeHeight) / 2 - LABEL_SPACE);
  const hole = Number.isFinite(innerRadius)
    ? Math.min(0.95, Math.max(0, innerRadius))
    : 0;
  const drawn = slices.filter(slice => slice.value > 0);
  const sliceArc = arc<PieSlice>()
    .innerRadius(radius * hole)
    .outerRadius(radius);
  const labelArc = arc<PieSlice>()
    .innerRadius(radius + LABEL_OFFSET)
    .outerRadius(radius + LABEL_OFFSET);

  const accessibleName = ariaLabel || title || valueLabel;
  const descriptionText = [subtitle, description].filter(Boolean).join('. ');
  const tableOptions = typeof dataTable === 'object' ? dataTable : {};

  const legendConfig = legend === true ? {} : legend || null;
  const legendPosition = legendConfig?.position ?? 'bottom';
  const legendElement = legendConfig && (
    <ChartLegend
      items={slices.map(slice => ({
        label: `${slice.label}: ${valueAndShare(slice)}`,
        color: colorOf(slice),
        type: 'pie',
      }))}
      position={legendPosition}
      alignment={legendConfig.alignment}
    />
  );
  const legendFirst = legendPosition === 'top' || legendPosition === 'start';
  const legendBeside = legendPosition === 'start' || legendPosition === 'end';

  const onSlicePointer = (slice: PieSlice) => (e: PointerEvent) =>
    setHover({index: slice.index, x: e.clientX, y: e.clientY});
  // `data` can shrink while a slice is hovered.
  const hovered = hover ? slices[hover.index] : undefined;

  const plot = (
    <div
      ref={plotRef}
      {...stylex.props(styles.plot, legendBeside && styles.plotBesideLegend)}>
      <svg
        width="100%"
        height={safeHeight}
        role="img"
        aria-label={accessibleName}
        aria-describedby={descriptionText ? descId : undefined}>
        {descriptionText && <desc id={descId}>{descriptionText}</desc>}
        {/* The width is only known after the first measurement (and never on
            the server): until then the sized, empty SVG holds the space. */}
        {radius > 0 && (
          <g
            aria-hidden="true"
            transform={`translate(${width / 2},${safeHeight / 2})`}>
            {drawn.length === 0 && (
              <circle r={radius} {...stylex.props(styles.empty)} />
            )}
            {drawn.map(slice => (
              <path
                key={slice.index}
                d={sliceArc(slice) ?? undefined}
                fill={colorOf(slice)}
                // A lone slice is a full circle: a stroke would draw a seam.
                {...(drawn.length > 1 ? stylex.props(styles.slice) : {})}
                onPointerMove={tooltip ? onSlicePointer(slice) : undefined}
                onPointerLeave={tooltip ? () => setHover(null) : undefined}
              />
            ))}
            {drawn
              .filter(slice => slice.share >= MIN_LABELED_SHARE)
              .map(slice => {
                const [x, y] = labelArc.centroid(slice);
                return (
                  <text
                    key={slice.index}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={chartColors.structural.label}
                    fontSize={12}
                    pointerEvents="none">
                    {percent(slice.share)}
                  </text>
                );
              })}
          </g>
        )}
      </svg>
    </div>
  );

  const Layout = legendBeside ? HStack : VStack;

  return (
    <div {...stylex.props(styles.container)}>
      {(title || subtitle) && (
        <div {...stylex.props(styles.title)}>
          {title && (
            <Text type="body" weight="semibold" display="block">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text type="supporting" display="block">
              {subtitle}
            </Text>
          )}
        </div>
      )}
      <Layout gap={4} vAlign={legendBeside ? 'center' : undefined}>
        {legendFirst && legendElement}
        {plot}
        {!legendFirst && legendElement}
      </Layout>
      {dataTable !== false && slices.length > 0 && (
        <ChartDataTable
          caption={accessibleName}
          model={{
            headers: [
              tableOptions.labelHeader ?? labelKey,
              valueLabel,
              tableOptions.shareHeader ?? '%',
            ],
            rows: slices.map(slice => ({
              key: String(slice.index),
              header: slice.label,
              cells: [formatValue(slice.value), percent(slice.share)],
            })),
          }}
        />
      )}
      {tooltip &&
        hover &&
        hovered &&
        createPortal(
          <div
            role="tooltip"
            {...stylex.props(
              styles.card,
              styles.cardAt(hover.x, hover.y, cardTransform(hover)),
            )}>
            <HStack gap={2} vAlign="center">
              <ChartSwatch color={colorOf(hovered)} />
              <Text type="supporting">{hovered.label}</Text>
              <Text type="supporting" weight="semibold">
                {valueAndShare(hovered)}
              </Text>
            </HStack>
          </div>,
          document.body,
        )}
    </div>
  );
}
