var RECEPTION = "lbsport1213@gmail.com";

(function(){
  var form=document.getElementById('cform');
  if(!form)return;
  var hint=document.getElementById('c-hint'),naiss=document.getElementById('j-naiss');
  var radios=[].slice.call(form.querySelectorAll('input[name="Profil"]'));
  var p=new URLSearchParams(location.search).get('profil');
  radios.forEach(function(r){if(r.dataset.p===p)r.checked=true});

  function profil(){var r=radios.filter(function(x){return x.checked})[0];return r?r.dataset.p:'joueuse'}
  function age(){if(!naiss.value)return null;var d=new Date(naiss.value),t=new Date(),a=t.getFullYear()-d.getFullYear();if(t.getMonth()<d.getMonth()||(t.getMonth()===d.getMonth()&&t.getDate()<d.getDate()))a--;return a}

  function update(){
    var pr=profil(),a=age(),minor=pr==='joueuse'&&a!==null&&a<18,n=0;
    [].forEach.call(form.querySelectorAll('.fs[data-for]'),function(fs){
      var keys=fs.dataset.for.split(' '),on=keys.indexOf(pr)>-1||(keys.indexOf('minor')>-1&&minor);
      fs.hidden=!on;
    });
    [].forEach.call(form.querySelectorAll('[data-only]'),function(el){
      var k=el.dataset.only,on=k==='parent'?pr==='parent':minor;
      el.hidden=!on;
    });
    [].forEach.call(form.querySelectorAll('input,select,textarea'),function(i){if(i.classList.contains('hp'))return;i.disabled=!!i.closest('[hidden]')});
    [].forEach.call(form.querySelectorAll('[data-joueuse]'),function(b){b.textContent=b.dataset[pr==='parent'?'parent':'joueuse']});
    [].forEach.call(form.querySelectorAll('.fs'),function(fs){if(fs.hidden)return;n++;var s=fs.querySelector('legend span');if(s)s.textContent=String(n).padStart(2,'0')});
  }
  radios.forEach(function(r){r.addEventListener('change',update)});
  naiss.addEventListener('change',update);
  update();

  function mark(el,bad){var f=el.closest('.field')||el.closest('.consent');if(f)f.classList.toggle('invalid',bad)}
  form.addEventListener('input',function(e){mark(e.target,false)});
  form.addEventListener('change',function(e){if(e.target.type==='checkbox'){var g=e.target.closest('.checks');if(g)mark(g,false);else mark(e.target,false)}});

  function check(){
    var first=null;
    [].forEach.call(form.querySelectorAll('[required]'),function(i){
      if(i.disabled)return;
      var bad=i.type==='checkbox'?!i.checked:(!i.value.trim()||!i.checkValidity());
      mark(i,bad);if(bad&&!first)first=i;
    });
    [].forEach.call(form.querySelectorAll('.checks[data-required]'),function(g){
      if(g.closest('[hidden]'))return;
      var bad=!g.querySelector('input:checked');mark(g,bad);if(bad&&!first)first=g.querySelector('input');
    });
    return first;
  }

  function data(){
    var o={};
    [].forEach.call(form.elements,function(i){
      if(!i.name||i.disabled||i.name==='_honey')return;
      if((i.type==='radio'||i.type==='checkbox')&&!i.checked)return;
      if(!String(i.value).trim())return;
      o[i.name]=i.value.trim();
    });
    [].forEach.call(form.querySelectorAll('.checks'),function(g){
      if(g.closest('[hidden]'))return;
      var v=[].map.call(g.querySelectorAll('input:checked'),function(x){return x.value});
      if(v.length)o[g.dataset.group]=v.join(', ');
    });
    var a=age();if(a!==null&&profil()!=='entreprise'&&profil()!=='club'&&profil()!=='media')o['Âge']=a+' ans';
    var who=profil()==='parent'&&o['Prénom de la joueuse']?o['Prénom de la joueuse']+' '+(o['Nom de la joueuse']||''):(o['Prénom']+' '+o['Nom']);
    o._subject='LB Sport · '+o.Profil+' · '+who.trim();
    o._template='table';
    o._captcha='false';
    return o;
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(form._honey.value)return;
    var bad=check();
    if(bad){hint.textContent='Il manque des informations : les champs en rouge sont obligatoires.';var t=bad.closest('.field')||bad.closest('.consent')||bad;t.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){bad.focus({preventScroll:true})},400);return}
    if(!RECEPTION){hint.textContent='Le formulaire n\'est pas encore relié à une adresse de réception. Écris nous sur Instagram en attendant.';return}
    var btn=form.querySelector('button[type="submit"]'),payload=data();
    btn.disabled=true;hint.textContent='Envoi en cours';
    fetch('https://formsubmit.co/ajax/'+encodeURIComponent(RECEPTION),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)})
      .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
      .then(function(){
        var name=String(payload['Prénom']||'').replace(/[<>&"]/g,'');
        form.innerHTML='<div class="sent"><svg style="width:28px;height:28px;color:var(--gold);flex:none"><use href="#tick"/></svg><div><b>Merci '+name+'</b><p>Ta demande est bien arrivée chez LB Sport. L\'équipe revient vers toi sous 48 heures.</p></div></div>';
        form.scrollIntoView({behavior:'smooth',block:'center'});
      })
      .catch(function(){btn.disabled=false;hint.textContent='L\'envoi n\'a pas marché. Vérifie ta connexion et réessaie, ou écris nous à lbsport1213@gmail.com.'});
  });
})();
