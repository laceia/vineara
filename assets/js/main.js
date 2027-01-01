(function(){
var root=document.documentElement;
function autoPhase(){var h=new Date().getHours();return h>=5&&h<11?'morning':h>=11&&h<17?'afternoon':h>=17&&h<20?'sunset':'night';}
function dayPhase(){var p=autoPhase();return (p==='night'||p==='sunset')?'afternoon':p;}
function effective(){var m=null;try{m=sessionStorage.getItem('vineara-manual');}catch(e){}
  if(m==='night')return 'night';if(m==='day')return dayPhase();return autoPhase();}
var reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var firstApply=true;
function fadeText(el,text){
  if(!el||!text||el.textContent===text)return;
  if(firstApply||reducedMotion){el.textContent=text;return;}
  el.classList.add('text-fading');
  setTimeout(function(){el.textContent=text;el.classList.remove('text-fading');},650);
}
/* Stack a night copy over each paired day photo for a slow crossfade */
var smallScreen=window.innerWidth<900;
function mobileSrc(u){return smallScreen?u.replace(/(garden-day|garden-night|balcony|balcony-night|indoor-plants|indoor-plants-night)\.webp/,'$1-m.webp'):u;}
document.querySelectorAll('img[data-day][data-night]').forEach(function(img){
  img.setAttribute('src',mobileSrc(img.getAttribute('data-day')));
  var wrap=document.createElement('span');
  wrap.className='paired-wrap';
  img.parentNode.insertBefore(wrap,img);
  wrap.appendChild(img);
  var night=document.createElement('img');
  night.className=img.className+' paired-layer';
  night.setAttribute('src',mobileSrc(img.getAttribute('data-night')));
  night.setAttribute('alt','');night.setAttribute('aria-hidden','true');
  night.setAttribute('loading',img.getAttribute('loading')||'lazy');
  night.setAttribute('decoding','async');
  wrap.appendChild(night);
  if(night.decode){night.decode().catch(function(){});}
});
var lastPhase=null;
function apply(phase){
  var changed=phase!==lastPhase;lastPhase=phase;
  root.setAttribute('data-phase',phase);
  root.setAttribute('data-theme',phase==='night'?'dark':'light');
  var dark=phase==='night';
  /* Paired day/night photos: day = sunlight, lamp OFF; night = dark, lamp ON.
     Sunset uses the night (lamp-on) version, like lamps coming on at dusk. */
  /* Crossfade handled in CSS: night layer opacity follows data-phase.
     Base img always shows the day photo underneath. */
  var cap=document.querySelector('#hero-caption');
  fadeText(cap,{morning:'The Garden Arch \u00B7 Morning Light',afternoon:'The Garden Arch \u00B7 Afternoon Sun',sunset:'The Garden Arch \u00B7 Golden Hour',night:'The Garden Arch \u00B7 Lanterns Lit'}[phase]);
  var dots=document.querySelectorAll('.hero-dots i');var di={morning:0,afternoon:1,sunset:2,night:3}[phase];dots.forEach(function(d,i){d.classList.toggle('on',i===di);});
  var em=document.querySelector('.hero-cinematic h1 em');
  fadeText(em,(phase==='night'||phase==='sunset')?'by lamplight.':'in sunlight.');
  document.querySelectorAll('.theme-toggle').forEach(function(b){
    b.setAttribute('aria-pressed',dark?'true':'false');
    b.setAttribute('aria-label',dark?'Switch to daylight garden':'Switch to night garden');
    var icon=b.querySelector('.tt-icon'),text=b.querySelector('.tt-label');
    if(icon)icon.textContent=dark?'\u2600\uFE0F':'\uD83C\uDF19';
    if(text)text.textContent=dark?'Daylight':'Night garden';
  });
  if(changed&&!firstApply&&!reducedMotion){
    root.classList.add('theme-animating');
    clearTimeout(window.__vinearaThemeTimer);
    window.__vinearaThemeTimer=setTimeout(function(){root.classList.remove('theme-animating');},5200);
  }
  firstApply=false;
}
window.__vinearaApplyPhase=apply;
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

/* Garden sounds: synthesized breeze + soft birdsong, OFF until tapped. */
var actions=document.querySelector('.header-actions');
if(actions&&window.AudioContext){
  var btn=document.createElement('button');
  btn.className='sound-toggle';btn.type='button';
  btn.setAttribute('aria-pressed','false');
  btn.setAttribute('aria-label','Turn garden sounds on');
  btn.innerHTML='<span aria-hidden="true">\uD83C\uDF3F</span><span class="st-label">Garden sounds</span>';
  actions.insertBefore(btn,actions.firstChild);
  var ctx=null,master=null,chirpTimer=null;
  function chirp(){
    if(!ctx)return;
    var t=ctx.currentTime+0.05;
    var osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type='sine';
    var base=2400+Math.random()*900;
    osc.frequency.setValueAtTime(base,t);
    osc.frequency.exponentialRampToValueAtTime(base*1.35,t+0.09);
    osc.frequency.exponentialRampToValueAtTime(base*0.92,t+0.2);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(0.035,t+0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+0.28);
    osc.connect(gain);gain.connect(master);
    osc.start(t);osc.stop(t+0.32);
    chirpTimer=setTimeout(chirp,2600+Math.random()*5200);
  }
  function start(){
    ctx=new AudioContext();
    master=ctx.createGain();master.gain.value=0.9;master.connect(ctx.destination);
    var len=ctx.sampleRate*3,buffer=ctx.createBuffer(1,len,ctx.sampleRate),data=buffer.getChannelData(0),last=0;
    for(var i=0;i<len;i++){var white=Math.random()*2-1;last=(last+0.02*white)/1.02;data[i]=last*3.2;}
    var breeze=ctx.createBufferSource();breeze.buffer=buffer;breeze.loop=true;
    var filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=420;
    var breezeGain=ctx.createGain();breezeGain.gain.value=0.16;
    var lfo=ctx.createOscillator(),lfoGain=ctx.createGain();
    lfo.frequency.value=0.07;lfoGain.gain.value=0.07;
    lfo.connect(lfoGain);lfoGain.connect(breezeGain.gain);
    breeze.connect(filter);filter.connect(breezeGain);breezeGain.connect(master);
    breeze.start();lfo.start();
    chirp();
  }
  function stop(){
    clearTimeout(chirpTimer);
    if(ctx){ctx.close();ctx=null;master=null;}
  }
  btn.addEventListener('click',function(){
    var on=btn.getAttribute('aria-pressed')==='true';
    if(on){stop();btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Turn garden sounds on');}
    else{start();btn.setAttribute('aria-pressed','true');btn.setAttribute('aria-label','Turn garden sounds off');}
  });
}
})();

/* Living Garden v2: sky orb, growing sprout, scroll reveal, reading progress */
(function(){
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hero=document.querySelector('.hero');
if(hero){
  var orb=document.createElement('div');
  orb.className='sky-orb';orb.setAttribute('aria-hidden','true');
  hero.appendChild(orb);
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
