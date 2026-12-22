import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{A as t,t as n}from"./src-CYtWmv7G.js";var r,i,a,o,s,c,l;e((()=>{n(),r={title:`Charts/Pie`,component:t,args:{title:`Clientes por situação`,data:[{situacao:`Cancelado`,clientes:45},{situacao:`Inadimplente`,clientes:30},{situacao:`Cancelado e inadimplente`,clientes:25}],labelKey:`situacao`,valueKey:`clientes`,valueLabel:`Clientes`,dataTable:{labelHeader:`Situação`},tooltip:!0}},i={},a={args:{innerRadius:.6}},o={args:{legend:{position:`end`}}},s={args:{data:[{situacao:`A Enviar`,clientes:60},{situacao:`Enviada`,clientes:25},{situacao:`Notificação Vencida`,clientes:9},{situacao:`Acordo Vigente`,clientes:4},{situacao:`UC Desligada`,clientes:2}]}},c={args:{data:[{situacao:`Cancelado`,clientes:0}]}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    innerRadius: 0.6
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    legend: {
      position: 'end'
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    data: [{
      situacao: 'A Enviar',
      clientes: 60
    }, {
      situacao: 'Enviada',
      clientes: 25
    }, {
      situacao: 'Notificação Vencida',
      clientes: 9
    }, {
      situacao: 'Acordo Vigente',
      clientes: 4
    }, {
      situacao: 'UC Desligada',
      clientes: 2
    }]
  }
}`,...s.parameters?.docs?.source},description:{story:`Slices under 5% get no label on the plot; the legend still lists them.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    data: [{
      situacao: 'Cancelado',
      clientes: 0
    }]
  }
}`,...c.parameters?.docs?.source}}},l=[`Simple`,`Donut`,`LegendAtTheEnd`,`SmallSlices`,`Empty`]}))();export{a as Donut,c as Empty,o as LegendAtTheEnd,i as Simple,s as SmallSlices,l as __namedExportsOrder,r as default};