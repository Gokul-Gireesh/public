import{j as e}from"./index-Bx0Oh7I8.js";const a=({size:t=64,streak:s=0})=>e.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 100 100",width:t,height:t,children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"outerFlame",x1:"0%",y1:"100%",x2:"0%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FF4500"}),e.jsx("stop",{offset:"100%",stopColor:"#FF8C00"})]}),e.jsxs("linearGradient",{id:"innerFlame",x1:"0%",y1:"100%",x2:"0%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FF8C00"}),e.jsx("stop",{offset:"100%",stopColor:"#FFD700"})]}),e.jsxs("linearGradient",{id:"coreFlame",x1:"0%",y1:"100%",x2:"0%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFD700"}),e.jsx("stop",{offset:"100%",stopColor:"#FFFFFF"})]}),e.jsx("style",{children:`
          @keyframes flicker {
            0%, 100% { transform: scale(1) rotate(0deg); }
            20% { transform: scale(0.95, 1.05) rotate(-1deg); }
            40% { transform: scale(1.05, 0.95) rotate(1deg); }
            60% { transform: scale(0.98, 1.02) rotate(-0.5deg); }
            80% { transform: scale(1.02, 0.98) rotate(0.5deg); }
          }
          @keyframes floatUp {
            0% { transform: translateY(0) scale(1); opacity: 0.8; }
            50% { transform: translateY(-5px) scale(0.97); opacity: 1; }
            100% { transform: translateY(0) scale(1); opacity: 0.8; }
          }
          .flame {
            transform-origin: bottom center;
          }
          .outer {
            animation: flicker 1.2s infinite ease-in-out;
          }
          .inner {
            animation: flicker 0.8s infinite ease-in-out reverse;
            animation-delay: 0.1s;
          }
          .core {
            animation: floatUp 0.6s infinite ease-in-out;
          }
          .streak {
            font-family: monospace, Courier, 'new Courier';
            font-weight: 900;
            fill: #FFD700;
            filter: drop-shadow(0px 2px 3px rgba(139, 0, 0, 0.8));
            user-select: none;
          }
        `})]}),e.jsx("path",{className:"flame outer",fill:"url(#outerFlame)",d:"M50,90 C75,90 85,65 80,45 C75,25 55,5 50,5 C45,5 25,25 20,45 C15,65 25,90 50,90 Z"}),e.jsx("path",{className:"flame inner",fill:"url(#innerFlame)",d:"M50,85 C68,85 75,65 72,50 C68,35 55,18 50,18 C45,18 32,35 28,50 C25,65 32,85 50,85 Z"}),e.jsx("path",{className:"flame core",fill:"url(#coreFlame)",d:"M50,80 C60,80 65,65 62,55 C60,45 53,30 50,30 C47,30 40,45 38,55 C35,65 40,80 50,80 Z"}),e.jsx("text",{x:"50%",y:"72",textAnchor:"middle",dominantBaseline:"central",fontSize:"38",className:"streak",children:s})]});export{a as F};
