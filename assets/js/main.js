(function(){
var root=document.documentElement;
function autoPhase(){var h=new Date().getHours();return h>=5&&h<11?'morning':h>=11&&h<17?'afternoon':h>=17&&h<20?'sunset':'night';}
function dayPhase(){var p=autoPhase();return (p==='night'||p==='sunset')?'afternoon':p;}
function effective(){var m=null;try{m=sessionStorage.getItem('vineara-manual');}catch(e){}
  if(m==='night')return 'night';if(m==='day')return dayPhase();return autoPhase();}
var reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---- v13 melt engine: interpolate every colour/opacity per frame ---- */
var BASE={'--green':'#14532d','--deep':'#0c3a20','--leaf':'#43a047','--gold':'#c9a227','--gold-soft':'#e6c85a',
'--bg':'#f4f8e8','--paper':'#fffdf4','--cream':'#faf6ec','--card':'#ffffff','--ink':'#1d2f24','--muted':'#54665a',
'--line':'#dce5c8','--header':'#fffdf4','--nav-bg':'#fffdf4','--hero-ink':'#ffffff','--hero-sub':'#f2f8e9',
'--panel':'rgba(10,46,26,.55)','--eyebrow':'#7c6108','--btn-bg':'#14532d','--btn-ink':'#ffffff','--btn-hover':'#0c3a20',
'--footer-bg':'#0c3a20','--footer-ink':'#dcead9','--glow':'rgba(255,190,70,0)','--ray':'rgba(255,236,160,.55)',
'--phase-tint':'rgba(255,238,170,.2)','--phase-deep':'rgba(70,130,60,.1)','--news-1':'#0c3a20','--news-2':'#14532d','--news-3':'#1d6a3a',
'--heading':'#0c3a20','--link':'#14532d','--nav-ink':'#0c3a20','--brand-ink':'#0c3a20','--tagline':'#54665a',
'--toggle-ink':'#0c3a20','--toggle-glow':'rgba(255,190,70,0)','--gold-glow':'rgba(255,190,70,0)','--news-glow':'rgba(255,190,70,0)',
'--tool-result':'rgba(20,83,45,.08)','--safe':'#1d7a3f','--unsafe':'#b3261e','--leaf-a':'#7bc47f','--leaf-b':'#2e7d32',
'--scrim-a':'rgba(5,32,17,.72)','--scrim-b':'rgba(5,32,17,.48)','--scrim-c':'rgba(5,32,17,.05)','--scrim-d':'rgba(4,24,13,.78)',
'--wash-a':'rgba(255,238,170,.2)','--wash-b':'rgba(70,130,60,.1)','--orb-1':'#fff8d6','--orb-2':'#ffe98a','--orb-glow':'rgba(255,232,150,.5)',
'--shadow-c':'rgba(20,83,45,.14)'};
var NUM={'--night-o':0,'--lamp-o':0,'--photo-lamp-o':0,'--firefly-o':0,'--logo-o':0,'--orb-o':1,'--leaf-o':.55,
'--f-b':1.05,'--f-s':1.06,'--f-c':1.01,'--f-sepia':.07,'--f-hue':-3};
var PAL={
morning:{c:{'--bg':'#eef6e2','--paper':'#fffef6','--cream':'#f7f3df','--ray':'rgba(255,240,170,.65)'},n:{}},
afternoon:{c:{'--bg':'#e8f3dc','--paper':'#fffdf2','--cream':'#f4efdc','--ray':'rgba(255,250,200,.55)',
 '--phase-tint':'rgba(210,240,255,.14)','--phase-deep':'rgba(40,110,70,.08)','--wash-a':'rgba(210,240,255,.14)','--wash-b':'rgba(40,110,70,.08)',
 '--orb-1':'#ffffff','--orb-2':'#fff3b0','--orb-glow':'rgba(255,246,180,.55)'},
 n:{'--f-b':1.10,'--f-s':1.10,'--f-c':1.03,'--f-sepia':0,'--f-hue':0}},
sunset:{c:{'--bg':'#f7e8cf','--paper':'#fdf3df','--cream':'#f9ead2','--card':'#fffaf0','--ink':'#33291c','--muted':'#6d5b43',
 '--line':'#e8d3ac','--header':'#fdf3df','--nav-bg':'#fdf3df','--eyebrow':'#8a5a10','--ray':'rgba(255,170,80,.55)',
 '--glow':'rgba(255,140,60,.28)','--phase-tint':'rgba(255,150,60,.3)','--phase-deep':'rgba(120,50,20,.18)',
 '--heading':'#3a2a14','--link':'#8a5a10','--nav-ink':'#3a2a14','--brand-ink':'#3a2a14','--tagline':'#8a5a10','--toggle-ink':'#8a5a10',
 '--shadow-c':'rgba(150,90,30,.2)','--scrim-a':'rgba(43,22,4,.66)','--scrim-b':'rgba(43,22,4,.38)','--scrim-c':'rgba(43,22,4,.04)','--scrim-d':'rgba(30,14,2,.75)',
 '--wash-a':'rgba(255,165,75,.3)','--wash-b':'rgba(110,45,12,.2)','--orb-1':'#fff1cf','--orb-2':'#ffb35c','--orb-glow':'rgba(255,150,70,.45)',
 '--leaf-a':'#e6c85a','--leaf-b':'#b8860b'},
 n:{'--night-o':.55,'--lamp-o':.35,'--photo-lamp-o':.45,'--f-b':1,'--f-s':1.15,'--f-c':1.04,'--f-sepia':.18,'--f-hue':-8}},
night:{c:{'--bg':'#06180f','--paper':'#0a2417','--cream':'#0d2b1b','--card':'#102e1e','--ink':'#eef6e6','--muted':'#b9cdb4',
 '--line':'#1f4630','--header':'#06180f','--nav-bg':'#0a2417','--panel':'rgba(4,20,12,.62)','--eyebrow':'#e6c85a',
 '--btn-bg':'#e6c85a','--btn-ink':'#231a00','--btn-hover':'#f2d67c','--footer-bg':'#04120a','--footer-ink':'#cfe3c8',
 '--glow':'rgba(255,190,70,.5)','--ray':'rgba(255,236,160,0)','--phase-tint':'rgba(70,110,200,.26)','--phase-deep':'rgba(4,10,40,.34)',
 '--news-1':'#04120a','--news-2':'#0a2e1a','--news-3':'#123d24','--heading':'#f4ecd2','--link':'#a8dba8','--nav-ink':'#eef6e6',
 '--brand-ink':'#f4ecd2','--tagline':'#9fd3a8','--toggle-ink':'#ffe9a3','--toggle-glow':'rgba(255,190,70,.35)',
 '--gold-glow':'rgba(255,190,70,.45)','--news-glow':'rgba(255,190,70,.16)','--tool-result':'rgba(230,200,90,.13)',
 '--safe':'#9fe3b0','--unsafe':'#ffb3a7','--leaf-a':'#e6c85a','--leaf-b':'#8a6d12','--shadow-c':'rgba(0,0,0,.45)',
 '--scrim-a':'rgba(2,14,24,.78)','--scrim-b':'rgba(2,20,26,.52)','--scrim-c':'rgba(2,14,24,.08)','--scrim-d':'rgba(1,10,16,.85)',
 '--wash-a':'rgba(90,130,230,.22)','--wash-b':'rgba(2,8,36,.3)','--orb-1':'#ffffff','--orb-2':'#dbe7ff','--orb-glow':'rgba(170,195,255,.45)'},
 n:{'--night-o':1,'--lamp-o':.6,'--photo-lamp-o':.62,'--firefly-o':1,'--logo-o':1,'--f-b':.84,'--f-s':.9,'--f-c':1.05,'--f-sepia':0,'--f-hue':8}}
};
function parseCol(s){if(s[0]==='#'){var h=s.slice(1);if(h.length===3)h=h.split('').map(function(x){return x+x;}).join('');
 return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1];}
 var m=s.match(/[\d.]+/g).map(Number);return[m[0],m[1],m[2],m.length>3?m[3]:1];}
function palette(phase){var c={},n={},k;for(k in BASE)c[k]=parseCol(BASE[k]);for(k in NUM)n[k]=NUM[k];
 var p=PAL[phase];for(k in p.c)c[k]=parseCol(p.c[k]);for(k in p.n)n[k]=p.n[k];return{c:c,n:n};}
var cur=null,rafId=null;
/* v17: mobile melt is CSS-only. Per-frame JS interpolation of 54 colour
   variables forced a full-page style recalc + repaint every frame and
   stuttered on phones. On <=900px the browser now does the work itself:
   GPU opacity crossfade for paired photos + one 2s background/color
   transition on large surfaces (see style.css v17). No rAF, no paint(). */
var mobileMelt=window.matchMedia('(max-width:900px)');
function paint(state){
 /* fractional rgb: integer rounding made visible 1-unit steps near the end */
 for(var k in state.c){var v=state.c[k];
  root.style.setProperty(k,'rgba('+v[0].toFixed(2)+','+v[1].toFixed(2)+','+v[2].toFixed(2)+','+v[3].toFixed(4)+')');}
 for(var k2 in state.n)root.style.setProperty(k2,state.n[k2].toFixed(5));
 var s=state.c['--shadow-c'];
 root.style.setProperty('--shadow','0 14px 36px rgba('+s[0].toFixed(2)+','+s[1].toFixed(2)+','+s[2].toFixed(2)+','+s[3].toFixed(4)+')');
}
/* Quintic smootherstep: derivative is zero at BOTH ends and the last 30%
   is extra gradual (only ~16% of the change happens after t=.7, spread
   ever thinner), so the tail melts away instead of landing with a step. */
function ease(t){return t*t*t*(t*(t*6-15)+10);}
/* text swaps fade out/in across the melt midpoint — never a hard swap */
var textJobs=[];
function queueText(el,text){if(el&&text&&el.textContent!==text)textJobs.push({el:el,text:text,done:false});}
function meltTo(phase,instant){
 var target=palette(phase);
 if(mobileMelt.matches){
  /* Drop any inline variables painted by the desktop engine (e.g. after
     a resize/rotation) so stylesheet phase variables drive the colours;
     the CSS transitions then animate computed values over exactly 2s.
     Nothing is cleaned up at the end, so there is no end step. */
  if(rafId){cancelAnimationFrame(rafId);rafId=null;}
  for(var k in BASE)root.style.removeProperty(k);
  for(var k2 in NUM)root.style.removeProperty(k2);
  root.style.removeProperty('--shadow');
  cur=target;
  var jobs=textJobs;textJobs=[];
  if(instant||reducedMotion){jobs.forEach(function(j){j.el.textContent=j.text;j.el.style.opacity='1';});return;}
  jobs.forEach(function(j){
   j.el.style.transition='opacity .9s ease-in-out';j.el.style.opacity='0';
   setTimeout(function(){j.el.textContent=j.text;j.el.style.opacity='1';},950);
  });
  return;
 }
 if(instant||reducedMotion||!cur){cur=target;paint(cur);
  textJobs.forEach(function(j){j.el.textContent=j.text;j.el.style.opacity='1';});textJobs=[];return;}
 var from=JSON.parse(JSON.stringify(cur)),last=null,elapsed=0,DUR=2000;
 /* theme-animating is added once and NEVER removed: removing it at the
    end re-enabled base transitions/will-change changes and repainted —
    that repaint was the end step. It now stays for the page lifetime. */
 root.classList.add('theme-animating');
 if(rafId)cancelAnimationFrame(rafId);
 function frame(ts){
  /* Virtual clock capped at 50ms/frame: a dropped frame near the end
     used to jump t straight to 1 in one visible step. Now jank only
     stretches the melt slightly; progress per frame stays tiny. */
  if(last===null)last=ts;elapsed+=Math.min(ts-last,50);last=ts;
  var t=Math.min(1,elapsed/DUR),e=ease(t),k,i;
  for(k in target.c){cur.c[k]=from.c[k].map(function(v,i){return v+(target.c[k][i]-v)*e;});}
  for(k in target.n){cur.n[k]=from.n[k]+(target.n[k]-from.n[k])*e;}
  paint(cur);
  var fade=1-Math.abs(2*t-1); /* 0 at ends? -> use dip: opacity lowest at midpoint */
  var op=Math.abs(2*t-1);
  textJobs.forEach(function(j){j.el.style.opacity=op.toFixed(3);
   if(t>=.5&&!j.done){j.el.textContent=j.text;j.done=true;}});
  if(t<1){rafId=requestAnimationFrame(frame);}
  else{/* END: absolutely nothing changes after the final paint.
     Inline styles stay forever, layers stay mounted, clones stay,
     class stays, text opacity stays '1'. No cleanup, no toggling. */
   cur=target;paint(cur);rafId=null;
   textJobs.forEach(function(j){j.el.style.opacity='1';});textJobs=[];}
 }
 rafId=requestAnimationFrame(frame);
}
/* Stack a night copy over each paired day photo */
var smallScreen=window.innerWidth<900;
function mobileSrc(u){return smallScreen?u.replace(/(garden-day|garden-night|balcony|balcony-night|indoor-plants|indoor-plants-night)\.webp/,'$1-m.webp'):u;}
document.querySelectorAll('img[data-day][data-night]').forEach(function(img){
  img.setAttribute('src',mobileSrc(img.getAttribute('data-day')));
  var wrap=document.createElement('span');wrap.className='paired-wrap';
  img.parentNode.insertBefore(wrap,img);wrap.appendChild(img);
  var night=document.createElement('img');
  night.className=img.className+' paired-layer';
  night.setAttribute('src',mobileSrc(img.getAttribute('data-night')));
  night.setAttribute('alt','');night.setAttribute('aria-hidden','true');
  night.setAttribute('loading',img.getAttribute('loading')||'lazy');
  night.setAttribute('decoding','async');wrap.appendChild(night);
  if(night.decode){night.decode().catch(function(){});}
});
/* Header logo crossfade clone (light mark fades in over day mark) */
document.querySelectorAll('.site-header .brand img.logo-mark').forEach(function(img){
  var wrap=document.createElement('span');wrap.className='logo-wrap';
  img.parentNode.insertBefore(wrap,img);wrap.appendChild(img);
  var clone=document.createElement('img');
  clone.className='logo-mark logo-clone';clone.alt='';clone.setAttribute('aria-hidden','true');
  clone.src=img.getAttribute('src').replace('logo-mark.png','logo-mark-light.png');
  wrap.appendChild(clone);
});
var lastPhase=null,firstApply=true;
function apply(phase){
  var changed=phase!==lastPhase;lastPhase=phase;
  /* transition rules must be live BEFORE the phase attribute changes */
  if(mobileMelt.matches)root.classList.add('melt-css');
  root.setAttribute('data-phase',phase);
  root.setAttribute('data-theme',phase==='night'?'dark':'light');
  var dark=phase==='night';
  queueText(document.querySelector('#hero-caption'),
    {morning:'Garden Path \u00B7 Morning',afternoon:'Garden Path \u00B7 Afternoon',sunset:'Garden Path \u00B7 Golden Hour',night:'Garden Path \u00B7 Lanterns Lit'}[phase]);
  var dots=document.querySelectorAll('.hero-dots i');var di={morning:0,afternoon:1,sunset:2,night:3}[phase];
  dots.forEach(function(d,i){d.classList.toggle('on',i===di);});
  queueText(document.querySelector('.hero-cinematic h1 em'),
    (phase==='night'||phase==='sunset')?'by lamplight.':'in sunlight.');
  document.querySelectorAll('.theme-toggle').forEach(function(b){
    b.setAttribute('aria-pressed',dark?'true':'false');
    b.setAttribute('aria-label',dark?'Switch to daylight garden':'Switch to night garden');
    queueText(b.querySelector('.tt-icon'),dark?'\uD83C\uDF19':'\u2600\uFE0F');
    queueText(b.querySelector('.tt-label'),dark?'Night garden':'Daylight');
  });
  meltTo(phase,firstApply||!changed);
  firstApply=false;
}
window.__vinearaApplyPhase=apply;
window.__vinearaMelt={palette:palette,ease:ease};
document.querySelectorAll('.theme-toggle').forEach(function(b){
  b.addEventListener('click',function(){
    var night=root.getAttribute('data-phase')==='night';
    try{sessionStorage.setItem('vineara-manual',night?'day':'night');}catch(e){}
    apply(night?dayPhase():'night');
  });
});
apply(root.getAttribute('data-phase')||autoPhase());
setInterval(function(){apply(effective());},60000);
var navBtn=document.querySelector('.nav-toggle');
if(navBtn){
  var closeNav=function(){document.querySelector('.main-nav').classList.remove('open');
    navBtn.setAttribute('aria-expanded','false');navBtn.setAttribute('aria-label','Open menu');};
  navBtn.addEventListener('click',function(){
    var n=document.querySelector('.main-nav');
    var open=n.classList.toggle('open');
    this.setAttribute('aria-expanded',open);
    this.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  document.querySelectorAll('.main-nav a').forEach(function(a){a.addEventListener('click',closeNav);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav();});
}
var form=document.querySelector('#newsletter-form');
if(form)form.addEventListener('submit',function(e){
  e.preventDefault();
  document.querySelector('#newsletter-note').textContent='Thank you for your interest. Our newsletter is launching soon; please follow Vineara on Pinterest in the meantime.';
});
})();

/* Unique garden touches: seasonal greeting, plant of the day,
   gentle falling leaves, optional synthesized garden sounds (off by default). */
(function(){
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var now=new Date(),month=now.getMonth();
var seasons=[
'January in the garden: plan slowly, dream in green, and care for the plants indoors.',
'February in the garden: watch for the first brave shoots and prepare your pots.',
'March in the garden: fresh growth is coming — tidy, sow, and step outside.',
'April in the garden: showers, seedlings, and the joy of new leaves.',
'May in the garden: everything is reaching for the light. Enjoy the green rush.',
'June in the garden: long light, deep watering, and evenings among the leaves.',
'July in the garden: shade, water, and harvest what summer gives you.',
'August in the garden: keep watering, keep picking, keep noticing.',
'September in the garden: golden light and a second chance to sow.',
'October in the garden: plant for spring while the soil still remembers summer.',
'November in the garden: mulch, rest, and bring tender plants in from the cold.',
'December in the garden: quiet beds, evergreen structure, and plans for spring.'];
var greet=document.querySelector('#seasonal-greeting');
if(greet)greet.textContent=seasons[month];

var pod=document.querySelector('#plant-of-day');
if(pod){
  var picks=[
  ['Best Indoor Plants for Beginners','Nine forgiving houseplants that tolerate missed waterings and ordinary home light.','articles/best-indoor-plants-for-beginners/'],
  ['How to Water Houseplants Properly','Soil-moisture checks and drainage habits that prevent root rot and yellow leaves.','articles/how-to-water-houseplants/'],
  ['Balcony Garden Ideas for Small Spaces','Containers, vertical growing, herbs and flowers for a small green retreat.','articles/balcony-garden-ideas-small-spaces/'],
  ['Grow Vegetables in Raised Beds','Soil, spacing, watering and easy first crops for new vegetable growers.','articles/grow-vegetables-in-raised-beds/'],
  ['Garden Design Basics','Focal points, paths, layered borders and colour for a calm, intentional garden.','articles/garden-design-basics-layout/'],
  ['Beginner Gardening: First Steps','Observe your space, choose easy plants, and build simple weekly habits.','articles/beginner-gardening-first-steps/'],
  ['Seasonal Gardening Tips & Pruning','Gentle seasonal care and pruning confidence, one small job at a time.','articles/seasonal-gardening-tips-pruning/']];
  var dayIndex=Math.floor(Date.UTC(now.getFullYear(),month,now.getDate())/86400000);
  var pick=picks[dayIndex%picks.length];
  pod.innerHTML='<span class="eyebrow">Plant of the day</span><h2>'+pick[0]+'</h2><p>'+pick[1]+'</p><p><a class="btn" href="'+pick[2]+'">Read today\u2019s guide</a></p>';
}

if(!reduced&&window.innerWidth>=900){
  var layer=document.createElement('div');
  layer.className='leaf-fall';layer.setAttribute('aria-hidden','true');
  var tones=[['#7fbf5a','#3e7d2e'],['#a8c256','#5d8a2a'],['#d9a441','#9a6a1d'],['#5da85f','#2e6b34'],['#c97b3d','#8a4d1f']];
  for(var i=0;i<8;i++){
    var leaf=document.createElement('i');
    var t=tones[i%tones.length];
    leaf.innerHTML='<svg viewBox="0 0 40 56" aria-hidden="true"><defs><linearGradient id="lg'+i+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+t[0]+'"/><stop offset="1" stop-color="'+t[1]+'"/></linearGradient></defs>'
      +'<path d="M20 2 C34 12 38 28 30 42 C25 50 20 54 20 54 C20 54 15 50 10 42 C2 28 6 12 20 2Z" fill="url(#lg'+i+')"/>'
      +'<path d="M20 6 L20 52" stroke="rgba(40,70,25,.55)" stroke-width="1.6" fill="none"/>'
      +'<path d="M20 16 L30 11 M20 26 L32 20 M20 36 L30 31 M20 16 L10 11 M20 26 L8 20 M20 36 L10 31" stroke="rgba(40,70,25,.4)" stroke-width="1.1" fill="none"/></svg>';
    leaf.style.left=(3+Math.random()*94)+'vw';
    leaf.style.animationDuration=(15+Math.random()*16)+'s';
    leaf.style.animationDelay=(-Math.random()*22)+'s';
    var size=16+Math.random()*22;
    leaf.style.width=size+'px';leaf.style.height=(size*1.4)+'px';
    leaf.style.setProperty('--sway',(3+Math.random()*5)+'vw');
    leaf.style.setProperty('--spin',(240+Math.random()*300)+'deg');
    if(i%4===0)leaf.style.filter='blur(1.2px)';
    leaf.style.opacity=(.55+Math.random()*.4).toFixed(2);
    layer.appendChild(leaf);
  }
  document.body.appendChild(layer);
}

/* Garden sounds v22: clear speaker button + synthesized garden ambience.
   Day: soft birdsong phrases. Night: gentle crickets. Always: quiet
   wind through leaves + distant water. No audio files, OFF by default. */
var actions=document.querySelector('.header-actions');
var AC=window.AudioContext||window.webkitAudioContext;
if(actions&&AC){
  var btn=document.createElement('button');
  btn.className='sound-toggle';btn.type='button';
  btn.setAttribute('aria-pressed','false');
  btn.setAttribute('aria-label','Turn garden sounds on');
  btn.title='Garden sounds: birds by day, crickets by night';
  btn.innerHTML='<svg class="st-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">'
    +'<path d="M4 9.5v5h3.2L12 18.6V5.4L7.2 9.5H4z" fill="currentColor"/>'
    +'<path class="st-wave" d="M15 9.2a4 4 0 0 1 0 5.6M17.4 6.8a7.4 7.4 0 0 1 0 10.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    +'<path class="st-slash" d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    +'</svg><span class="st-label st-full">Garden sounds</span><span class="st-label st-short">Sounds</span><span class="st-dot" aria-hidden="true"></span>';
  actions.insertBefore(btn,actions.firstChild);
  var ctx=null,master=null,birdBus=null,cricketBus=null,windBus=null,timers=[],nodes=[],playing=false,modeObserver=null;
  function isNight(){
    var el=document.documentElement;
    return el.getAttribute('data-theme')==='dark'||el.getAttribute('data-phase')==='night';
  }
  /* Sound follows the garden phase, crossfading over the same 2s as
     the visual melt: morning/afternoon birds, sunset blend, night
     crickets with softer wind. Manual Day/Night toggle included,
     because it changes data-phase. */
  function modeWeights(){
    var phase=document.documentElement.getAttribute('data-phase');
    if(phase==='night')return{bird:0,cricket:1,wind:0.55};
    if(phase==='sunset')return{bird:0.4,cricket:0.65,wind:0.8};
    return{bird:1,cricket:0,wind:1};
  }
  function applyMode(instant){
    if(!ctx||!birdBus)return;
    var w=modeWeights(),t=ctx.currentTime,dur=instant?0.05:2;
    [[birdBus,w.bird],[cricketBus,w.cricket],[windBus,w.wind]].forEach(function(pair){
      pair[0].gain.cancelScheduledValues(t);
      pair[0].gain.setValueAtTime(pair[0].gain.value,t);
      pair[0].gain.linearRampToValueAtTime(pair[1],t+dur);
    });
  }
  function noiseBuffer(){
    var len=ctx.sampleRate*4,buffer=ctx.createBuffer(1,len,ctx.sampleRate),d=buffer.getChannelData(0),last=0;
    for(var i=0;i<len;i++){var w=Math.random()*2-1;last=(last+0.03*w)/1.03;d[i]=last*2.6;}
    return buffer;
  }
  function noiseLayer(buffer,rate,type,freq,q,gain,lfoHz,lfoDepth){
    var src=ctx.createBufferSource();src.buffer=buffer;src.loop=true;src.playbackRate.value=rate;
    var f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;
    var g=ctx.createGain();g.gain.value=gain;
    var lfo=ctx.createOscillator(),lg=ctx.createGain();
    lfo.frequency.value=lfoHz;lg.gain.value=lfoDepth;
    lfo.connect(lg);lg.connect(g.gain);
    src.connect(f);f.connect(g);g.connect(windBus);
    src.start();lfo.start();nodes.push(src,lfo);
  }
  function panNode(dest){
    if(ctx.createStereoPanner){var p=ctx.createStereoPanner();p.pan.value=Math.random()*1.4-0.7;p.connect(dest);return p;}
    return dest;
  }
  function birdPhrase(){
    if(!playing)return;
    if(modeWeights().bird>0.02){
      var out=panNode(birdBus),notes=2+Math.floor(Math.random()*3),t=ctx.currentTime+0.05;
      var base=2700+Math.random()*1100;
      for(var n=0;n<notes;n++){
        var dur=0.11+Math.random()*0.09,f0=base*(0.92+Math.random()*0.25);
        var osc=ctx.createOscillator(),g=ctx.createGain();
        osc.type='sine';
        osc.frequency.setValueAtTime(f0,t);
        osc.frequency.exponentialRampToValueAtTime(f0*1.28,t+dur*0.45);
        osc.frequency.exponentialRampToValueAtTime(f0*0.94,t+dur);
        g.gain.setValueAtTime(0,t);
        g.gain.linearRampToValueAtTime(0.014,t+dur*0.3);
        g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
        osc.connect(g);g.connect(out);osc.start(t);osc.stop(t+dur+0.03);
        t+=dur+0.07+Math.random()*0.1;
      }
    }
    timers.push(setTimeout(birdPhrase,4200+Math.random()*6500));
  }
  function crickets(){
    if(!playing)return;
    if(modeWeights().cricket>0.02){
      var out=panNode(cricketBus),t=ctx.currentTime+0.05,pulses=7+Math.floor(Math.random()*6);
      var freq=4100+Math.random()*500;
      for(var i=0;i<pulses;i++){
        var osc=ctx.createOscillator(),g=ctx.createGain(),pt=t+i*0.075;
        osc.type='sine';osc.frequency.value=freq;
        g.gain.setValueAtTime(0,pt);
        g.gain.linearRampToValueAtTime(0.005,pt+0.015);
        g.gain.exponentialRampToValueAtTime(0.0001,pt+0.055);
        osc.connect(g);g.connect(out);osc.start(pt);osc.stop(pt+0.07);
      }
    }
    timers.push(setTimeout(crickets,2600+Math.random()*3800));
  }
  function start(){
    ctx=new AC();
    if(ctx.state==='suspended')ctx.resume();
    master=ctx.createGain();master.gain.value=0;
    var comp=ctx.createDynamicsCompressor();
    comp.threshold.value=-28;comp.ratio.value=4;
    master.connect(comp);comp.connect(ctx.destination);
    birdBus=ctx.createGain();cricketBus=ctx.createGain();windBus=ctx.createGain();
    birdBus.connect(master);cricketBus.connect(master);windBus.connect(master);
    applyMode(true);
    master.gain.linearRampToValueAtTime(0.55,ctx.currentTime+1.6);
    var buffer=noiseBuffer();
    noiseLayer(buffer,1,'bandpass',520,0.45,0.030,0.05,0.013);   /* breeze */
    noiseLayer(buffer,1.7,'bandpass',3100,0.7,0.0045,0.11,0.0028); /* leaves rustle */
    noiseLayer(buffer,0.63,'bandpass',950,0.8,0.0075,0.07,0.0025); /* distant water */
    playing=true;
    if(window.MutationObserver){
      modeObserver=new MutationObserver(function(){applyMode(false);});
      modeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-phase']});
    }
    timers.push(setTimeout(birdPhrase,700));
    timers.push(setTimeout(crickets,1200));
  }
  function stop(){
    playing=false;
    if(modeObserver){modeObserver.disconnect();modeObserver=null;}
    timers.forEach(clearTimeout);timers=[];
    if(ctx){
      var c=ctx,m=master;ctx=null;master=null;birdBus=cricketBus=windBus=null;nodes=[];
      m.gain.cancelScheduledValues(c.currentTime);
      m.gain.setValueAtTime(m.gain.value,c.currentTime);
      m.gain.linearRampToValueAtTime(0,c.currentTime+0.55);
      setTimeout(function(){c.close();},650);
    }
  }
  document.addEventListener('visibilitychange',function(){
    if(!ctx)return;
    if(document.hidden)ctx.suspend();
    else if(playing)ctx.resume();
  });
  btn.addEventListener('click',function(){
    var on=btn.getAttribute('aria-pressed')==='true';
    if(on){stop();btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Turn garden sounds on');btn.title='Garden sounds: birds by day, crickets by night';}
    else{start();btn.setAttribute('aria-pressed','true');btn.setAttribute('aria-label','Turn garden sounds off');btn.title='Garden sounds on — tap to stop';}
  });
}
})();

/* Living Garden v2: sky orb, growing sprout, scroll reveal, reading progress */
(function(){
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hero=document.querySelector('.hero');
if(hero){
  var sky=document.createElement('div');
  sky.className='sky';sky.setAttribute('aria-hidden','true');
  sky.innerHTML='<span class="sun"></span><span class="moon"></span>';
  hero.appendChild(sky);
  var copy=hero.querySelector('.hero-copy');
  if(copy){
    var sprout=document.createElement('div');
    sprout.setAttribute('aria-hidden','true');
    sprout.innerHTML='<svg class="sprout" viewBox="0 0 74 86" fill="none">'
      +'<path class="stem" d="M37 84 C37 62 37 46 37 30" stroke="#7bc47f" stroke-width="4" stroke-linecap="round"/>'
      +'<path class="leaf l" d="M37 40 C22 40 12 30 10 16 C24 17 34 26 37 40Z" fill="#43a047"/>'
      +'<path class="leaf r" d="M37 30 C37 16 46 7 60 5 C59 19 50 28 37 30Z" fill="#66bb6a"/>'
      +'<ellipse cx="37" cy="84" rx="20" ry="3" fill="rgba(230,200,90,.55)"/></svg>';
    copy.appendChild(sprout);
  }
}
/* scroll reveal */
var targets=document.querySelectorAll('.section,.card,.cat-card,.plant-of-day,.newsletter,.inspire,.page-hero');
if(!reduced&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
    });
  },{threshold:.12});
  targets.forEach(function(t){t.classList.add('reveal');io.observe(t);});
}
/* reading progress on article pages */
if(document.querySelector('.article-hero')){
  var bar=document.createElement('div');
  bar.className='reading-progress';bar.setAttribute('aria-hidden','true');
  document.body.appendChild(bar);
  var ticking=false;
  function update(){
    var doc=document.documentElement;
    var max=doc.scrollHeight-window.innerHeight;
    bar.style.width=(max>0?Math.min(100,(window.scrollY/max)*100):0)+'%';
    ticking=false;
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ticking=true;requestAnimationFrame(update);}
  },{passive:true});
  update();
}
})();

