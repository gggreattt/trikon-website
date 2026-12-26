(()=>{
const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
// run a frame function only while its canvas is on screen
function live(c,f){let on=false;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);(function loop(){if(on)f();requestAnimationFrame(loop)})()}

if($('tt')){const x=$('tt').getContext('2d'),N=240;let k=2;
 const pt=i=>[350+330*Math.cos(i/N*6.2832+Math.PI),350+330*Math.sin(i/N*6.2832+Math.PI)];
 const draw=()=>{x.clearRect(0,0,700,700);x.strokeStyle='#2b201366';x.beginPath();for(let i=0;i<N;i++){x.moveTo(...pt(i));x.lineTo(...pt(i*k%N))}x.stroke()};
 draw();if(!calm)live($('tt'),()=>{k=k>12?2:k+.004;draw()})}

if($('mb')){const c=$('mb'),x=c.getContext('2d');let cx=-.6,cy=0,w=3.4;
 const draw=()=>{const im=x.createImageData(600,450),max=Math.min(600,120+40*Math.log2(3.4/w));
  for(let j=0;j<450;j++)for(let i=0;i<600;i++){const a=cx+(i/600-.5)*w,b=cy+(j/450-.5)*w*.75;let u=0,v=0,n=0;while(n<max&&u*u+v*v<4){const t=u*u-v*v+a;v=2*u*v+b;u=t;n++}
   const s=n<max?Math.sqrt(n/max):0,o=(j*600+i)*4;im.data[o]=13+242*Math.min(1,s*1.8);im.data[o+1]=12+220*s;im.data[o+2]=10+150*s*s;im.data[o+3]=255}
  x.putImageData(im,0,0)};
 c.style.cursor='zoom-in';c.onclick=e=>{const r=c.getBoundingClientRect();cx+=((e.clientX-r.left)/r.width-.5)*w;cy+=((e.clientY-r.top)/r.height-.5)*w*.75;w=Math.max(w/3,1e-12);draw()};
 $('mr').onclick=()=>{cx=-.6;cy=0;w=3.4;draw()};draw()}

if($('dp')){const x=$('dp').getContext('2d'),col=['#d9b362','#f2e8d0','#c8643c'];let S,T;
 const reset=()=>{S=[0,1,2].map(i=>[2.2+i*.001,2.5,0,0]);T=[[],[],[]]};
 const f=([a,b,p,q])=>{const d=a-b,D=3-Math.cos(2*d),g=9.8;return[p,q,(-3*g*Math.sin(a)-g*Math.sin(a-2*b)-2*Math.sin(d)*(q*q+p*p*Math.cos(d)))/D,2*Math.sin(d)*(2*p*p+2*g*Math.cos(a)+q*q*Math.cos(d))/D]};
 const add=(s,k,h)=>s.map((v,i)=>v+k[i]*h);
 const step=(s,h)=>{const a=f(s),b=f(add(s,a,h/2)),c=f(add(s,b,h/2)),d=f(add(s,c,h));return s.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*c[i]+d[i]))};
 const draw=()=>{x.clearRect(0,0,600,600);S.forEach((s,n)=>{for(let i=0;i<4;i++)s=step(s,.005);S[n]=s;const a=300+140*Math.sin(s[0]),b=300+140*Math.cos(s[0]),c=a+140*Math.sin(s[1]),d=b+140*Math.cos(s[1]);T[n].push([c,d]);if(T[n].length>90)T[n].shift();x.strokeStyle=x.fillStyle=col[n];x.lineWidth=2;x.beginPath();T[n].forEach(p=>x.lineTo(...p));x.stroke();x.beginPath();x.moveTo(300,300);x.lineTo(a,b);x.lineTo(c,d);x.stroke();x.beginPath();x.arc(c,d,8,0,7);x.fill()})};
 reset();$('pr').onclick=reset;draw();live($('dp'),draw)}

if($('fern')){const x=$('fern').getContext('2d'),col=['#ffffff','#8fc96b','#e8b84a','#e0714f'],P=[];
 let p=0,q=0,shown=calm?20000:0,pick=-1;
 for(let i=0;i<20000;i++){const r=Math.random(),k=r<.01?0:r<.86?1:r<.93?2:3;[p,q]=k===0?[0,.16*q]:k===1?[.85*p+.04*q,-.04*p+.85*q+1.6]:k===2?[.2*p-.26*q,.23*p+.22*q+1.6]:[-.15*p+.28*q,.26*p+.24*q+.44];P.push([300+p*105,690-q*67,k])}
 const draw=()=>{x.clearRect(0,0,600,700);for(let i=0;i<shown;i++){const[a,b,k]=P[i];x.globalAlpha=pick<0||pick===k?.9:.1;x.fillStyle=col[k];const z=k?1.7:4;x.fillRect(a,b,z,z)}x.globalAlpha=1;$('count').textContent=shown.toLocaleString('en-IN')};
 const rules=document.querySelectorAll('#rules button');
 rules.forEach((btn,k)=>btn.onclick=()=>{pick=pick===k?-1:k;rules.forEach((o,i)=>o.setAttribute('aria-pressed',i===pick));draw()});
 $('again').onclick=()=>{shown=calm?20000:0;draw()};
 draw();if(!calm)live($('fern'),()=>{if(shown<20000){shown=Math.min(20000,shown+Math.max(2,shown>>6));draw()}})}
})();
