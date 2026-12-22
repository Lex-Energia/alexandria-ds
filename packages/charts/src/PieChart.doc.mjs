// Copyright (c) Meta Platforms, Inc. and affiliates.

/** @type {import('../../core/src/docs-types').ComponentDoc} */

export const docs = {
  name: 'PieChart',
  displayName: 'Pie Chart',
  group: 'Charts',
  category: 'Data Visualization',
  keywords: [
    'pie',
    'donut',
    'pizza',
    'rosca',
    'share',
    'percentage',
    'chart',
    'data visualization',
  ],

  usage: {
    description:
      'Pie or donut chart: how one total splits between a few categories. Pass `data`, the `labelKey` and the `valueKey`; the share of each row is computed. Slices follow the order of `data`, clockwise from 12 o\'clock, and take the theme categorical palette for the active light/dark mode. Accessible by default: the SVG is `role="img"` named by `aria-label` → `title` → `valueLabel`, a visually hidden table carries values and shares, and the visible legend repeats both, so color is never the only cue.',
    bestPractices: [
      {
        guidance: true,
        description:
          'Use it for parts of one whole with up to 5 or 6 categories. Group the rest in "Outros".',
      },
      {
        guidance: true,
        description:
          'Give it a `title` (or `aria-label` when the visible heading lives outside the chart, e.g. in a Card header).',
      },
      {
        guidance: false,
        description:
          'Compare close values or many categories with it. Use `Chart` with `bar` and `orientation="horizontal"`.',
      },
      {
        guidance: false,
        description:
          'Turn off the legend unless the values and shares are on the page in another form.',
      },
    ],
  },

  props: [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'One row per slice, drawn in order.',
      required: true,
    },
    {
      name: 'labelKey',
      type: 'string',
      description: 'Key of the slice name.',
      required: true,
    },
    {
      name: 'valueKey',
      type: 'string',
      description: 'Key of the slice value. Missing, non-finite and negative values count as zero.',
      required: true,
    },
    {
      name: 'valueLabel',
      type: 'string',
      description: 'Name of the value, used in the hidden table header. Defaults to `valueKey`.',
    },
    {
      name: 'formatValue',
      type: '(value: number) => string',
      description: 'Formats the value in the legend, tooltip and table. Defaults to a locale-formatted number.',
    },
    {
      name: 'innerRadius',
      type: 'number',
      description: 'Hole size as a fraction of the radius: `0` is a pie, `0.6` a donut.',
      default: '0',
    },
    {
      name: 'colors',
      type: 'readonly string[]',
      description: 'Slice colors, by row. Defaults to the theme categorical palette.',
    },
    {
      name: 'height',
      type: 'number',
      description: 'Height of the plot SVG in px. Width always fills the container.',
      default: '300',
    },
    {
      name: 'legend',
      type: "boolean | {position?: 'top' | 'bottom' | 'start' | 'end'; alignment?: 'start' | 'center' | 'end'}",
      description: 'Legend with the value and share of every slice.',
      default: 'true',
    },
    {
      name: 'tooltip',
      type: 'boolean',
      description: 'Pointer tooltip with the hovered slice. Never focusable.',
      default: 'false',
    },
    {
      name: 'title',
      type: 'string',
      description: 'Visible heading above the chart. Also the accessible name unless `aria-label` is set.',
    },
    {
      name: 'subtitle',
      type: 'string',
      description: 'Visible supporting line under the title; part of the SVG description.',
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'Accessible name of the chart image. Defaults to `title`, then to `valueLabel`.',
    },
    {
      name: 'description',
      type: 'string',
      description: 'Text alternative with the takeaway. Not visible; exposed through `aria-describedby`.',
    },
    {
      name: 'dataTable',
      type: 'boolean | {labelHeader?: string; shareHeader?: string}',
      description: 'Visually hidden table with values and shares. Pass an object to name the first and last columns, or `false` to opt out.',
      default: 'true',
    },
  ],
};
