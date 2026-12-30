const C={wa:"",addr:"",hours:"",phone:""}; /* preencha: wa = só números com DDI/DDD, ex. 5511999999999 */
const $=s=>document.querySelector(s);
const hd=$('#hd');addEventListener('scroll',()=>hd.classList.toggle('stuck',scrollY>40),{passive:true});
$('#menu').onclick=()=>$('#links').classList.toggle('open');document.querySelectorAll('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
$('#yr').textContent=new Date().getFullYear();
/* parallax suave no hero */
const st=$('#stage');matchMedia('(pointer:fine)').matches&&st.parentElement.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;st.querySelectorAll('.pol').forEach(p=>{const k=+p.dataset.k;p.style.translate=`${x*k}px ${y*k}px`})});
/* vitrine */
/* VITRINE: cada linha é uma foto -> [arquivo, filtro, legenda] */
const G=[
  ["img/vitrine.jpg", "Pães", "Folhados e croissants"],
  ["img/vitrine4.jpg", "Pães", "Pães da fornada"],
  ["img/vetrine.jpg", "Doces", "Doces no copo"],
  ["img/vitrine2.jpg", "Doces", "Tortas de frutas vermelhas"],
  ["img/vitrine_bolo.jpg", "Bolos", "Bolos e tortas"],
  ["img/bolo.jpg", "Bolos", "Bolo com cerejas douradas"],
  ["img/bolo1.jpg", "Bolos", "Bolo de chocolate"],
  ["img/pao.jpg", "Pães", "Folhados de chocolate"],
  ["img/pao1.jpg", "Pães", "Pain au chocolat e croissant"],
  ["img/massa.jpg", "A casa", "A massa"],
  ["img/massa1.jpg", "A casa", "Massa feita à mão"],
  ["img/massa2.jpg", "A casa", "O toque final"],
  ["img/massa4.jpg", "A casa", "Farinha na bancada"]
];
const gr=$('#grid');G.forEach((g,i)=>{const f=document.createElement('figure');f.tabIndex=0;f.dataset.c=g[1];f.dataset.i=i;f.innerHTML=`<img loading="lazy" src="${g[0]}" alt="${g[2]}"><figcaption>${g[2]}</figcaption>`;gr.append(f)});
const cats=["Tudo","Pães","Doces","Bolos","A casa"],fl=$('#filters');
cats.forEach((c,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=c;b.setAttribute('aria-pressed',!i);b.onclick=()=>{fl.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x==b));gr.querySelectorAll('figure').forEach((f,n)=>{f.hidden=i&&f.dataset.c!=c;if(!f.hidden){f.style.setProperty('--d',n*40+'ms');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')}})};fl.append(b)});
/* lightbox */
const lb=$('#lb'),li=lb.querySelector('img'),lc=lb.querySelector('p');let vis=[],pos=0;
function abrirFoto(f){lb.classList.remove('one');vis=[...gr.querySelectorAll('figure:not([hidden])')];pos=vis.indexOf(f);show()}
function show(){pos=(pos+vis.length)%vis.length;const v=vis[pos],im=v.tagName=='IMG'?v:v.querySelector('img');li.src=im.src;li.alt=im.alt;lc.textContent=im.alt;lb.classList.add('open');document.body.style.overflow='hidden'}
function close(){lb.classList.remove('open');document.body.style.overflow=''}
gr.addEventListener('click',e=>{const f=e.target.closest('figure');f&&abrirFoto(f)});gr.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();abrirFoto(e.target.closest('figure'))}});
lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>{pos--;show()};lb.querySelector('.nx').onclick=()=>{pos++;show()};lb.onclick=e=>{if(e.target==lb)close()};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key=='Escape')close();if(e.key=='ArrowRight'){pos++;show()}if(e.key=='ArrowLeft'){pos--;show()}});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50){pos+=d<0?1:-1;show()}});
/* contato */
$('#rows').innerHTML=[["Endereço",C.addr],["Horário",C.hours],["Telefone",C.phone]].map(r=>`<div><span>${r[0]}</span><strong>${r[1]||'Em breve'}</strong></div>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-wa]');if(!b)return;if(C.wa)open_(`https://wa.me/${C.wa}?text=${encodeURIComponent(b.dataset.wa)}`);else $('#visite').scrollIntoView()});
function open_(u){window.open(u,'_blank','noopener')}
/* animações */
const ld=$('#ld'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function split(h){let n=0;const wrap=t=>{const f=document.createDocumentFragment();t.split(/(\s+)/).forEach(p=>{if(!p.trim()){f.append(p);return}const w=document.createElement('span');w.className='w';w.innerHTML=`<span style="--d:${n++*70}ms">${p}</span>`;f.append(w)});return f};
[...h.childNodes].forEach(c=>{if(c.nodeType==3)c.replaceWith(wrap(c.textContent));else if(c.tagName=='EM')c.replaceChildren(wrap(c.textContent))})}
document.querySelectorAll('h1,h2').forEach(h=>{h.setAttribute('aria-label',h.innerText.replace(/\s+/g,' ').trim());split(h);h.classList.add('wl')});
const cnt=new Map();document.querySelectorAll('.kicker,.hero p,.btn:not(.card .btn),.sign,.mom-head p,.chips,.rows,.wrap>p,.two p,.cel p,.step b,.step h3,.step p,.grid figure').forEach(el=>{el.classList.add('rv');const p=el.parentElement,i=cnt.get(p)||0;cnt.set(p,i+1);el.style.setProperty('--d',((i%3)*.12+(el.closest('.hero')?.5:0))+'s')});
document.querySelectorAll('.arch:not(#mcard .arch)').forEach(a=>a.classList.add('rv-a'));
let pend=[],go=false;
function chk(){if(!go)return;const h=innerHeight,end=scrollY+h>=document.documentElement.scrollHeight-4;pend=pend.filter(el=>{const r=el.getBoundingClientRect();if(end||(r.top<h*.92&&r.bottom>0)){el.classList.add('in');return false}return true})}
const start=()=>{pend=[...document.querySelectorAll('.rv,.rv-a,.wl')];go=true;chk()};
addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);

function endLoad(){if(!ld.isConnected||ld.classList.contains('out'))return;ld.classList.add('out');setTimeout(start,450);setTimeout(()=>ld.remove(),1100)}
if(RM){ld.remove();start()}else{addEventListener('load',()=>setTimeout(endLoad,1500));setTimeout(endLoad,4500)}
const bar=document.createElement('i');bar.id='bar';document.body.append(bar);
const sp=[['.pair .arch:first-child',-.07],['.pair .arch:last-child',.09],['.hero .stage .main',.05]].flatMap(([s,k])=>[...document.querySelectorAll(s)].map(el=>[el,k]));
let tk=0;function upd(){tk=0;bar.style.scale=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+' 1';if(RM)return;sp.forEach(([el,k])=>{const r=el.parentElement.getBoundingClientRect();el.style.translate=`0 ${((r.top+r.height/2-innerHeight/2)*k).toFixed(1)}px`})}
addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(upd))},{passive:true});upd();
document.addEventListener('click',e=>{const im=e.target.closest('.arch img,.pol img');if(!im)return;vis=[im];pos=0;lb.classList.add('one');show()});

