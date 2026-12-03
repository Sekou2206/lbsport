(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m){
    function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');document.body.style.overflow=o?'hidden':''}
    b.addEventListener('click',function(){set(!m.classList.contains('open'))});
    m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
    window.addEventListener('resize',function(){if(window.innerWidth>1000&&m.classList.contains('open'))set(false)});
  }
})();
(function(){
  var lb=document.getElementById('lb');
  if(!lb)return;
  var cards=[].slice.call(document.querySelectorAll('.aff')),img=document.getElementById('lb-img'),n=document.getElementById('lb-n'),t=document.getElementById('lb-t'),cur=0,last=null,x0=null;
  function show(i){cur=(i+cards.length)%cards.length;var c=cards[cur],src=c.querySelector('img');img.src=src.src;img.alt=src.alt;n.textContent=String(cur+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');t.textContent=c.querySelector('b').textContent}
  function open(i){last=document.activeElement;show(i);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()}
  function close(){lb.hidden=true;document.body.style.overflow='';if(last)last.focus()}
  cards.forEach(function(c,i){c.addEventListener('click',function(){open(i)})});
  lb.querySelector('.lb-x').addEventListener('click',close);
  lb.querySelector('.prev').addEventListener('click',function(){show(cur-1)});
  lb.querySelector('.next').addEventListener('click',function(){show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1));x0=null});
})();
(function(){
  var root=document.getElementById('catalogue');
  if(!root)return;
  var btns=[].slice.call(document.querySelectorAll('.filters [data-f]')),q=document.getElementById('q'),none=document.getElementById('none'),groups=[].slice.call(root.querySelectorAll('.cat-group')),f='all';
  var p=new URLSearchParams(location.search).get('filtre');
  if(p&&btns.some(function(b){return b.dataset.f===p}))f=p;
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function run(){
    var term=norm(q.value.trim()),total=0;
    groups.forEach(function(g){
      var n=0;
      [].forEach.call(g.querySelectorAll('.card'),function(c){var ok=!term||norm(c.dataset.search).indexOf(term)>-1;c.hidden=!ok;if(ok)n++});
      var on=(f==='all'||g.dataset.g===f)&&n>0;g.hidden=!on;if(on)total+=n;
    });
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f?'true':'false')});
    none.classList.toggle('on',total===0);
  }
  btns.forEach(function(b){b.addEventListener('click',function(){f=b.dataset.f;run()})});
  q.addEventListener('input',run);
  run();
})();
