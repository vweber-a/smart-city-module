import{c as x,r,j as e,f as u,e as p}from"./index-DggFJ4gv.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],f=x("copy",y);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],j=x("download",k);function w({label:s,value:c,hint:a,copy:o,copied:i}){const[n,l]=r.useState(!1),d=r.useRef(null),t=r.useId(),h=async()=>{try{await navigator.clipboard.writeText(c),l(!0),window.setTimeout(()=>l(!1),2e3)}catch{d.current?.select()}};return e.jsxs("div",{children:[e.jsx("label",{htmlFor:t,className:"text-label mb-1.5 block text-muted",children:s}),e.jsxs("div",{className:"flex flex-col gap-2 sm:flex-row",children:[e.jsx("input",{ref:d,id:t,readOnly:!0,value:c,"aria-describedby":a?`${t}-hint`:void 0,onFocus:m=>m.target.select(),className:"text-code h-11 min-w-0 shrink-0 rounded-ctl border border-line-strong bg-raised px-3 text-ink sm:flex-1"}),e.jsx(u,{icon:n?p:f,onClick:h,className:"shrink-0 self-start","aria-label":`${o}: ${s}`,children:n?i:o}),e.jsx("span",{role:"status",className:"sr-only",children:n?`${i}: ${s}`:""})]}),a&&e.jsx("p",{id:`${t}-hint`,className:"text-small mt-1.5 text-muted",children:a})]})}export{w as C,j as D};
