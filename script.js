const root=document.documentElement,tb=document.getElementById("themeBtn"),tl=document.getElementById("themeLabel");
function setTheme(t){root.dataset.theme=t;tl.textContent=t==="dark"?"Mode clair":"Mode sombre"}
tb.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));
setTheme("light");

const nt=document.getElementById("navToggle"),nav=document.getElementById("mainNav");
nt.addEventListener("click",()=>{nav.classList.toggle("open");nt.setAttribute("aria-expanded",nav.classList.contains("open"))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");nt.setAttribute("aria-expanded","false")}));

/* Images absentes (photo, certificats) : placeholder avec le nom du fichier attendu */
document.querySelectorAll("img:not(#lbImg)").forEach(i=>i.addEventListener("error",()=>{const d=document.createElement("div");d.className="missing";d.textContent=i.getAttribute("src");i.replaceWith(d)}));

const lb=document.getElementById("lb"),li=document.getElementById("lbImg"),lc=document.getElementById("lbCap");
const close=()=>{lb.hidden=true;document.body.style.overflow=""};
document.querySelectorAll(".cert").forEach(c=>c.addEventListener("click",()=>{li.src=c.dataset.src;li.alt=c.dataset.t;lc.textContent=c.dataset.t;lb.hidden=false;document.body.style.overflow="hidden"}));
document.getElementById("lbX").addEventListener("click",close);document.getElementById("lbBg").addEventListener("click",close);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!lb.hidden)close()});

const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));

/* Fenetre de code (onglets), halo des cartes, menu actif, barre de progression */
(function(){
const SN={cs:['~/siwar/profil.cs',`<span class='k'>class</span> <span class='t'>Profil</span> {
  <span class='k'>string</span> role = <span class='s'>"Business Computing | E-Business"</span>;
  <span class='k'>string</span>[] focus = { <span class='s'>"Data"</span>, <span class='s'>"Web"</span>, <span class='s'>"POO"</span> };
  <span class='k'>void</span> <span class='f'>Build</span>() =&gt; Console.<span class='f'>WriteLine</span>(<span class='s'>"données → solutions"</span>);
}`],
sql:['~/siwar/insights.sql',`<span class='k'>SELECT</span> insight
<span class='k'>FROM</span>   donnees
<span class='k'>WHERE</span>  qualite = <span class='s'>'fiable'</span>
<span class='k'>ORDER BY</span> impact <span class='k'>DESC</span>;`],
html:['~/siwar/index.html',`&lt;<span class='t'>section</span> <span class='f'>class</span>=<span class='s'>"portfolio"</span>&gt;
  &lt;<span class='t'>h1</span>&gt;Données &amp; Web&lt;/<span class='t'>h1</span>&gt;
  &lt;<span class='t'>p</span>&gt;Des solutions agiles et structurées.&lt;/<span class='t'>p</span>&gt;
&lt;/<span class='t'>section</span>&gt;`]};
const code=document.getElementById('ideCode'),file=document.getElementById('ideFile'),tabs=document.querySelectorAll('.ide-tabs button'),body=document.querySelector('.ide-body');
function show(k){code.innerHTML=SN[k][1];file.textContent=SN[k][0];tabs.forEach(b=>b.classList.toggle('on',b.dataset.k===k));body.style.animation='none';void body.offsetWidth;body.style.animation='';}
tabs.forEach(b=>b.addEventListener('click',()=>show(b.dataset.k)));show('cs');
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');}});
const links=[...document.querySelectorAll('nav a')];
const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+x.target.id));}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>so.observe(s));
const prog=document.getElementById('prog');
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%';},{passive:true});
})();

/* Formulaire de contact : validation + envoi */
(function(){
/* Pour un envoi direct sans ouvrir la messagerie : creez un formulaire gratuit sur formspree.io et collez ici son URL, ex. 'https://formspree.io/f/xxxxxxxx' */
const FORM_ENDPOINT='';
const TO='siwarbarsaoui@gmail.com';
const f=document.getElementById('cform'),st=document.getElementById('formStatus'),btn=document.getElementById('sendBtn');
const $=id=>document.getElementById(id);
function err(id,m){const el=$(id);el.setAttribute('aria-invalid',m?'true':'false');$(id+'Err').textContent=m||'';return !m;}
['fname','femail','fmsg'].forEach(id=>$(id).addEventListener('input',()=>err(id,'')));
f.addEventListener('submit',async e=>{
e.preventDefault();st.className='fstatus';st.textContent='';
if($('fhp').value)return;
const n=$('fname').value.trim(),m=$('femail').value.trim(),g=$('fmsg').value.trim();
const a=err('fname',n.length<2?'Veuillez saisir votre nom.':'');
const b=err('femail',!m?'Veuillez saisir votre adresse e-mail.':(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)?'Adresse e-mail invalide.':''));
const c=err('fmsg',g.length<10?'Votre message doit contenir au moins 10 caractères.':'');
if(!(a&&b&&c)){st.className='fstatus bad';st.textContent='Veuillez corriger les champs signalés.';return;}
btn.disabled=true;
try{
if(FORM_ENDPOINT){
const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:n,email:m,message:g})});
if(!r.ok)throw new Error('http');
st.className='fstatus ok';st.textContent='Merci '+n+' ! Votre message a bien été envoyé. Je vous répondrai dès que possible.';
}else{
location.href='mailto:'+TO+'?subject='+encodeURIComponent('Message depuis votre portfolio – '+n)+'&body='+encodeURIComponent(g+'\n\n— '+n+' ('+m+')');
st.className='fstatus ok';st.textContent='Merci '+n+' ! Votre application e-mail s’ouvre avec le message prêt : il ne reste qu’à cliquer sur Envoyer.';
}
f.reset();
}catch(_){st.className='fstatus bad';st.textContent='L’envoi a échoué. Réessayez ou écrivez directement à '+TO+'.';}
finally{btn.disabled=false;}
});
})();

