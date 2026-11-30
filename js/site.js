(function(){
var d=document,dr=d.getElementById('drawer'),ov=d.getElementById('overlay'),bg=d.querySelector('.hamburger');
function open_(o){if(!dr)return;dr.classList.toggle('open',o);ov.classList.toggle('open',o);bg.setAttribute('aria-expanded',o?'true':'false');d.documentElement.style.overflow=o?'hidden':''}
if(bg){bg.addEventListener('click',function(){open_(true)});}
if(ov){ov.addEventListener('click',function(){open_(false)});}
var cl=d.querySelector('.mob-close');if(cl){cl.addEventListener('click',function(){open_(false)});}
d.addEventListener('keydown',function(e){if(e.key==='Escape')open_(false)});
var mq=window.matchMedia('(min-width:1061px)');if(mq.addEventListener){mq.addEventListener('change',function(e){if(e.matches)open_(false)});}
d.querySelectorAll('.faq-q').forEach(function(b){b.addEventListener('click',function(){var it=b.closest('.faq-item'),o=!it.classList.contains('open');it.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');var a=it.querySelector('.faq-a');a.style.maxHeight=o?a.scrollHeight+'px':'0'})});
d.querySelectorAll('.nav-links > li > button').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',o?'false':'true')})});
})();
