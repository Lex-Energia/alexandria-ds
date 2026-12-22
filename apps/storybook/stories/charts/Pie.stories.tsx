// Copyright (c) Meta Platforms, Inc. and affiliates.

import type {Meta, StoryObj} from '@storybook/react';
import {PieChart} from '@pharos-ds/charts';

const meta: Meta<typeof PieChart> = {
  title: 'Charts/Pie',
  component: PieChart,
  args: {
    title: 'Clientes por situação',
    data: [
      {situacao: 'Cancelado', clientes: 45},
      {situacao: 'Inadimplente', clientes: 30},
      {situacao: 'Cancelado e inadimplente', clientes: 25},
    ],
    labelKey: 'situacao',
    valueKey: 'clientes',
    valueLabel: 'Clientes',
    dataTable: {labelHeader: 'Situação'},
    tooltip: true,
  },
};
export default meta;

type Story = StoryObj<typeof PieChart>;

export const Simple: Story = {};

export const Donut: Story = {args: {innerRadius: 0.6}};

export const LegendAtTheEnd: Story = {
  args: {legend: {position: 'end'}},
};

/** Slices under 5% get no label on the plot; the legend still lists them. */
export const SmallSlices: Story = {
  args: {
    data: [
      {situacao: 'A Enviar', clientes: 60},
      {situacao: 'Enviada', clientes: 25},
      {situacao: 'Notificação Vencida', clientes: 9},
      {situacao: 'Acordo Vigente', clientes: 4},
      {situacao: 'UC Desligada', clientes: 2},
    ],
  },
};

export const Empty: Story = {
  args: {data: [{situacao: 'Cancelado', clientes: 0}]},
};
