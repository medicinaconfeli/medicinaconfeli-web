/* Medicina con Feli · modo oscuro (todas las páginas) y luz cálida (solo apuntes).
   Íconos: Tabler "contrast" (MIT) y Lucide "sunset" (ISC).
   Guarda la elección en localStorage (mcf-tema, mcf-calida). */
(function(){
var H=document.documentElement,LS=window.localStorage;
function get(k,d){try{var v=LS.getItem(k);return v===null?d:v}catch(e){return d}}
function set(k,v){try{LS.setItem(k,v)}catch(e){}}
var mq=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):{matches:false};
var nativo=false; /* páginas con paleta oscura propia (light-dark) */
function esNativo(){var m=document.querySelector('meta[name="mcf-dark"]');return !!m&&m.content==="nativo"}
function oscuro(){var t=get("mcf-tema","");return t?t==="oscuro":mq.matches}
var css=
 /* modo oscuro por variables: las láminas/tarjetas de papel conservan su paleta clara */
 'html[data-tema="oscuro"]:root{color-scheme:dark;--bg:#12151f;--card:#181c2a;--ink:#e8ebf4;--mut:#a3acc4;--muted:#a3acc4;--line:#2b3248;--soft:#1c2133;--fill:#2d3a5c;--red:#e63b42}'+
 'html[data-tema="oscuro"] :is(.lamwrap,.mapcard,.doc,.form,.ph,.zb){--ink:#232d49;--mut:#5d6680;--muted:#5d6680;--line:#e3e7ef;--soft:#eef2f8;--card:#fff;--red:#d01c24;color:#232d49}'+
 'html[data-tema="oscuro"]{background:#12151f}'+
 '#mcf-tools{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;flex-direction:column;gap:10px;font-family:Prompt,system-ui,sans-serif}'+
 '#mcf-tools button{width:46px;height:46px;border-radius:50%;border:1.5px solid #e3e7ef;background:#fff;color:#232d49;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 6px 18px -8px rgba(35,45,73,.5);position:relative}'+
 '#mcf-tools button:focus-visible{outline:3px solid #d01c24;outline-offset:2px}'+
 '#mcf-tools button[aria-pressed=true]{background:#232d49;color:#fff;border-color:#232d49}'+
 '#mcf-tools svg{width:24px;height:24px}'+
 '#mcf-tools .niv{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;border-radius:9px;background:#d01c24;color:#fff;font:700 11px/18px Prompt,sans-serif;text-align:center;padding:0 4px}'+
 'html[data-tema="oscuro"] #mcf-tools button{background:#181c2a;color:#e8ebf4;border-color:#2b3248}'+
 'html[data-tema="oscuro"] #mcf-tools button[aria-pressed=true]{background:#e8ebf4;color:#12151f;border-color:#e8ebf4}'+
 '#mcf-calida{position:fixed;inset:0;z-index:2147482000;pointer-events:none;background:#ff8c1a;mix-blend-mode:multiply;opacity:0;transition:opacity .25s}'+
 '@media print{#mcf-tools,#mcf-calida{display:none!important}}';
var st=document.createElement("style");st.textContent=css;(document.head||H).appendChild(st);
function aplicar(){
 var o=oscuro();
 H.setAttribute("data-tema",o?"oscuro":"claro");
 H.setAttribute("data-theme",o?"dark":"light"); /* páginas con paleta propia */
 if(esNativo())H.style.colorScheme=o?"dark":"light";
}
aplicar();
if(mq.addEventListener)mq.addEventListener("change",function(){if(!get("mcf-tema",""))aplicar()});
function init(){
 aplicar();
 var lectura=!!document.querySelector('script[src*="mcf.js"],.lamwrap')||/\/micologia\//.test(location.pathname);
 var box=document.createElement("div");box.id="mcf-tools";
 var b1=document.createElement("button");b1.type="button";
 b1.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17a5 5 0 0 0 0 -10v10"/></svg>';
 function p1(){var o=oscuro();b1.setAttribute("aria-pressed",o);b1.setAttribute("aria-label",o?"Volver al modo claro":"Activar modo oscuro");b1.title=b1.getAttribute("aria-label")}
 b1.onclick=function(){set("mcf-tema",oscuro()?"claro":"oscuro");aplicar();p1()};
 p1();box.appendChild(b1);
 document.documentElement.appendChild(box);
 if(lectura){
  var ov=document.createElement("div");ov.id="mcf-calida";ov.setAttribute("aria-hidden","true");H.appendChild(ov);
  var b2=document.createElement("button");b2.type="button";
  b2.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9V3"/><path d="m15 6-3 3-3-3"/><path d="M16 17a4 4 0 0 0-8 0"/><path d="m19.07 9.93-1.41 1.41"/><path d="M2 17h2"/><path d="M20 17h2"/><path d="M22 21H2"/><path d="m4.93 9.93 1.41 1.41"/></svg><span class="niv" hidden></span>';
  var NIV=["Luz cálida: apagada","Luz cálida: suave","Luz cálida: fuerte"],OP=[0,.16,.3];
  function p2(){var n=parseInt(get("mcf-calida","0"),10)||0;ov.style.opacity=OP[n];b2.setAttribute("aria-pressed",n>0);b2.setAttribute("aria-label",NIV[n]+" (tocá para cambiar)");b2.title=NIV[n];
   var s=b2.querySelector(".niv");s.hidden=!n;s.textContent=n}
  b2.onclick=function(){set("mcf-calida",String(((parseInt(get("mcf-calida","0"),10)||0)+1)%3));p2()};
  p2();box.insertBefore(b2,b1);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
