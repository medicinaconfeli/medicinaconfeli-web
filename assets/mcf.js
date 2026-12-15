/* Medicina con Feli · motor de módulos · @medicinaconfeli */
(function(){
const AR="@medicinaconfeli";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
function wm(n){let h="";for(let i=0;i<(n||14);i++)h+=`<span>${(AR+" · ").repeat(7)}</span>`;
 return `<div class="wm" aria-hidden="true">${h}</div>`}

function start(cfg){
 const units=cfg.units, content=cfg.content||{};
 let cur=units.find(u=>!u.soon&&!u.href)?.id||units[0].id;

 function drawUnits(){
  $("#units").innerHTML=units.map(u=>{
   const soon=u.soon&&!u.href;
   const tag=u.href?"a":"button";
   const attrs=u.href?`href="${u.href}"`:`type="button" data-u="${u.id}"`;
   return `<${tag} class="unit${soon?" soon":""}" ${attrs} aria-current="${u.id===cur&&!u.href}">
    <span class="n">${u.n}</span>${esc(u.t)}${u.href?` <span aria-hidden="true" style="margin-left:auto;opacity:.5">${/^https?:/.test(u.href)?"↗":"→"}</span>`:""}</${tag}>`;
  }).join("");
  $("#units").querySelectorAll("button.unit").forEach(b=>b.onclick=()=>{cur=b.dataset.u;render()});
 }
 function render(){
  const u=units.find(x=>x.id===cur)||units[0];
  const pane=$("#pane");
  const fn=content[u.id];
  if(fn){
   pane.innerHTML=fn();
   if(cfg.after)cfg.after(u.id,pane);
  }else{
   pane.innerHTML=`<div class="soonbox"><h3>${esc(u.t)}</h3>
    <p>Todavía no cargué este tema. Si lo necesitás para rendir, pedímelo y lo armo.</p>
    <p><a href="https://www.instagram.com/medicinaconfeli" target="_blank" rel="noopener">Pedilo en ${AR}</a></p></div>`;
  }
  history.replaceState(null,"","#"+u.id);
  drawUnits();
  pane.focus?.();
 }
 const h=decodeURIComponent(location.hash.slice(1));
 if(h&&units.some(u=>u.id===h&&!u.href))cur=h;
 drawUnits();render();
}
window.MCF={AR,esc,wm,start};
})();
