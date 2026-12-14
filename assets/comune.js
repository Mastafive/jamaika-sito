/* Menù comune alle pagine: hamburger su telefono, sottomenù Foto */
(function(){
  const btn=document.getElementById("menu-btn"), nav=document.getElementById("menu");
  if(!btn||!nav) return;
  const chiudi=()=>{nav.classList.remove("aperto");btn.setAttribute("aria-expanded","false");document.body.classList.remove("menu-aperto");};
  btn.addEventListener("click",()=>{const a=!nav.classList.contains("aperto");nav.classList.toggle("aperto",a);btn.setAttribute("aria-expanded",String(a));document.body.classList.toggle("menu-aperto",a);});
  nav.addEventListener("click",e=>{if(e.target.closest("a")&&!e.target.classList.contains("sotto-btn"))chiudi();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")chiudi();});
})();

/* Consenso cookie e contenuti esterni (Linee guida Garante 10/6/2021)
   - niente parte prima del consenso: Metricool (statistiche) e player Mixcloud (contenuti esterni)
   - la X e "Rifiuta" valgono come rifiuto; la scelta vale 6 mesi, poi si richiede */
(function(){
  const CHIAVE="jmb-consenso", DURATA=182*864e5, METRICOOL="https://tracker.metricool.com/c3po.jpg?hash=57b6ebbe3317fa2c335d9f9233f6a6b6";
  const leggi=()=>{try{const c=JSON.parse(localStorage.getItem(CHIAVE)||"null");if(c&&Date.now()-c.quando<DURATA)return c;}catch(e){}return null;};
  const salva=(stat,est)=>{const c={statistiche:!!stat,esterni:!!est,quando:Date.now()};try{localStorage.setItem(CHIAVE,JSON.stringify(c));}catch(e){}window.JMB_CONSENSO=c;applica(c);return c;};

  function caricaPlayer(){document.querySelectorAll("iframe[data-src]").forEach(f=>{f.src=f.dataset.src;f.removeAttribute("data-src");f.hidden=false;const p=f.previousElementSibling;if(p&&p.classList.contains("blocco-esterno"))p.remove();});}
  let contato=false;
  function applica(c){
    if(c.statistiche&&!contato){contato=true;const i=new Image(1,1);i.alt="";i.src=METRICOOL;}
    if(c.esterni)caricaPlayer();
  }
  /* bottone "Carica il player" dentro il riquadro: vale come consenso ai contenuti esterni */
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-carica-esterni]");
    if(b){const c=leggi()||{statistiche:false};salva(c.statistiche,true);chiudi();}
    if(e.target.closest("[data-preferenze-cookie]")){e.preventDefault();apri(true);}
  });

  let box;
  function costruisci(){
    box=document.createElement("div");box.className="cookie";box.setAttribute("role","dialog");box.setAttribute("aria-labelledby","ck-t");box.setAttribute("aria-describedby","ck-d");
    box.innerHTML=`<button type="button" class="ck-x" data-ck="no" aria-label="Chiudi e rifiuta">×</button>
      <p class="ck-t" id="ck-t">Cookie e contenuti esterni</p>
      <p id="ck-d">Il sito funziona anche senza. Con il tuo consenso contiamo le visite con Metricool e carichiamo il player di Mixcloud per ascoltare RADIO JMB. Se chiudi o rifiuti, non parte niente dei due. <a href="cookie.html">Cookie policy</a> · <a href="privacy.html">Privacy</a></p>
      <div class="ck-scelte" hidden>
        <label><input type="checkbox" checked disabled> Tecnici: menù, sconto già ricevuto, questa scelta (sempre attivi)</label>
        <label><input type="checkbox" id="ck-stat"> Statistiche: conteggio visite con Metricool</label>
        <label><input type="checkbox" id="ck-est"> Contenuti esterni: player Mixcloud di RADIO JMB</label>
      </div>
      <div class="ck-tasti">
        <button type="button" class="btn btn-linea" data-ck="no">Rifiuta</button>
        <button type="button" class="btn btn-linea" data-ck="scegli">Personalizza</button>
        <button type="button" class="btn btn-linea" data-ck="salva" hidden>Salva le scelte</button>
        <button type="button" class="btn btn-linea" data-ck="si">Accetta tutto</button>
      </div>`;
    document.body.appendChild(box);
    box.addEventListener("click",e=>{const a=e.target.closest("[data-ck]");if(!a)return;const k=a.dataset.ck;
      if(k==="no"){salva(false,false);chiudi();}
      else if(k==="si"){salva(true,true);chiudi();}
      else if(k==="scegli"){box.querySelector(".ck-scelte").hidden=false;a.hidden=true;box.querySelector('[data-ck="salva"]').hidden=false;}
      else if(k==="salva"){salva(box.querySelector("#ck-stat").checked,box.querySelector("#ck-est").checked);chiudi();}
    });
    box.addEventListener("keydown",e=>{if(e.key==="Escape"){salva(false,false);chiudi();}});
  }
  function apri(scelte){
    if(!box)costruisci();
    const c=leggi();box.querySelector("#ck-stat").checked=!!(c&&c.statistiche);box.querySelector("#ck-est").checked=!!(c&&c.esterni);
    if(scelte){box.querySelector(".ck-scelte").hidden=false;box.querySelector('[data-ck="scegli"]').hidden=true;box.querySelector('[data-ck="salva"]').hidden=false;}
    box.classList.add("aperto");box.querySelector("button").focus({preventScroll:true});
  }
  function chiudi(){if(box)box.classList.remove("aperto");}
  const c=leggi(); window.JMB_CONSENSO=c;
  if(c)applica(c); else apri(false);
})();
