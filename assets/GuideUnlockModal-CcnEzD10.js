import{e as i,r,j as e,a8 as T,c as C,B as g,ah as L}from"./index-D_uTwyH6.js";import{c as d,u as M}from"./vault-Cmqxie6E.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],w=i("circle-alert",D);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],$=i("circle-check",P);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],F=i("eye-off",A);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],I=i("eye",U);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],O=i("loader-circle",R);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{width:"18",height:"12",x:"3",y:"10",rx:"2",key:"l0tzu3"}],["path",{d:"M7 10V7a5 5 0 0 1 9.33-2.5",key:"car5b7"}]],G=i("lock-keyhole-open",B),j={de:{title:"Leitfaden für Lehrende",description:"Der Leitfaden ist verschlüsselt. Er öffnet sich mit dem Passwort für Lehrende oder mit einem Freigabe-Code, den Lehrende weitergeben.",label:"Passwort oder Freigabe-Code",shortcut:"Kurzbefehl: Alt + D",show:"Eingabe anzeigen",busy:"Wird geprüft. Das dauert einen Moment.",error:"Passwort oder Code stimmen nicht.",expired:"Dieser Freigabe-Link gilt nicht mehr.",success:"Entsperrt. Der Leitfaden wird geöffnet.",insecure:"Entsperren geht nur, wenn die Seite über HTTPS oder von localhost geladen wurde.",cancel:"Abbrechen",unlock:"Entsperren"},en:{title:"Instructor guide",description:"The guide is encrypted. It opens with the instructor password or with a share code handed out by instructors.",label:"Password or share code",shortcut:"Shortcut: Alt + D",show:"Show input",busy:"Checking. This takes a moment.",error:"Password or code is not correct.",expired:"This share link is no longer valid.",success:"Unlocked. Opening the guide.",insecure:"Unlocking only works when the page was loaded over HTTPS or from localhost.",cancel:"Cancel",unlock:"Unlock"}};function V({isOpen:v,onClose:u,onSuccess:N,language:z,shareCode:n}){const[a,E]=r.useState(""),[h,S]=r.useState(!1),[s,o]=r.useState("idle"),x=r.useRef(null),m=r.useRef(!0),f=r.useRef(null),l=r.useId(),t=z==="de"?j.de:j.en,y=async(c,k)=>{o("busy");const p=await M(c).catch(()=>null);if(m.current){if(!p){o(k?"expired":"error"),k||x.current?.select();return}L(p),o("success"),window.setTimeout(()=>{N(p),u()},400)}};r.useEffect(()=>(m.current=!0,()=>{m.current=!1}),[]),r.useEffect(()=>{!n||!d||f.current===n||(f.current=n,y(n,!0))},[n]);const _=c=>{c.preventDefault(),a.trim()&&s!=="busy"&&s!=="success"&&y(a,!1)},b=s==="error"||s==="expired";return e.jsx(T,{open:v,onClose:u,size:"sm",title:t.title,description:t.description,children:e.jsxs("form",{onSubmit:_,children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-3",children:[e.jsx("label",{htmlFor:l,className:"text-label text-muted",children:t.label}),e.jsx("span",{className:"text-small text-muted",children:t.shortcut})]}),e.jsxs("div",{className:"relative mt-1.5",children:[e.jsx("input",{ref:x,id:l,autoFocus:!0,type:h?"text":"password",autoComplete:"off",autoCapitalize:"off",spellCheck:!1,value:a,disabled:!d,"aria-invalid":s==="error","aria-describedby":`${l}-message`,onChange:c=>{E(c.target.value),b&&o("idle")},className:C("text-code h-11 w-full rounded-ctl border bg-raised pl-3 pr-12 text-ink",s==="error"?"border-sensitive-solid":s==="success"?"border-success-solid":"border-line-strong")}),e.jsx("button",{type:"button",onClick:()=>S(c=>!c),"aria-pressed":h,"aria-label":t.show,title:t.show,className:"absolute right-0 top-0 grid size-11 place-items-center rounded-ctl text-muted hover:text-ink",children:h?e.jsx(F,{size:18,"aria-hidden":"true"}):e.jsx(I,{size:18,"aria-hidden":"true"})})]}),e.jsx("p",{id:`${l}-message`,role:"status",className:"text-body mt-2 min-h-6",children:d?b?e.jsxs("span",{className:"flex items-center gap-2 text-sensitive",children:[e.jsx(w,{size:16,className:"shrink-0","aria-hidden":"true"}),s==="expired"?t.expired:t.error]}):s==="success"?e.jsxs("span",{className:"flex items-center gap-2 text-success",children:[e.jsx($,{size:16,className:"shrink-0","aria-hidden":"true"}),t.success]}):s==="busy"?e.jsx("span",{className:"text-muted",children:t.busy}):null:e.jsxs("span",{className:"flex items-start gap-2 text-sensitive",children:[e.jsx(w,{size:16,className:"mt-1 shrink-0","aria-hidden":"true"}),t.insecure]})}),e.jsxs("div",{className:"mt-4 flex justify-end gap-2",children:[e.jsx(g,{variant:"ghost",onClick:u,children:t.cancel}),e.jsx(g,{variant:"primary",type:"submit",icon:s==="busy"?O:G,disabled:!d||!a.trim()||s==="busy"||s==="success",children:t.unlock})]})]})})}export{V as default};
