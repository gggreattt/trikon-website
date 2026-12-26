(()=>{
const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
const link=(text,url,parent,cls)=>{const a=el('a',text,parent);a.href=url;if(cls)a.className=cls;a.style.margin='6px';if(!url.startsWith('mailto:')){a.target='_blank';a.rel='noopener'}return a};
function cards(id,list,fill){const s=document.getElementById(id);if(!s||!list.length)return;s.hidden=false;const box=s.querySelector('.cards');box.textContent='';list.slice(0,box.dataset.max||list.length).forEach(x=>fill(x,el('article','',s.querySelector('.cards'))))}
cards('events',SITE.events,(x,a)=>{el('h3',x.title,a);el('p',x.date,a);el('p',x.text,a);if(x.items){if(a.parentNode.dataset.max)el('p','Quiz, modelling, treasure hunt and Concept Chronicles.',a);else x.items.forEach(t=>el('p',t,a))}if(x.link)link('Event details',x.link,a)});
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
if(!document.getElementById('join'))[...'πΣ∫∞φθ√Δλ∂∇≈'].forEach((c,i)=>{const e=el('i',c,document.getElementById('sym'));e.style.left=(i*41%96+1)+'%';e.style.top=(i*8+4)+'%'});
})();

// Intro, glow, active link and reveals
(()=>{
const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav.top div a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
let seen=false;try{seen=sessionStorage.getItem('intro');sessionStorage.setItem('intro','1')}catch(e){}
if(!seen&&!calm&&here==='index.html'){
 const d=document.createElement('div');d.id='intro';d.innerHTML='<canvas></canvas>';document.body.append(d);
 const cv=d.firstChild,x=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,u=Math.min(W*.86/32,18),cx=W/2,cy=H/2;
 const L=[['0,0 4,0','2,0 2,6'],['0,6 0,0 3,0 4,1 4,2 3,3 0,3','2,3 4,6'],['2,0 2,6'],['0,0 0,6','4,0 0,3 4,6'],['1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 1,0'],['0,6 0,0 4,6 4,0']];
 const S=[];L.forEach((g,n)=>g.forEach(s=>{const p=s.split(' ').map(q=>q.split(',').map(Number)).map(([i,j])=>[cx+(i+n*5.6-16)*u,cy+(j-3)*u]);for(let i=1;i<p.length;i++)S.push([p[i-1],p[i],n*.16+i*.09])}));
 const R=Math.min(W*.48,H*.4),T=[[cx,cy-R],[cx+R*.866,cy+R/2],[cx-R*.866,cy+R/2]];T.forEach((p,i)=>S.push([p,T[(i+1)%3],.2+i*.35,1]));
 // golden dust, born on the lines, released at the end
 const P=S.flatMap(([a,b])=>Array.from({length:24},()=>{const k=Math.random();return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,Math.random()-.5,Math.random(),Math.random()*.35]}));
 let start,done=false;const end=()=>{if(done)return;done=true;d.classList.add('out');setTimeout(()=>d.remove(),700)};
 x.fillStyle='#0d0c0a';x.fillRect(0,0,W,H);document.documentElement.classList.remove('pre');
 requestAnimationFrame(function f(now){start=start||now;const s=(now-start)/1000,o=Math.min(1,Math.max(0,(s-2.6)/1.8));
  x.clearRect(0,0,W,H);x.globalAlpha=1-o*o*(3-2*o);x.fillStyle='#0d0c0a';x.fillRect(0,0,W,H);
  x.globalAlpha=Math.max(0,1-o*3);x.lineCap='round';x.shadowColor='#f3d27a';x.shadowBlur=14;
  S.forEach(([a,b,t,thin])=>{const k=Math.min(1,Math.max(0,(s-t)/.6));if(!k)return;const q=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];x.strokeStyle=thin?'#b8904299':'#e8c573';x.lineWidth=thin?1.5:Math.max(2,u*.35);x.beginPath();x.moveTo(...a);x.lineTo(...q);x.stroke();if(k<1){x.fillStyle='#fff6d8';x.beginPath();x.arc(q[0],q[1],3.5,0,7);x.fill()}});
  x.shadowBlur=0;
  if(o){x.fillStyle='#d9b362';P.forEach(([px,py,vx,vy,w])=>{const k=Math.max(0,(o-w*.5)/(1-w*.5));x.globalAlpha=Math.min(1,o*4)*(1-k);x.fillRect(px+vx*k*220+Math.sin(k*5+w*20)*18,py-k*k*(80+vy*260),2,2)})}
  x.globalAlpha=1;if(o>=1)end();if(!done)requestAnimationFrame(f)});
 d.onclick=end;setTimeout(end,5200);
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
