(function(){window.__swOK=1;document.documentElement.className='js';
  var d=document,b=d.body,h=d.querySelector('.site-head'),bu=d.querySelector('.burger');
  function sc(){h&&h.classList.toggle('scrolled',window.scrollY>8);stage()}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.classList.contains('menu-open')){cerrar();bu&&bu.focus()}});
  if(bu)bu.addEventListener('click',function(){var o=b.classList.toggle('menu-open');bu.setAttribute('aria-expanded',o);bu.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')});
  function cerrar(){b.classList.remove('menu-open');if(bu){bu.setAttribute('aria-expanded','false');bu.setAttribute('aria-label','Menü öffnen')}}
  d.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',cerrar)});
  window.addEventListener('resize',function(){if(window.innerWidth>991)cerrar()});
  var st=d.querySelector('[data-stage]'),rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function stage(){if(!st||rm)return;var r=st.getBoundingClientRect(),vh=window.innerHeight,p=Math.min(1,Math.max(0,(vh-r.top)/(vh*0.9)));st.style.setProperty('--s',(0.92+0.08*p).toFixed(4));st.style.setProperty('--rx',(8-8*p).toFixed(2)+'deg')}
  window.addEventListener('scroll',sc,{passive:true});sc();
  var mb=d.querySelector('.mq-btn');if(mb)mb.addEventListener('click',function(){var on=mb.getAttribute('aria-pressed')!=='true';mb.setAttribute('aria-pressed',on);mb.textContent=on?'Laufband fortsetzen':'Laufband anhalten';d.querySelector('.band').classList.toggle('paused',on)});
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(e,i){e.style.transitionDelay=(i%4)*60+'ms';io.observe(e)})}
  else els.forEach(function(e){e.classList.add('in')});
})();
