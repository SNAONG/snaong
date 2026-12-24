/* Envoi des formulaires SNA au script Google (secours : e-mail classique) */
(function(){
  var URL_SCRIPT='https://script.google.com/macros/s/AKfycbzvaoF5HRB6bdtXqvo9XhOsZRm20cBLSa-z_xFKHfEEu3q2LHsKvyGE_2U29rAvYGSs/exec';
  function piege(){
    document.querySelectorAll('#contact-form,#don-form,#apply-form').forEach(function(f){
      var i=document.createElement('input'); i.name='website'; i.tabIndex=-1; i.autocomplete='off';
      i.style.cssText='position:absolute;left:-9999px'; i.setAttribute('aria-hidden','true'); f.appendChild(i);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',piege); else piege();
  window.snaEnvoyer=function(form,objet,texte,mailto){
    if(form.dataset.envoi) return;
    form.dataset.envoi='1';
    var btn=form.querySelector('[type=submit]'); if(btn) btn.disabled=true;
    var info=form.querySelector('.envoi-info');
    if(!info){ info=document.createElement('p'); info.className='envoi-info'; info.setAttribute('role','status'); info.style.cssText='margin-top:14px;font-weight:600;color:#2E7D4F;grid-column:1/-1'; form.appendChild(info); }
    info.textContent='Envoi en cours...';
    var val=function(s){ var e=form.querySelector(s); return e?e.value.trim():''; };
    var ref='SNA-'+Date.now().toString(36).toUpperCase();
    var stop=new AbortController(), t=setTimeout(function(){stop.abort();},20000);
    fetch(URL_SCRIPT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:stop.signal,
      body:JSON.stringify({ref:ref,objet:objet,nom:val('#f-name'),contact:val('#f-email'),message:texte,website:val('[name=website]')})})
    .then(function(r){return r.json();}).then(function(r){
      if(!r.ok) throw new Error();
      form.reset();
      info.textContent='Merci ! Votre message est bien envoyé (réf : '+ref+'). Un accusé de réception vous est adressé par e-mail.';
    }).catch(function(){
      info.textContent='Envoi direct impossible : votre messagerie va s’ouvrir pour envoyer le message.';
      window.location.href=mailto;
    }).then(function(){ clearTimeout(t); delete form.dataset.envoi; if(btn) btn.disabled=false; });
  };
})();
