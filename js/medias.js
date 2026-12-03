var MEDIAS = [
];

(function(){
  var grid=document.getElementById('medias'),empty=document.getElementById('media-empty'),btns=[].slice.call(document.querySelectorAll('[data-m]')),f='all';
  var labels={interview:'Interview',video:'Vidéo',presse:'Presse'};
  function e(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function ytid(u){var m=String(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:''}
  ['all','interview','video','presse'].forEach(function(k){var el=document.getElementById('c-'+k);if(el)el.textContent=k==='all'?MEDIAS.length:MEDIAS.filter(function(x){return x.type===k}).length});
  function card(x){
    var id=ytid(x.youtube),ph='';
    if(id)ph='<div class="ph"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt="" loading="lazy"><button type="button" data-yt="'+id+'" aria-label="Lire la vidéo '+e(x.titre)+'"></button></div>';
    else if(x.image)ph='<div class="ph"><img src="'+e(x.image)+'" alt="" loading="lazy"></div>';
    var meta=[x.joueuse,x.media,x.date].filter(Boolean).map(e).join(' · ');
    var link=x.lien?'<a class="read" href="'+e(x.lien)+'" target="_blank" rel="noopener">Lire l\'article</a>':'';
    return '<article class="media-card">'+ph+'<div class="body"><span class="tag">'+(labels[x.type]||'Média')+'</span><h3>'+e(x.titre)+'</h3><small>'+meta+'</small>'+link+'</div></article>';
  }
  function run(){
    var list=MEDIAS.filter(function(x){return f==='all'||x.type===f});
    grid.innerHTML=list.map(card).join('');
    empty.hidden=list.length>0;
    grid.hidden=list.length===0;
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===f?'true':'false')});
  }
  btns.forEach(function(b){b.addEventListener('click',function(){f=b.dataset.m;run()})});
  grid.addEventListener('click',function(ev){var b=ev.target.closest('[data-yt]');if(!b)return;var ph=b.parentNode;ph.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1" title="Vidéo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'});
  run();
})();