/* Fond anime : noeuds, symboles de code, mini-graphiques, lignes de donnees (canvas leger, en pause hors ecran) */
(function(){
const cv=document.getElementById('bg'),cx=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,nodes,glyphs,charts,last=0,run=false,id=0;
const TOK=['</>','{ }','SELECT','FROM','JOIN','GROUP BY','WHERE','COUNT(*)','SUM()','<div>','<p>','color:','display:flex;','def f():','import pandas','print()','df.head()','=>','[ ]','#','01','.csv','sql','py','html','css'];
const R=(a,b)=>a+Math.random()*(b-a);
function init(){const m=W<720;
nodes=Array.from({length:m?26:54},()=>({x:R(0,W),y:R(0,H),vx:R(-.18,.18),vy:R(-.18,.18),r:R(1,2.4)}));
glyphs=Array.from({length:m?9:20},()=>({t:TOK[Math.floor(Math.random()*TOK.length)],x:R(0,W),y:R(0,H),vy:-R(.08,.3),ph:R(0,6.28),s:R(11,17),a:R(.5,1)}));
charts=Array.from({length:m?2:4},(_,i)=>({x:R(.04,.82)*W,y:R(.1,.78)*H,w:R(95,150),h:R(42,70),k:i%2,ph:R(0,6.28),vx:R(-.05,.05)}));}
function size(){const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);init();}
function draw(t,anim){
const dark=document.documentElement.dataset.theme==='dark';
const c=dark?{n:'94,234,212',g:'200,210,255',l:'120,130,255',kn:.55,kl:.2,kg:.26,kc:.22}:{n:'79,70,229',g:'60,70,130',l:'99,102,241',kn:.38,kl:.15,kg:.22,kc:.2};
const b=Math.max(.45,1-scrollY/(H*1.2));
cx.clearRect(0,0,W,H);
[.22,.52,.82].forEach((f,i)=>{const y=H*f;cx.lineWidth=1;cx.strokeStyle='rgba('+c.l+','+(.07*b)+')';cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke();
const px=((t*60+i*420)%(W+260))-130,gr=cx.createLinearGradient(px-130,0,px,0);gr.addColorStop(0,'rgba('+c.l+',0)');gr.addColorStop(1,'rgba('+c.l+','+(c.kl*1.5*b)+')');cx.strokeStyle=gr;cx.beginPath();cx.moveTo(px-130,y);cx.lineTo(px,y);cx.stroke();});
for(const ch of charts){if(anim){ch.x+=ch.vx;if(ch.x<-160)ch.x=W;if(ch.x>W)ch.x=-160;}
cx.strokeStyle='rgba('+c.n+','+(c.kc*b)+')';cx.fillStyle='rgba('+c.n+','+(c.kc*.7*b)+')';
if(ch.k===0){const bw=ch.w/6;for(let i=0;i<6;i++){const hh=ch.h*(.3+.7*Math.abs(Math.sin(t*.6+ch.ph+i)));cx.fillRect(ch.x+i*bw,ch.y+ch.h-hh,bw*.6,hh);}cx.beginPath();cx.moveTo(ch.x-4,ch.y+ch.h+2);cx.lineTo(ch.x+ch.w,ch.y+ch.h+2);cx.stroke();}
else{cx.beginPath();const pts=[];for(let i=0;i<10;i++){const x=ch.x+i*ch.w/9,y=ch.y+ch.h/2+Math.sin(t*.8+ch.ph+i*.9)*ch.h*.38;pts.push([x,y]);i?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();for(const p of pts){cx.beginPath();cx.arc(p[0],p[1],1.8,0,6.28);cx.fill();}}}
for(const n of nodes){if(anim){n.x+=n.vx;n.y+=n.vy;if(n.x<-20)n.x=W+20;if(n.x>W+20)n.x=-20;if(n.y<-20)n.y=H+20;if(n.y>H+20)n.y=-20;}}
cx.lineWidth=1;
for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const dx=nodes[i].x-nodes[j].x,dy=nodes[i].y-nodes[j].y,d2=dx*dx+dy*dy;if(d2<17000){cx.strokeStyle='rgba('+c.l+','+((1-d2/17000)*c.kl*b)+')';cx.beginPath();cx.moveTo(nodes[i].x,nodes[i].y);cx.lineTo(nodes[j].x,nodes[j].y);cx.stroke();}}
for(const n of nodes){cx.fillStyle='rgba('+c.n+','+(c.kn*b)+')';cx.beginPath();cx.arc(n.x,n.y,n.r,0,6.28);cx.fill();if(dark&&n.r>1.9){cx.fillStyle='rgba('+c.n+','+(.10*b)+')';cx.beginPath();cx.arc(n.x,n.y,n.r*4,0,6.28);cx.fill();}}
cx.textBaseline='middle';
for(const g of glyphs){if(anim){g.y+=g.vy;if(g.y<-20){g.y=H+20;g.x=R(0,W);}}
cx.font=g.s+'px "JetBrains Mono",monospace';cx.fillStyle='rgba('+c.g+','+(c.kg*g.a*b)+')';cx.fillText(g.t,g.x+Math.sin(t*.4+g.ph)*14,g.y);}
}
function loop(ms){id=0;if(!run)return;if(ms-last>30){last=ms;draw(ms/1000,true);}id=requestAnimationFrame(loop);}
function start(){run=true;if(!id)id=requestAnimationFrame(loop);}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();if(rm)draw(0,false);},150);});
size();
if(rm){draw(0,false);new MutationObserver(()=>draw(0,false)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});}
else{start();document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else start();});}
})();