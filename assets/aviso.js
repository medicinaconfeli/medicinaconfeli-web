/* Medicina con Feli · barra "web en construcción" · @medicinaconfeli
   Se agrega sola arriba de todo con <script src="/assets/aviso.js" defer>.
   Para sacarla de toda la web: vaciar este archivo o poner ON=false. */
(function(){
var ON=true;
var TXT="Estoy construyendo la web y actualizando cosas: puede que veas secciones a medio armar.";
if(!ON||document.getElementById("mcf-aviso"))return;
try{if(sessionStorage.getItem("mcf-aviso-off"))return}catch(e){}
var css="#mcf-aviso{position:absolute;top:0;left:0;right:0;z-index:60;box-sizing:border-box;margin:0;display:flex;align-items:center;justify-content:center;gap:10px;"+
 "background:#d01c24;color:#fff;font:600 14px/1.35 Prompt,system-ui,-apple-system,sans-serif;"+
 "padding:8px 44px 8px 14px;padding-top:calc(8px + env(safe-area-inset-top,0px));text-align:center}"+
 "#mcf-aviso .d{flex:none;width:10px;height:10px;border-radius:50%;background:#fff;"+
 "box-shadow:0 0 0 0 rgba(255,255,255,.7);animation:mcf-titila 1.1s ease-in-out infinite}"+
 "#mcf-aviso button{position:absolute;right:8px;top:50%;transform:translateY(-50%);margin-top:calc(env(safe-area-inset-top,0px)/2);"+
 "background:none;border:0;color:#fff;font:400 22px/1 system-ui,sans-serif;width:32px;height:32px;cursor:pointer;opacity:.85;border-radius:8px}"+
 "#mcf-aviso button:hover,#mcf-aviso button:focus-visible{opacity:1;background:rgba(255,255,255,.18);outline:none}"+
 "@keyframes mcf-titila{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(255,255,255,.7)}50%{opacity:.25;box-shadow:0 0 0 6px rgba(255,255,255,0)}}"+
 "@media (prefers-reduced-motion:reduce){#mcf-aviso .d{animation:none}}"+
 "@media print{#mcf-aviso{display:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var b=document.createElement("div");b.id="mcf-aviso";b.setAttribute("role","status");
b.innerHTML='<span class="d" aria-hidden="true"></span><span>'+TXT+'</span>'+
 '<button type="button" aria-label="Cerrar aviso">×</button>';
/* La barra va fuera del flujo del <body> (algunas páginas usan body flex/grid)
   y le hacemos lugar con padding-top en <html>. */
var H=document.documentElement,pad0=parseFloat(getComputedStyle(H).paddingTop)||0;
function fit(){H.style.paddingTop=(pad0+b.offsetHeight)+"px"}
b.querySelector("button").onclick=function(){b.remove();H.style.paddingTop="";try{sessionStorage.setItem("mcf-aviso-off","1")}catch(e){}};
document.body.appendChild(b);fit();
if(window.ResizeObserver)new ResizeObserver(fit).observe(b);else addEventListener("resize",fit);
})();
