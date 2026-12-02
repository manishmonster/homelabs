// Portfolio interactions: language switcher, theme toggle, scroll reveal, progress bar, active nav, mobile menu, button press ripple, background parallax
// Text for English and Nepali lives in translations.js
(function(){
  var root=document.documentElement,btn=document.getElementById('theme');
  document.getElementById('yr').textContent=new Date().getFullYear();
  try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s);}catch(e){}
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rv(sel,kind,step){document.querySelectorAll(sel).forEach(function(el){var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.classList.add('reveal');if(kind)el.classList.add(kind);el.style.setProperty('--d',(i*step)+'s');});}
  if(!reduce&&'IntersectionObserver' in window){
    rv('.hero .eyebrow,.hero h1,.hero .lead,.hero .cta,.hero .status',null,.12);
    rv('.hero-photo','zoom',.3);
    rv('section h2',null,0);
    rv('.about > div',null,.12);
    rv('#about .tag',null,.05);
    rv('.card','zoom',.12);
    rv('.job','left',.15);
    rv('.contact p,.contact .btn',null,.1);
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var t=e.target;if(e.isIntersecting){t.classList.add('in');}else{t.classList.toggle('above',e.boundingClientRect.top<0);t.classList.remove('in');}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }
  var art=document.querySelector('.bg-art');
  if(art&&!reduce){
    var pmx=0,pmy=0,ptick=false;
    addEventListener('pointermove',function(e){
      pmx=(e.clientX/innerWidth-.5)*2;pmy=(e.clientY/innerHeight-.5)*2;
      if(!ptick){ptick=true;requestAnimationFrame(function(){art.style.setProperty('--mx',pmx.toFixed(3));art.style.setProperty('--my',pmy.toFixed(3));ptick=false;});}
    },{passive:true});
  }
  var bar=document.getElementById('bar'),tick=false;
  function onScroll(){var h=document.documentElement.scrollHeight-innerHeight,y=window.scrollY;bar.style.transform='scaleX('+(h>0?Math.min(y/h,1):0)+')';if(!reduce)root.style.setProperty('--py',Math.min(y*.25,160)+'px');tick=false;}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll);}},{passive:true});
  onScroll();
  var links={};
  document.querySelectorAll('nav a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a;});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.remove('active');});if(links[e.target.id])links[e.target.id].classList.add('active');}});},{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('main section[id]').forEach(function(s){so.observe(s);});
  }
  function toggleTheme(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    var next=dark?'light':'dark';
    function apply(){root.setAttribute('data-theme',next);try{localStorage.setItem('theme',next);}catch(e){}}
    if(reduce){apply();return;}
    if(!document.startViewTransition){root.classList.add('theme-anim');apply();setTimeout(function(){root.classList.remove('theme-anim');},600);return;}
    root.setAttribute('data-vt','blur');
    var vt=document.startViewTransition(apply);
    vt.ready.then(function(){
      function an(kf,pe){root.animate(kf,{duration:700,easing:'ease-in-out',pseudoElement:pe,fill:'both'});}
      an({filter:['blur(18px)','blur(0px)'],opacity:[0,1]},'::view-transition-new(root)');
      an({filter:['blur(0px)','blur(18px)'],opacity:[1,0]},'::view-transition-old(root)');
    });
    vt.finished.then(function(){root.removeAttribute('data-vt');});
  }
  var hdr=document.querySelector('header'),mb=document.getElementById('menuBtn');
  function setMenu(o){hdr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.setAttribute('aria-label',T(o?'menu_close':'menu_open'));}
  mb.addEventListener('click',function(){setMenu(!hdr.classList.contains('open'));});
  document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
  addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
  addEventListener('resize',function(){if(innerWidth>720)setMenu(false);});
  document.addEventListener('click',function(e){if(!hdr.contains(e.target))setMenu(false);});
  /* The text for each language is in translations.js (loaded before this file). */
  var lang='en';
  try{var sl=localStorage.getItem('lang');if(sl==='ne'||sl==='en')lang=sl;}catch(e){}
  function T(k){return (I18N[lang]&&I18N[lang][k])||I18N.en[k]||'';}
  var lb=document.querySelectorAll('.langpick button');
  function applyLang(){
    root.setAttribute('lang',lang);
    document.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=T(el.getAttribute('data-i18n'));});
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){el.innerHTML=T(el.getAttribute('data-i18n-html'));});
    document.querySelectorAll('[data-i18n-aria]').forEach(function(el){el.setAttribute('aria-label',T(el.getAttribute('data-i18n-aria')));});
    document.querySelectorAll('[data-i18n-alt]').forEach(function(el){el.setAttribute('alt',T(el.getAttribute('data-i18n-alt')));});
    document.title=T('title');
    var md=document.querySelector('meta[name="description"]');if(md)md.setAttribute('content',T('meta'));
    lb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lang?'true':'false');});
    setMenu(hdr.classList.contains('open'));
    moveInd();
  }
  var ind=document.querySelector('.lang-ind'),busy=false;
  function moveInd(){
    var pill=document.querySelector('.langpick'),a=document.querySelector('.langpick button[aria-pressed="true"]');
    if(!pill||!a||!ind)return;
    var pr=pill.getBoundingClientRect(),ar=a.getBoundingClientRect();
    ind.style.width=ar.width+'px';
    ind.style.transform='translateX('+(ar.left-pr.left-pill.clientLeft)+'px)';
  }
  function placeInd(){
    if(!ind)return;
    ind.style.transition='none';moveInd();
    requestAnimationFrame(function(){requestAnimationFrame(function(){ind.style.transition='';});});
  }
  function setLang(l){
    if(l===lang||busy)return;
    lang=l;
    try{localStorage.setItem('lang',l);}catch(e){}
    lb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lang?'true':'false');});
    moveInd();
    if(reduce||!document.body.animate){applyLang();return;}
    /* Animation: the visible text ripples out (top to bottom), the words are swapped, then it ripples back in */
    busy=true;
    var vh=innerHeight;
    var els=[].slice.call(document.querySelectorAll('[data-i18n],[data-i18n-html]')).filter(function(el){
      var r=el.getBoundingClientRect();
      return r.width>0&&r.bottom>0&&r.top<vh&&parseFloat(getComputedStyle(el).opacity)>.5;
    });
    var OUT=[{opacity:1,transform:'translateY(0)',filter:'blur(0px)'},{opacity:0,transform:'translateY(-14px)',filter:'blur(6px)'}];
    var IN=[{opacity:0,transform:'translateY(14px)',filter:'blur(6px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0px)'}];
    var maxD=Math.min((els.length-1)*16,200);
    els.forEach(function(el,i){el.animate(OUT,{duration:220,delay:Math.min(i*16,200),easing:'ease-in',fill:'forwards'});});
    setTimeout(function(){
      applyLang();
      els.forEach(function(el,i){
        el.getAnimations().forEach(function(a){a.cancel();});
        el.animate(IN,{duration:340,delay:Math.min(i*16,200),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
      });
      setTimeout(function(){busy=false;},340+maxD+60);
    },220+maxD+30);
  }
  lb.forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l);});});
  if(lang!=='en')applyLang();
  placeInd();
  addEventListener('resize',placeInd);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placeInd);
  if(window.ResizeObserver){var lpill=document.querySelector('.langpick');if(lpill)new ResizeObserver(function(){moveInd();}).observe(lpill);}
  btn.addEventListener('click',toggleTheme);
  document.addEventListener('pointerdown',function(e){
    var b=e.target.closest&&e.target.closest('.btn');
    if(!b||reduce)return;
    var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,sp=document.createElement('span');
    sp.className='rip';sp.style.width=sp.style.height=d+'px';
    sp.style.left=(e.clientX-r.left-d/2)+'px';sp.style.top=(e.clientY-r.top-d/2)+'px';
    b.appendChild(sp);sp.addEventListener('animationend',function(){sp.remove();});
  });
})();
