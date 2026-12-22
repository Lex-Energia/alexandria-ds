import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./jsx-runtime-cM__dR4X.js";import{C as n,E as r,O as i,P as a,t as o,w as s}from"./src-CYtWmv7G.js";import{i as c,o as l,r as u}from"./_data-B9LkkYH_.js";var d,f,p,m,h,g;e((()=>{o(),u(),d=t(),f={title:`Charts/Color`,component:a},p=(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{position:`bottom`}),(0,d.jsx)(i,{position:`left`})]}),m={render:()=>(0,d.jsx)(a,{data:c,xKey:`month`,title:`Auto palette`,subtitle:`No colors passed — assigned from the theme's categorical palette`,series:[s(`revenue`,{group:`g`}),s(`costs`,{group:`g`}),n(`trend`)],legend:!0,grid:(0,d.jsx)(r,{}),axes:p,height:320})},h={render:()=>(0,d.jsx)(a,{data:l,xKey:`month`,title:`Green when positive, red when negative`,series:[s(`profit`,{label:`Profit`,color:e=>e.profit>=0?`var(--color-success)`:`var(--color-error)`})],legend:!0,grid:(0,d.jsx)(r,{}),axes:p,height:320})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Chart data={monthlyData} xKey="month" title="Auto palette" subtitle="No colors passed — assigned from the theme's categorical palette" series={[bar('revenue', {
    group: 'g'
  }), bar('costs', {
    group: 'g'
  }), line('trend')]} legend grid={<ChartGrid />} axes={axes} height={320} />
}`,...m.parameters?.docs?.source},description:{story:`No colors passed — the chart assigns distinct colors from the theme palette.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Chart data={profitLossData} xKey="month" title="Green when positive, red when negative" series={[bar('profit', {
    label: 'Profit',
    color: d => d.profit as number >= 0 ? 'var(--color-success)' : 'var(--color-error)'
  })]} legend grid={<ChartGrid />} axes={axes} height={320} />
}`,...h.parameters?.docs?.source},description:{story:`Per-datum color via an accessor; the series still shows in the legend.`,...h.parameters?.docs?.description}}},g=[`AutoPalette`,`AccessorColor`]}))();export{h as AccessorColor,m as AutoPalette,g as __namedExportsOrder,f as default};