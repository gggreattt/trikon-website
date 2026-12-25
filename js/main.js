const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
const link=(text,url,parent,cls)=>{const a=el('a',text,parent);a.href=url;if(cls)a.className=cls;a.style.margin='6px';if(!url.startsWith('mailto:')){a.target='_blank';a.rel='noopener'}return a};
function cards(id,list,fill){if(!list.length)return;const s=document.getElementById(id);s.hidden=false;document.querySelector('nav a[href="#'+id+'"]').hidden=false;list.forEach(x=>fill(x,el('article','',s.querySelector('.cards'))))}
cards('events',SITE.events,(x,a)=>{el('h3',x.title,a);el('p',x.date,a);el('p',x.text,a);if(x.link)link('Event details',x.link,a)});
cards('team',SITE.team,(x,a)=>{el('h3',x.name,a);el('p',x.role,a);if(x.link)link('Profile',x.link,a)});
SITE.founders.forEach(x=>{const a=el('article','',document.querySelector('#founders .cards'));el('div',x.name?x.name.split(' ').map(w=>w[0]).slice(0,2).join(''):'?',a).className='face';el('h3',x.name||'Name to be added',a);el('p',x.role,a);if(x.link)link('Profile',x.link,a)});
if(SITE.phone)document.getElementById('c-phone').textContent=SITE.phone;
if(SITE.facultyAdvisor)document.getElementById('c-faculty').textContent=SITE.facultyAdvisor;
if(SITE.email){const e=document.getElementById('c-email');e.textContent='';link(SITE.email,'mailto:'+SITE.email,e)}
const all=Object.entries(SITE.links).filter(x=>x[1]);
if(SITE.joinForm)all.unshift(['Apply to join',SITE.joinForm]);
if(SITE.email)all.push(['Email us','mailto:'+SITE.email]);
if(all.length){const box=document.getElementById('links');box.textContent='';all.forEach(([n,u])=>link(n,u,box,'btn'))}
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const s=$('s'),c=s.getContext('2d'),V=[[460,40],[60,780],[860,780]];
let P=[460,400],count=0,drag=-1,seen=true;
function dots(k){c.fillStyle='#d9b362';while(k--&&count<30000){const v=V[Math.random()*3|0];P=[(P[0]+v[0])/2,(P[1]+v[1])/2];c.fillRect(P[0],P[1],2.5,2.5);count++}}
function reset(){c.clearRect(0,0,920,820);count=0;P=[...V[0]];V.forEach(v=>{c.beginPath();c.arc(v[0],v[1],18,0,7);c.fillStyle='#f2e8d0';c.fill()});if(calm)dots(30000)}
const at=e=>{const r=s.getBoundingClientRect();return[(e.clientX-r.left)*920/r.width,(e.clientY-r.top)*820/r.height]};
s.onpointerdown=e=>{const[x,y]=at(e);drag=V.findIndex(v=>Math.hypot(v[0]-x,v[1]-y)<80);if(drag>=0)s.setPointerCapture(e.pointerId)};
s.onpointermove=e=>{if(drag<0)return;V[drag]=at(e).map((n,i)=>Math.max(20,Math.min(n,i?800:900)));reset();dots(5000)};
s.onpointerup=s.onpointercancel=()=>drag=-1;
s.addEventListener('touchstart',e=>{const[x,y]=at(e.touches[0]);if(V.some(v=>Math.hypot(v[0]-x,v[1]-y)<80))e.preventDefault()},{passive:false});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(s);
reset();(function loop(){if(seen)dots(150);requestAnimationFrame(loop)})();
document.querySelectorAll('.pick g').forEach(g=>{g.onclick=()=>{document.querySelectorAll('.pick g').forEach(o=>o.setAttribute('aria-pressed',o===g));$('ft').textContent=g.dataset.t;$('fd').textContent=g.dataset.d};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.onclick()}}});
function wave(){const n=+$('n').value,x=$('f').getContext('2d');$('nv').value=n;x.clearRect(0,0,800,500);x.strokeStyle='#2b2013';x.lineWidth=4;x.beginPath();for(let i=0;i<=800;i++){let y=0;for(let k=0;k<n;k++)y+=Math.sin((2*k+1)*i*Math.PI/200)/(2*k+1);x.lineTo(i,250-y*4/Math.PI*170)}x.stroke()}
function seeds(){const a=+$('a').value,x=$('g').getContext('2d');$('av').value=a.toFixed(1);x.clearRect(0,0,700,700);x.fillStyle='#d9b362';for(let i=1;i<600;i++){const r=13.5*Math.sqrt(i),t=i*a*Math.PI/180;x.beginPath();x.arc(350+r*Math.cos(t),350+r*Math.sin(t),6,0,7);x.fill()}$('am').textContent=Math.abs(a-137.5)<.05?'That is the golden angle, about 137.5°.':'Gaps and spokes. Keep going.'}
$('n').oninput=wave;$('a').oninput=seeds;wave();seeds();
document.querySelectorAll('.tiles button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true'));

