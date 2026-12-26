(()=>{
const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
const link=(text,url,parent,cls)=>{const a=el('a',text,parent);a.href=url;if(cls)a.className=cls;a.style.margin='6px';if(!url.startsWith('mailto:')){a.target='_blank';a.rel='noopener'}return a};
function cards(id,list,fill){const s=document.getElementById(id);if(!s||!list.length)return;s.hidden=false;s.querySelector('.cards').textContent='';list.forEach(x=>fill(x,el('article','',s.querySelector('.cards'))))}
cards('events',SITE.events,(x,a)=>{el('h3',x.title,a);el('p',x.date,a);el('p',x.text,a);if(x.link)link('Event details',x.link,a)});
cards('team',SITE.team,(x,a)=>{el('h3',x.name,a);el('p',x.role,a);if(x.link)link('Profile',x.link,a)});
if(document.getElementById('founders'))SITE.founders.forEach(x=>{const a=el('article','',document.querySelector('#founders .cards'));el('div',x.name?x.name.split(' ').map(w=>w[0]).slice(0,2).join(''):'?',a).className='face';el('h3',x.name||'Name to be added',a);el('p',x.role,a);if(x.link)link('Profile',x.link,a)});
if(SITE.phone&&document.getElementById('c-email'))document.getElementById('c-phone').textContent=SITE.phone;
if(SITE.facultyAdvisor&&document.getElementById('c-email'))document.getElementById('c-faculty').textContent=SITE.facultyAdvisor;
if(SITE.email&&document.getElementById('c-email')){const e=document.getElementById('c-email');e.textContent='';link(SITE.email,'mailto:'+SITE.email,e)}
const all=Object.entries(SITE.links).filter(x=>x[1]);
if(SITE.joinForm)all.unshift(['Apply to join',SITE.joinForm]);
if(SITE.email&&document.getElementById('c-email'))all.push(['Email us','mailto:'+SITE.email]);
if(all.length&&document.getElementById('links')){const box=document.getElementById('links');box.textContent='';all.forEach(([n,u])=>link(n,u,box,'btn'))}
// floating symbols on the inner pages
if(!document.getElementById('morph'))[...'πΣ∫∞φθ√Δλ∂∇≈'].forEach((c,i)=>{const e=el('i',c,document.getElementById('sym'));e.style.left=(i*41%96+1)+'%';e.style.top=(i*8+4)+'%'});
})();

// Intro, glow, active link and reveals
(()=>{
const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav.top div a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
let seen=false;try{seen=sessionStorage.getItem('intro');sessionStorage.setItem('intro','1')}catch(e){}
if(!seen&&!calm&&here==='index.html'){
 const d=document.createElement('div');d.id='intro';
 d.innerHTML='<video src="assets/intro.mp4" muted autoplay playsinline preload="auto"></video>';
 document.body.append(d);document.documentElement.classList.remove('pre');
 const v=d.firstChild;v.muted=true;
 let done=false;const end=()=>{if(done)return;done=true;d.classList.add('out');setTimeout(()=>d.remove(),900)};
 // finale: the finished logo settles into its place in the menu
 const settle=()=>{const home=document.querySelector('nav.top .home img');if(done||!home||!v.animate)return end();done=true;
  const a=v.getBoundingClientRect(),b=home.getBoundingClientRect(),F=.815;
  const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2),k=b.width/(a.width*F);
  v.style.webkitMaskImage=v.style.maskImage='none';v.style.clipPath='circle(40.9% at 50% 50%)';
  const ring=document.createElement('i');ring.style.width=ring.style.height=a.width*F+'px';d.append(ring);
  home.style.opacity=0;d.classList.add('settle');
  setTimeout(()=>{v.animate([{transform:'none',opacity:1},{opacity:1,offset:.7},{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(360deg)`,opacity:0}],{duration:1100,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});
   home.style.transition='opacity .4s';setTimeout(()=>home.style.opacity=1,800)},350);
  setTimeout(()=>d.remove(),1600)};
 v.onended=settle;v.onerror=end;d.onclick=end;
 const go=v.play&&v.play();if(go&&go.catch)go.catch(end);
 // never trap a visitor on a slow connection
 setTimeout(()=>{if(v.currentTime<.1)end()},3500);setTimeout(end,8000);
}
if(!calm){
 const g=document.createElement('div');g.id='glow';document.body.append(g);
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}});
 if(here!=='index.html'&&window.IntersectionObserver){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
  document.querySelectorAll('main h2,main p,.cards article,details').forEach(e=>{e.classList.add('rv');io.observe(e)});
 }
}
})();

// formulas drifting along a wave, looping without a seam
(()=>{const t=document.getElementById('tp');if(!t||!t.getComputedTextLength||!window.requestAnimationFrame)return;
const unit='e^iπ + 1 = 0        ✦        V − E + F = 2        ✦        φ² = φ + 1        ✦        ';
t.textContent=unit;const len=t.getComputedTextLength();t.textContent=unit.repeat(4);
if(!len||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
(function f(now){t.setAttribute('startOffset',-((now||0)*.022%len));requestAnimationFrame(f)})();})();