/* Lamp glow spots over the lanterns in the night garden hero photo */
(function(){
var hero=document.querySelector('.hero');
if(!hero)return;
var layer=document.createElement('div');
layer.className='lamp-glow';layer.setAttribute('aria-hidden','true');
/* positions matched to lanterns in garden-night.jpg: left path, right path,
   centre-left, centre-right, gazebo */
[[81,20],[69,53],[35,56],[60,61]].forEach(function(pos){
  var s=document.createElement('i');
  s.style.left=pos[0]+'%';s.style.top=pos[1]+'%';
  layer.appendChild(s);
});
hero.appendChild(layer);
})();


/* Per-photo lamp glow: lamps in photos light up at sunset/night.
   Positions mapped to lamp locations in each photo (percent of frame). */
(function(){
var lamps={
 'hero.jpg':[[43,42,190]]
};
document.querySelectorAll('img').forEach(function(img){
  var name=(img.getAttribute('src')||'').split('/').pop();
  var spots=lamps[name]; if(!spots)return;
  var host=img.parentElement; if(!host)return;
  host.classList.add('lamp-host');
  var layer=document.createElement('span');
  layer.className='photo-lamp-glow';layer.setAttribute('aria-hidden','true');
  spots.forEach(function(sp){
    var g=document.createElement('i');
    g.style.left=sp[0]+'%';g.style.top=sp[1]+'%';
    g.style.width=sp[2]+'px';g.style.height=sp[2]+'px';
    g.style.margin=(-sp[2]/2)+'px 0 0 '+(-sp[2]/2)+'px';
    layer.appendChild(g);
  });
  host.appendChild(layer);
});
})();

