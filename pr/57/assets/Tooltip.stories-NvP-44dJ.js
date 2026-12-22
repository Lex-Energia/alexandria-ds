import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./jsx-runtime-cM__dR4X.js";import{C as n,E as r,M as i,O as a,P as o,t as s,w as c}from"./src-CYtWmv7G.js";import{i as l,r as u}from"./_data-B9LkkYH_.js";var d,f,p,m;e((()=>{s(),u(),d=t(),f={title:`Charts/Chrome/Tooltip`,component:o},p={render:()=>(0,d.jsx)(o,{data:l,xKey:`month`,series:[c(`revenue`,{color:`#3b82f6`,label:`Revenue`,stack:`x`}),c(`costs`,{color:`#ef4444`,label:`Costs`,stack:`x`}),n(`trend`,{color:`#f59e0b`,label:`Trend`})],tooltip:!0,grid:(0,d.jsx)(r,{}),axes:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{position:`bottom`}),(0,d.jsx)(a,{position:`left`,tickFormat:i()})]}),height:320})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Chart data={monthlyData} xKey="month" series={[bar('revenue', {
    color: '#3b82f6',
    label: 'Revenue',
    stack: 'x'
  }), bar('costs', {
    color: '#ef4444',
    label: 'Costs',
    stack: 'x'
  }), line('trend', {
    color: '#f59e0b',
    label: 'Trend'
  })]} tooltip grid={<ChartGrid />} axes={<>
          <ChartAxis position="bottom" />
          <ChartAxis position="left" tickFormat={currency()} />
        </>} height={320} />
}`,...p.parameters?.docs?.source},description:{story:`Hover the chart: a grouped tooltip shows every series value at that x, with a
 column highlight for bars and hover dots on lines.`,...p.parameters?.docs?.description}}},m=[`Default`]}))();export{p as Default,m as __namedExportsOrder,f as default};