import{a as u,j as l}from"./index-Bx0Oh7I8.js";const M={name:"Gokul Gireesh",scrollHeight:200,settleStart:.15,settleEnd:.75,thanksStart:.8,devFadeEnd:.2,scatterRangeX:8,scatterRangeY:6,scatterRotation:35,scatterScale:.2,fontSizeMin:"2rem",fontSizeMax:"3rem",letterSpacing:.55,bgFrom:"#0f172a",bgTo:"#020617",textColor:"#f8fafc",accentColor:"rgba(56,189,248,.4)",labelColor:"#94a3b8",hintColor:"#64748b",easing:"cubic",autoScrollDelay:2500,autoScrollDuration:4e3},b={cubic:e=>1-Math.pow(1-e,3),quart:e=>1-Math.pow(1-e,4),expo:e=>e===1?1:1-Math.pow(2,-10*e)},t=M,R=b[t.easing]||b.cubic,f=e=>Math.max(0,Math.min(1,e));function j(e){return()=>{e|=0,e=e+1831565813|0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}const v=j(42),T=t.name.split("").map(()=>({x:(v()*2-1)*t.scatterRangeX,y:(v()*2-1)*t.scatterRangeY,rot:(v()*2-1)*t.scatterRotation})),D=`
.credit-root{position:relative;height:100vh;width:100%;overflow:hidden;
  background:radial-gradient(circle at 50% 40%,${t.bgFrom} 0%,${t.bgTo} 70%);
  color:${t.textColor};font-family:monospace;}
.credit-track{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;
  scrollbar-width:none;-webkit-overflow-scrolling:touch;}
.credit-track::-webkit-scrollbar{display:none;}
.credit-inner{height:${t.scrollHeight}vh;}
.credit-developed{position:absolute;inset:0;display:flex;align-items:center;
  justify-content:center;pointer-events:none;
  font-size:1.1rem;letter-spacing:.4em;text-transform:uppercase;color:${t.labelColor};}
.credit-thanks{position:absolute;bottom:18vh;left:0;right:0;text-align:center;
  pointer-events:none;font-size:1.3rem;font-weight:600;color:${t.textColor};}
.credit-letter{position:absolute;left:50%;top:50%;
  font-size:clamp(${t.fontSizeMin},14vw,${t.fontSizeMax});
  font-weight:800;color:${t.textColor};will-change:transform,opacity;
  text-shadow:0 0 40px ${t.accentColor};}
.credit-hint{position:absolute;bottom:1.2rem;left:50%;transform:translateX(-50%);
  font-size:.75rem;color:${t.hintColor};letter-spacing:.2em;pointer-events:none;
  animation:cp 2s ease-in-out infinite;}
@keyframes cp{0%,100%{opacity:.3}50%{opacity:1}}
`;function z(){const e=u.useRef(null),[r,S]=u.useState(0),g=u.useRef(Date.now()),h=u.useRef(!1);u.useEffect(()=>{let n=!0,o=null,c=null,a=null;const m=p=>{if(!n)return;const s=e.current;if(s){const i=s.scrollHeight-s.clientHeight,E=Date.now()-g.current;if(!h.current&&E>t.autoScrollDelay&&i>0){o||(o=p,c=s.scrollTop);const $=p-o,y=Math.min(1,$/t.autoScrollDuration),C=1-Math.pow(1-y,2);s.scrollTop=c+C*(i-c),y>=1&&(o=null,c=null,h.current=!0)}else o=null,c=null;S(i>0?s.scrollTop/i:0)}a=requestAnimationFrame(m)};return a=requestAnimationFrame(m),()=>{n=!1,cancelAnimationFrame(a)}},[]),u.useEffect(()=>{const n=e.current;if(!n)return;const o=()=>{g.current=Date.now(),n.scrollTop<n.scrollHeight*.5&&(h.current=!1)};return n.addEventListener("touchstart",o,{passive:!0}),n.addEventListener("touchmove",o,{passive:!0}),n.addEventListener("wheel",o,{passive:!0}),()=>{n.removeEventListener("touchstart",o),n.removeEventListener("touchmove",o),n.removeEventListener("wheel",o)}},[]);const w=t.name.length,d=R(f((r-t.settleStart)/(t.settleEnd-t.settleStart))),k=1-f(r/t.devFadeEnd),x=f((r-t.thanksStart)/(1-t.thanksStart));return l.jsxs("div",{className:"credit-root",children:[l.jsx("style",{children:D}),l.jsx("div",{ref:e,className:"credit-track",children:l.jsx("div",{className:"credit-inner"})}),l.jsx("div",{className:"credit-developed",style:{opacity:k},children:"Developed by"}),t.name.split("").map((n,o)=>{const c=(o-(w-1)/2)*t.letterSpacing,a=T[o],m=a.x+(c-a.x)*d,p=a.y*(1-d),s=a.rot*(1-d),i=t.scatterScale+(1-t.scatterScale)*d;return l.jsx("span",{className:"credit-letter",style:{transform:`translate(calc(-50% + ${m}em), calc(-50% + ${p}em)) rotate(${s}deg) scale(${i})`,opacity:.15+.85*d},children:n},o)}),l.jsx("div",{className:"credit-thanks",style:{opacity:x,transform:`translateY(${(1-x)*20}px)`},children:"Thank you for using the app"}),r<.1&&l.jsx("div",{className:"credit-hint",children:"SCROLL ↓"})]})}export{z as default};
