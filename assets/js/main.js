(function(){
var root=document.documentElement;
function label(){
  var dark=root.getAttribute('data-theme')==='dark';
  document.querySelectorAll('.theme-toggle').forEach(function(b){
    b.setAttribute('aria-pressed',dark?'true':'false');
    b.setAttribute('aria-label',dark?'Switch to daylight garden':'Switch to night garden');
    var icon=b.querySelector('.tt-icon'),text=b.querySelector('.tt-label');
    if(icon)icon.textContent=dark?'\u2600\uFE0F':'\uD83C\uDF19';
    if(text)text.textContent=dark?'Daylight':'Night garden';
  });
}
document.querySelectorAll('.theme-toggle').forEach(function(b){
  b.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('vineara-theme',next);}catch(e){}
    label();
  });
});
label();
var navBtn=document.querySelector('.nav-toggle');
if(navBtn)navBtn.addEventListener('click',function(){
  var n=document.querySelector('.main-nav');
  var open=n.classList.toggle('open');
  this.setAttribute('aria-expanded',open);
});
var form=document.querySelector('#newsletter-form');
if(form)form.addEventListener('submit',function(e){
  e.preventDefault();
  document.querySelector('#newsletter-note').textContent='Thank you for your interest. Our newsletter is launching soon; please follow Vineara on Pinterest in the meantime.';
});
})();