const stay=$('.stay-track'),sc=[...stay.querySelectorAll('.sc')],tx=[...stay.querySelectorAll('.tx')],dots=[...stay.querySelectorAll('.st-dots button')],stn=$('#stn');let si=-2;
function stayUpd(){const r=stay.getBoundingClientRect(),tot=stay.offsetHeight-innerHeight;const p=Math.min(.999,Math.max(0,-r.top/tot));const i=r.top>innerHeight*.45?-1:Math.floor(p*sc.length);if(i==si)return;si=i;sc.forEach((s,j)=>{s.classList.toggle('on',j<=i);s.classList.toggle('cur',j==i);tx[j].classList.toggle('cur',j==i);dots[j].classList.toggle('cur',j==i)});stn.textContent=Math.max(1,i+1)}
addEventListener('scroll',stayUpd,{passive:true});addEventListener('resize',stayUpd);stayUpd();
dots.forEach((d,j)=>d.onclick=()=>{const top=stay.getBoundingClientRect().top+scrollY,tot=stay.offsetHeight-innerHeight;scrollTo({top:top+tot*(j+.5)/sc.length,behavior:RM?'auto':'smooth'})});
document.addEventListener('click',e=>{const im=e.target.closest('.sc.cur img');if(!im)return;vis=[im];pos=0;lb.classList.add('one');show()});
if(!RM){const hr=$('.hero');for(let i=0;i<22;i++){const d=document.createElement('i');d.className='dust';d.style.cssText=`left:${Math.random()*100}%;--s:${2+Math.random()*4}px;--t:${9+Math.random()*9}s;--dl:-${Math.random()*14}s;--x:${(Math.random()-.5)*120}px`;hr.append(d)}}

/* RESERVA: se uma foto não abrir, entra outra no lugar */
const RESERVA=["bolo1","bolo","vitrine2","pao","pao1","vitrine","massa1"].map(n=>`img/${n}.jpg`);
function trocar(img){const n=+(img.dataset.tentativa||0);if(n>=RESERVA.length)return;img.dataset.tentativa=n+1;console.warn('Foto não encontrada:',img.getAttribute('src'));img.src=RESERVA[n]}
document.addEventListener('error',e=>{const i=e.target;i.matches&&i.matches('main img')&&trocar(i)},true);
document.querySelectorAll('main img').forEach(i=>{i.loading='eager';if(i.complete&&!i.naturalWidth)trocar(i)});