// Scroll effects
(()=>{
const jr=document.querySelector('.journey'),sp=document.getElementById('sp'),cap=document.getElementById('cap');
let d='';for(let i=0;i<=600;i++){const t=i/600*8*Math.PI,r=2*Math.exp(t*.182);d+=(i?'L':'M')+(r*Math.cos(t)).toFixed(1)+' '+(r*Math.sin(t)).toFixed(1)}
sp.setAttribute('d',d);
const len=sp.getTotalLength();sp.style.strokeDasharray=len;
const dots=[...Array(34)].map((_,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle'),a=i*2.39996,r=33*Math.sqrt(i);c.setAttribute('cx',r*Math.cos(a));c.setAttribute('cy',r*Math.sin(a));c.setAttribute('r',3+i/12);document.getElementById('dots').append(c);return c});
const sym=[...'πΣ∫∞φθ√Δλ∂∇≈'].map((ch,i)=>{const e=document.createElement('i');e.textContent=ch;e.style.left=(i*41%96+1)+'%';document.getElementById('sym').append(e);return e});
const words=['It starts with a point.','Then a pattern appears.','Patterns connect ideas.','Ideas find direction.'];
function scroll(){
 const y=scrollY,h=innerHeight;
 document.getElementById('bar').style.transform=`scaleX(${y/(document.documentElement.scrollHeight-h)||0})`;
 const b=jr.getBoundingClientRect(),p=calm?1:Math.max(0,Math.min(1,-b.top/(b.height-h)));
 sp.style.strokeDashoffset=len*(1-p);
 document.getElementById('rot').setAttribute('transform',`rotate(${p*180})`);
 dots.forEach((c,i)=>c.style.opacity=i<p*34?.8:0);
 const w=words[Math.min(3,p*4|0)];if(cap.textContent!==w)cap.textContent=w;
 if(!calm)sym.forEach((e,i)=>{e.style.top=((i*137-y*(.15+i%3*.12))%h+h)%h+'px';e.style.transform=`rotate(${y*(i%2?.08:-.08)}deg)`});
 else sym.forEach((e,i)=>e.style.top=(i*8+4)+'%');
}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('main section:not(.journey) h2,main section p,.split canvas,.pick,.tiles button,details,.cards article').forEach(e=>{e.classList.add('rv');io.observe(e)})}
})();

// Particle morph
(()=>{
const s=document.getElementById('morph'),x=s.querySelector('canvas').getContext('2d'),name=s.querySelector('h2'),N=900,T=Math.PI*2;
const tri=[[400,90],[730,660],[70,660]];
const shapes=[
 ['Triangle',i=>{const u=i/N*3,k=u|0,f=u-k,a=tri[k],b=tri[(k+1)%3];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}],
 ['Sunflower',i=>{const r=11.5*Math.sqrt(i),t=i*2.39996;return[400+r*Math.cos(t),400+r*Math.sin(t)]}],
 ['Rose curve',i=>{const t=i/N*T,r=340*Math.cos(4*t);return[400+r*Math.cos(t),400+r*Math.sin(t)]}],
 ['Infinity',i=>{const t=i/N*T,q=1+Math.sin(t)**2;return[400+350*Math.cos(t)/q,400+350*Math.sin(t)*Math.cos(t)/q]}]];
const P=shapes.map(v=>[...Array(N)].map((_,i)=>v[1](i)));
function draw(){
 const b=s.getBoundingClientRect(),p=Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)))*3,k=Math.min(2,p|0);
 let f=Math.max(0,Math.min(1,(p-k-.2)/.6));f=f*f*(3-2*f);
 x.clearRect(0,0,800,800);x.fillStyle='#d9b362';
 for(let i=0;i<N;i++){const a=P[k][i],c=P[k+1][i];x.fillRect(a[0]+(c[0]-a[0])*f-2,a[1]+(c[1]-a[1])*f-2,4,4)}
 name.textContent=shapes[f>.5?k+1:k][0];
}
addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);draw();
})();

// Lorenz attractor
(()=>{
const c=document.querySelector('.lorenz canvas'),x=c.getContext('2d'),pts=[];
let a=.1,b=0,d=0,turn=0,last=null,seen=false,shown=calm?4000:0;
for(let i=0;i<4000;i++){const dx=10*(b-a),dy=a*(28-d)-b,dz=a*b-8/3*d;a+=dx*.008;b+=dy*.008;d+=dz*.008;pts.push([a,b,d-25])}
function draw(){
 x.clearRect(0,0,1000,640);const cs=Math.cos(turn),sn=Math.sin(turn);x.lineWidth=1.2;
 for(let i=1;i<shown;i++){const p=pts[i-1],q=pts[i];x.strokeStyle=`hsl(${38+i/300} 60% ${45+i/160}%)`;x.beginPath();x.moveTo(500+(p[0]*cs-p[1]*sn)*13,320-p[2]*12);x.lineTo(500+(q[0]*cs-q[1]*sn)*13,320-q[2]*12);x.stroke()}
}
c.onpointerdown=e=>{last=e.clientX;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(last===null)return;turn+=(e.clientX-last)*.01;last=e.clientX;draw()};
c.onpointerup=c.onpointercancel=()=>last=null;
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(c);
draw();
if(!calm)(function loop(){if(seen){shown=Math.min(4000,shown+20);if(last===null)turn+=.004;draw()}requestAnimationFrame(loop)})();
})();

// Tile spotlight and tilt
document.querySelectorAll('.tiles button').forEach(t=>{
 t.addEventListener('pointermove',e=>{if(calm||e.pointerType!=='mouse')return;const r=t.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;t.style.setProperty('--x',px+'px');t.style.setProperty('--y',py+'px');t.style.transform=`perspective(700px) rotateX(${(.5-py/r.height)*10}deg) rotateY(${(px/r.width-.5)*10}deg)`});
 t.addEventListener('pointerleave',()=>{t.style.transform='';t.style.removeProperty('--x');t.style.removeProperty('--y')});
});