/* Garden Tools: free client-side helpers (estimates / general guidance) */
(function(){
function show(id,html){var el=document.querySelector(id);if(el){el.innerHTML=html;el.classList.add('show');}}
/* Water Reminder */
var wf=document.querySelector('#water-form');
if(wf){
  try{var saved=JSON.parse(localStorage.getItem('vineara-water')||'null');
    if(saved&&saved.next)show('#water-result','Saved reminder: water your <strong>'+saved.plant+'</strong> around <strong>'+saved.next+'</strong>. Check the soil first — if still moist, wait a day or two.');
  }catch(e){}
  wf.addEventListener('submit',function(e){e.preventDefault();
    var sel=document.querySelector('#w-plant');
    var days=Math.max(1,Math.round(parseFloat(sel.value)*parseFloat(document.querySelector('#w-pot').value)*parseFloat(document.querySelector('#w-season').value)));
    var next=new Date();next.setDate(next.getDate()+days);
    var label=next.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'});
    var plant=sel.options[sel.selectedIndex].text;
    try{localStorage.setItem('vineara-water',JSON.stringify({plant:plant,next:label}));}catch(err){}
    show('#water-result','Water about every <strong>'+days+' day'+(days===1?'':'s')+'</strong>. Next watering: <strong>'+label+'</strong> (saved on this device). Always check soil moisture first.');
  });
}
/* Season Calendar */
var sf=document.querySelector('#season-form');
if(sf){
  var months=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var guide=[
   'Plan beds and order seeds. Sow chillies and aubergines indoors with warmth and light.',
   'Sow tomatoes and peppers indoors. Chit seed potatoes; prune dormant fruit trees.',
   'Sow peas, broad beans and spinach outdoors in mild areas; start tomatoes indoors.',
   'Sow carrots, beetroot, lettuce and herbs. Plant potatoes; harden off seedlings.',
   'Plant out tender crops after last frost. Sow beans, courgettes and sweetcorn.',
   'Sow salad leaves and herbs in succession. Plant out brassicas; water deeply.',
   'Sow autumn carrots and spring cabbage. Harvest regularly to keep crops coming.',
   'Sow spinach and winter lettuce. Take cuttings; collect seeds from favourites.',
   'Sow overwintering onions and broad beans. Plant spring bulbs.',
   'Plant garlic and spring bulbs. Mulch beds and sow green manures.',
   'Plant bare-root trees and shrubs. Protect tender plants from frost.',
   'Rest, mulch and plan. Sow microgreens indoors for fresh winter leaves.'];
  var msel=document.querySelector('#s-month');
  months.forEach(function(m,i){var o=document.createElement('option');o.value=i;o.textContent=m;msel.appendChild(o);});
  msel.value=new Date().getMonth();
  sf.addEventListener('submit',function(e){e.preventDefault();
    var idx=(parseInt(msel.value,10)+parseInt(document.querySelector('#s-hemi').value,10))%12;
    show('#season-result','<strong>'+months[msel.value]+':</strong> '+guide[idx]+' <em>General temperate guidance — check your local frost dates.</em>');
  });
}
/* Budget Calculator */
var bf=document.querySelector('#budget-form');
if(bf)bf.addEventListener('submit',function(e){e.preventDefault();
  var area=Math.max(1,parseFloat(document.querySelector('#b-area').value)||0);
  var range=document.querySelector('#b-style').value.split(',').map(Number);
  var lo=Math.round(area*range[0]/10)*10,hi=Math.round(area*range[1]/10)*10;
  show('#budget-result','Rough materials estimate: <strong>$'+lo.toLocaleString()+' – $'+hi.toLocaleString()+'</strong> for '+area+' sq ft. Labour, tools and local prices are extra — treat this as a planning range, not a quote.');
});
/* Pet-Safe Finder */
var petList=document.querySelector('#pet-list');
if(petList){
  var plants=[
   ['Spider plant',1],['Boston fern',1],['Calathea',1],['Parlor palm',1],['African violet',1],['Haworthia',1],['Areca palm',1],['Bird\u2019s nest fern',1],
   ['Pothos',0],['Monstera',0],['Snake plant',0],['Philodendron',0],['Aloe vera',0],['Peace lily',0],['True lilies (Lilium) — especially dangerous for cats',0],['Dieffenbachia',0]];
  function render(){
    var f=document.querySelector('#p-filter').value;
    var q=(document.querySelector('#p-search').value||'').toLowerCase();
    petList.innerHTML=plants.filter(function(pl){
      return (f==='all'||(f==='safe')===(pl[1]===1))&&pl[0].toLowerCase().indexOf(q)>-1;
    }).map(function(pl){
      return '<li><strong>'+pl[0]+'</strong><br><span class="tag '+(pl[1]?'safe">Safer for pets':'unsafe">Keep away from pets')+'</span></li>';
    }).join('')||'<li>No match — try another name, and verify with the ASPCA database.</li>';
  }
  document.querySelector('#pet-form').addEventListener('submit',function(e){e.preventDefault();render();});
  document.querySelector('#p-filter').addEventListener('change',render);
  document.querySelector('#p-search').addEventListener('input',render);
  render();
}
/* Sun Tracker */
var sunForm=document.querySelector('#sun-form');
if(sunForm){
  var hours=document.querySelector('#sun-hours'),out=document.querySelector('#sun-out');
  hours.addEventListener('input',function(){out.textContent=hours.value;});
  sunForm.addEventListener('submit',function(e){e.preventDefault();
    var h=parseInt(hours.value,10),dir=document.querySelector('#sun-dir').value,msg;
    if(h<3)msg='Low light: ferns, hostas, calathea, spider plant and leafy herbs like mint.';
    else if(h<=6)msg='Medium light: pothos, monstera, peace lily, parsley, lettuce and most houseplants.';
    else msg='Full sun: tomatoes, peppers, rosemary, lavender, succulents and flowering annuals.';
    show('#sun-result','<strong>'+dir+'-facing, '+h+'h direct sun.</strong> '+msg+' Watch summer midday heat on west-facing glass.');
  });
}
/* Before/After day-night slider */
var ba=document.querySelector('#ba-range');
if(ba){
  var slider=document.querySelector('#ba-slider'),night=slider.querySelector('.ba-night');
  function setBA(){night.style.clipPath='inset(0 0 0 '+ba.value+'%)';slider.style.setProperty('--ba',ba.value+'%');}
  ba.addEventListener('input',setBA);setBA();
}
})();
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/vineara/sw.js',{scope:'/vineara/'}).catch(()=>{})});}
