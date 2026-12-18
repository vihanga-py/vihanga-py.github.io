const $=s=>document.querySelector(s);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const gallery=$('#projects'), dialog=$('dialog'), story=$('#story');
$('#tools').innerHTML=tags(tech);
function poster(p) {return '<div class="poster '+p.art+'">'+cover(p.art)+'</div>'}
gallery.innerHTML=projects.map((p,i)=>`<article class="project reveal">
 ${poster(p)}
 <div><div class="projectmeta"><span>${p.category}</span><b aria-hidden="true">+</b></div>
 <h3><button type="button" data-project="${i}" aria-haspopup="dialog">${p.name}</button></h3>
 <p>${p.description}</p><div class="tags">${tags(p.tools)}</div></div>
</article>`).join('');
gallery.addEventListener('click',e=>{
 const b=e.target.closest('[data-project]');if(!b)return;
 const p=projects[b.dataset.project];
 story.innerHTML=`${poster(p)}<div class="storyText"><div class="micro">// ${p.category}</div>
 <h3 id="project-title">${p.name}</h3><p>${p.detail}</p><p>${p.result}</p>
 <a class="pill" href="${github+p.repo}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#github"/></svg>View repository</a></div>`;
 dialog.showModal();dialog.scrollTop=0;
});
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const menu=$('.menu'), nav=$('nav');
function toggle(open){
 menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');
 nav.classList.toggle('open',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget)&&e.relatedTarget!==menu)toggle(false)});
const navItems=Array.from(nav.querySelectorAll('a')).map(a=>[a,$(a.hash)]);
function track(){
 $('header').classList.toggle('scrolled',scrollY>6);
 const pos=innerHeight*.36;
 const active=navItems.find(([,s])=>{const box=s.getBoundingClientRect();return box.top<=pos&&box.bottom>=pos});
 navItems.forEach(([a])=>a.classList.toggle('active',a===active?.[0]));
}
addEventListener('scroll',track,{passive:true});track();
$('.belt').append($('.belt span').cloneNode(true));
if('IntersectionObserver' in window&&!motion.matches){
 document.documentElement.classList.add('js');
 const observer=new IntersectionObserver(events=>events.forEach(({isIntersecting,target})=>{
  if(isIntersecting){target.classList.remove('wait');observer.unobserve(target)}
 }),{rootMargin:'0px 0px 30px 0px'});
 document.querySelectorAll('.reveal').forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight){el.classList.add('wait');observer.observe(el)}
 });
}
const pointer=$('#pointer');
addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType!=='mouse')return;
 pointer.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
 pointer.classList.toggle('on',!dialog.open);
 pointer.classList.toggle('hot',!!e.target.closest('a,button,summary'));
});
document.documentElement.onmouseleave=()=>pointer.classList.remove('on');
const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function updateTime(){$('#clock').textContent=time.format(new Date())+' IST'}
updateTime();setInterval(updateTime,1000);
