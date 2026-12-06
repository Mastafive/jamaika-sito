/* Menù comune alle pagine: hamburger su telefono, sottomenù Foto */
(function(){
  const btn=document.getElementById("menu-btn"), nav=document.getElementById("menu");
  if(!btn||!nav) return;
  const chiudi=()=>{nav.classList.remove("aperto");btn.setAttribute("aria-expanded","false");document.body.classList.remove("menu-aperto");};
  btn.addEventListener("click",()=>{const a=!nav.classList.contains("aperto");nav.classList.toggle("aperto",a);btn.setAttribute("aria-expanded",String(a));document.body.classList.toggle("menu-aperto",a);});
  nav.addEventListener("click",e=>{if(e.target.closest("a")&&!e.target.classList.contains("sotto-btn"))chiudi();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")chiudi();});
})();
