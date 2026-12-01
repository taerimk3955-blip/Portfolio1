(function(){
  var sections = document.querySelectorAll('section[id]');
  var railLis = document.querySelectorAll('#rail li');

  var spy = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        railLis.forEach(function(li){
          li.classList.toggle('on', li.querySelector('a').getAttribute('href') === '#'+e.target.id);
        });
      }
    });
  }, {threshold:0.4});
  sections.forEach(function(s){ spy.observe(s); });

  var reveal = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('show'); }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal, .reveal-left').forEach(function(el){ reveal.observe(el); });
})();

(function(){const tabs=[...document.querySelectorAll('[data-work-tab]')];function select(tab){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});document.querySelectorAll('#work-web .reveal').forEach(el=>el.classList.add('show'))}tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];next.focus();select(next)}})})})();
