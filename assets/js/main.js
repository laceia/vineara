
document.querySelector('.nav-toggle')?.addEventListener('click',function(){var n=document.querySelector('.main-nav');var open=n.classList.toggle('open');this.setAttribute('aria-expanded',open);});
document.querySelector('#newsletter-form')?.addEventListener('submit',function(e){e.preventDefault();document.querySelector('#newsletter-note').textContent='Thank you for your interest. Our newsletter is launching soon; please follow Vineara on Pinterest in the meantime.';});
