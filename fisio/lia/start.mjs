// Existing WhatsApp consent path remains sole authority; no validation or grant here.
export function invitationTarget(hash){
 const m=/^#([pe])([a-f0-9]{32})$/.exec(hash);
 if(!m)return null;
 return {lang:m[1]==='e'?'es-ES':'pt-PT',href:'https://wa.me/351969381300?text='+encodeURIComponent('Olá! Quero escolher autorizações da LIA. Código privado: ')+m[2]};
}
if(typeof document!=='undefined'){
 const renderInvite=()=>{
  const t=invitationTarget(location.hash),es=t?.lang==='es-ES'||(!t&&location.hash.startsWith('#e'));
  document.documentElement.lang=es?'es-ES':'pt-PT';
  const title=document.getElementById('title'),description=document.getElementById('description'),button=document.getElementById('open'),status=document.getElementById('status');
  title.textContent=es?'Abre WhatsApp':'Abra o WhatsApp';
  description.textContent=es?'Podrás elegir tus autorizaciones en la conversación, sin vincularte automáticamente.':'Pode escolher as suas autorizações na conversa, sem aderir automaticamente.';
  button.textContent=es?'Continuar en WhatsApp':'Continuar no WhatsApp';
  button.hidden=true;button.removeAttribute('href');
  if(t){button.href=t.href;button.hidden=false;status.textContent=es?'Elige las autorizaciones al continuar.':'Escolha as autorizações ao continuar.';history.replaceState(null,'',location.pathname);}
  else{status.textContent=es?'Enlace incompleto o no válido. Solicita un nuevo enlace a tu clínica.':'Ligação incompleta ou inválida. Peça um novo convite à sua clínica.';}
 };
 addEventListener('hashchange',renderInvite);
 renderInvite();
}
