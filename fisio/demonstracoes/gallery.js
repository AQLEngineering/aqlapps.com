"use strict";
(() => {
  const API="https://djeijlkqypvaznmlvtxe.supabase.co/functions/v1/aql-video-gallery";
  const KEY="aql-gallery-link-v2";
  const $=id=>document.getElementById(id);
  const locked=$("locked"),gallery=$("gallery"),cards=$("cards"),count=$("count"),search=$("search"),status=$("accessMessage"),player=$("player"),frame=$("videoFrame"),consent=$("playConsent"),load=$("loadVideo");
  const tabs=[...document.querySelectorAll(".tab")];
  const catIcons={gestao:"M16 24h64v55H16z M16 40h64 M28 16v16 M68 16v16 M29 52h12 M51 52h15 M29 65h12 M51 65h15",utente:"M27 15h42v68H27z M35 27h26 M35 42h24 M35 55h24 M35 68h14",clinico:"M48 30v22 M48 40l-25 8 M48 40l25 8 M48 52L34 76 M48 52l14 24 M56 21a8 8 0 1 1-16 0 8 8 0 0 1 16 0",lia:"M13 28V16h12 M71 16h12v12 M83 68v12H71 M25 80H13V68 M24 48s11-15 24-15 24 15 24 15-11 15-24 15-24-15-24-15z M55 48a7 7 0 1 1-14 0 7 7 0 0 1 14 0"};
  let token=null,catalog=[],current="all",requestEpoch=0,selected=null;
  const valid=s=>typeof s==="string"&&/^[A-Za-z0-9_-]{43}$/.test(s);
  function readLink(){
    const hash=location.hash;
    try{
      if(hash){
        // A shared high-entropy link opens automatically; fragment is not transmitted in the document request.
        const candidate=new URLSearchParams(hash.slice(1)).get("galeria");
        token=valid(candidate)?candidate:null;
        if(token)sessionStorage.setItem(KEY,token);else sessionStorage.removeItem(KEY);
        history.replaceState(null,"",location.pathname);
      }else{
        const saved=sessionStorage.getItem(KEY);token=valid(saved)?saved:null;
      }
    }catch(_){if(hash){const candidate=new URLSearchParams(hash.slice(1)).get("galeria");token=valid(candidate)?candidate:null;try{history.replaceState(null,"",location.pathname);}catch(_){}}}
    return Boolean(hash);
  }
  const normalize=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
  function showLock(message){requestEpoch++;catalog=[];selected=null;closePlayback();gallery.classList.add("hidden");locked.classList.remove("hidden");cards.replaceChildren();$("accessTitle").textContent="Galeria reservada";status.textContent=message||"Utilize a ligação partilhada pela equipa AQL para ver todas as demonstrações.";$("contactLink").classList.remove("hidden");window.scrollTo(0,0);}
  function clearToken(){token=null;try{sessionStorage.removeItem(KEY);}catch(_){}}
  function closePlayback(){if(player.open)player.close();frame.replaceChildren();load.disabled=false;selected=null;}
  function showGallery(items){catalog=items;locked.classList.add("hidden");gallery.classList.remove("hidden");current="all";search.value="";tabs.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.cat===current)));render();window.scrollTo(0,0);}
  async function api(action,body={}){if(!valid(token)){const e=new Error("Ligação inválida.");e.code="DENIED";throw e;}const res=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({action,...body}),credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"});if(res.status===401||res.status===403){const e=new Error("Acesso inválido.");e.code="DENIED";throw e;}if(!res.ok)throw new Error("Não foi possível abrir a galeria. Tente novamente mais tarde.");return res.json();}
  function render(){const q=normalize(search.value.trim());const list=catalog.filter(x=>(current==="all"||x.cat===current)&&normalize(x.name+" "+x.title+" "+x.desc).includes(q));cards.replaceChildren();for(const x of list){const card=el("article","card"),thumb=el("div","thumb "+(["dark","teal","purple"].includes(x.theme)?x.theme:""));const icon=document.createElementNS("http://www.w3.org/2000/svg","svg");icon.setAttribute("viewBox","0 0 96 96");icon.setAttribute("fill","none");icon.setAttribute("stroke-linecap","round");icon.setAttribute("stroke-linejoin","round");icon.setAttribute("aria-hidden","true");const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d",catIcons[x.cat]||catIcons.gestao);icon.append(path);thumb.append(icon,el("span","badge","AQL Fisio"),el("span","thumb-label",x.duration));const body=el("div","body");body.append(el("span","category",x.category),el("h3","",x.title),el("p","",x.desc));const foot=el("div","card-foot"),btn=el("button","placeholder","Ver demonstração ▶");btn.type="button";btn.setAttribute("aria-label","Ver "+x.title);btn.addEventListener("click",()=>openPlayer(x));foot.append(btn,el("span","meta",x.duration));body.append(foot);card.append(thumb,body);cards.append(card);}count.textContent=list.length+" "+(list.length===1?"demonstração":"demonstrações");if(!list.length)cards.append(el("div","empty","Nenhuma demonstração corresponde à pesquisa."));}
  async function refresh(hadHash=false){if(!token){showLock(hadHash?"A ligação não é válida. Solicite a ligação atual à equipa AQL.":undefined);return;}const epoch=++requestEpoch;try{const data=await api("catalog");if(epoch!==requestEpoch)return;showGallery(data.catalog);}catch(e){if(epoch!==requestEpoch)return;if(e.code==="DENIED")clearToken();showLock(e.code==="DENIED"?"Esta ligação deixou de estar disponível. Solicite a ligação atual à equipa AQL.":e.message);}}
  function openPlayer(x){requestEpoch++;selected=x;frame.replaceChildren();consent.classList.remove("hidden");load.disabled=false;$("videoTitle").textContent=x.title;if(!player.open)player.showModal();}
  async function play(){const x=selected;if(!x)return;const epoch=++requestEpoch;load.disabled=true;frame.replaceChildren(el("p","","A preparar o vídeo…"));try{const data=await api("play",{key:x.key});if(epoch!==requestEpoch||!player.open)return;if(!/^[A-Za-z0-9_-]{11}$/.test(data.videoId))throw new Error("O vídeo não está disponível.");const f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+data.videoId+"?autoplay=1&rel=0";f.title=x.title;f.referrerPolicy="strict-origin-when-cross-origin";f.allow="autoplay; encrypted-media; fullscreen; picture-in-picture";f.allowFullscreen=true;frame.replaceChildren(f);consent.classList.add("hidden");}catch(e){if(epoch!==requestEpoch)return;if(e.code==="DENIED"){clearToken();showLock("Esta ligação deixou de estar disponível. Solicite a ligação atual.");}else{frame.replaceChildren(el("p","",e.message));load.disabled=false;}}}
  tabs.forEach(tab=>tab.addEventListener("click",()=>{current=tab.dataset.cat;tabs.forEach(t=>t.setAttribute("aria-pressed",String(t===tab)));render();}));search.addEventListener("input",render);$("closePlayer").addEventListener("click",closePlayback);player.addEventListener("close",()=>{requestEpoch++;frame.replaceChildren();load.disabled=false;selected=null;});load.addEventListener("click",play);
  window.addEventListener("hashchange",()=>{const had=readLink();if(had)refresh(had);});
  refresh(readLink());
})();
