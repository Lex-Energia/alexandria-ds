import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./jsx-runtime-cM__dR4X.js";import{C as n,E as r,O as i,P as a,g as o,t as s}from"./src-CYtWmv7G.js";import{a as c,r as l}from"./_data-B9LkkYH_.js";var u,d,f,p;e((()=>{s(),l(),u=t(),d={title:`Charts/Band`,component:a},f={render:()=>(0,u.jsx)(a,{data:c,xKey:`x`,title:`Forecast with confidence bands`,series:[o({upper:`upper95`,lower:`lower95`,color:`#3b82f6`,opacity:.12}),o({upper:`upper80`,lower:`lower80`,color:`#3b82f6`,opacity:.22}),n(`mean`,{color:`#3b82f6`,strokeWidth:2})],grid:(0,u.jsx)(r,{}),axes:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{position:`bottom`}),(0,u.jsx)(i,{position:`left`})]}),height:320})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Chart data={predictionData} xKey="x" title="Forecast with confidence bands" series={[band({
    upper: 'upper95',
    lower: 'lower95',
    color: '#3b82f6',
    opacity: 0.12
  }), band({
    upper: 'upper80',
    lower: 'lower80',
    color: '#3b82f6',
    opacity: 0.22
  }), line('mean', {
    color: '#3b82f6',
    strokeWidth: 2
  })]} grid={<ChartGrid />} axes={<>
          <ChartAxis position="bottom" />
          <ChartAxis position="left" />
        </>} height={320} />
}`,...f.parameters?.docs?.source},description:{story:`Confidence bands (80% + 95%) around a forecast line.`,...f.parameters?.docs?.description}}},p=[`ConfidenceBands`]}))();export{f as ConfidenceBands,p as __namedExportsOrder,d as default};