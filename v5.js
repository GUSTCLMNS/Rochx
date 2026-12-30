(()=>{
const R=document.documentElement,lista=$('lista'),vc=$('v-clientes');
const btn=(t,f,cls)=>{const b=el('button',cls,t);b.type='button';b.onclick=f;return b};
const svg=p=>'<svg viewBox="0 0 24 24">'+p+'</svg>';
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},poner=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* clientes y búsqueda */
lista.previousElementSibling.textContent='Mis clientes';
const lupa=btn('',()=>{caja.hidden=!caja.hidden;if(caja.hidden)q.value='';else q.focus();filtrar()},'ico lupa'),caja=el('div','vidrio'),q=el('input');
lupa.innerHTML=svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>');lupa.setAttribute('aria-label','Buscar');
q.type='search';q.placeholder='Buscar cliente';q.setAttribute('aria-label','Buscar cliente');caja.id='busca';caja.hidden=true;caja.append(q);vc.prepend(lupa,caja);
const plano=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filtrar(){[...lista.children].forEach((b,i)=>b.hidden=!plano(d.c[i].nombre).includes(plano(q.value)));fondo()}
q.oninput=filtrar;
function fondo(){const m=lista.getBoundingClientRect(),c=m.left+m.width/2;[...lista.children].forEach(b=>{const k=Math.max(-2,Math.min(2,(b.offsetLeft-lista.scrollLeft+b.offsetWidth/2+lista.clientLeft-m.width/2)/110)),a=Math.abs(k);
  b.style.transform=`translateY(${a*a*9}px) rotate(${k*9}deg) scale(${1.15-a*.22})`;b.style.opacity=1-a*.25;b.style.zIndex=10-Math.round(a*3)})}
lista.addEventListener('scroll',()=>{clearTimeout(t);fondo()});
/* mantener pulsado */
let t,largo=false,x0=0;
const hoja=el('div');hoja.id='borra';hoja.hidden=true;document.body.append(hoja);
function pedir(c){const z=btn('',()=>{d.c=d.c.filter(y=>y!==c);if(d.s===c.id)d.s=null;guardar();pintar();window.avisos&&avisos();hoja.hidden=true},'ico zafacon');
  z.innerHTML=svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>');z.setAttribute('aria-label','Eliminar perfil');
  hoja.replaceChildren(el('b','','Eliminar el perfil de '+c.nombre),z,btn('Cancelar',()=>hoja.hidden=true));hoja.hidden=false}
lista.addEventListener('pointerdown',e=>{const b=e.target.closest('button');largo=false;if(!b)return;x0=e.clientX;const c=d.c[[...lista.children].indexOf(b)];t=setTimeout(()=>{largo=true;pedir(c)},600)});
['pointerup','pointercancel','pointerleave'].forEach(n=>lista.addEventListener(n,()=>clearTimeout(t)));
lista.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x0)>10)clearTimeout(t)});
lista.addEventListener('contextmenu',e=>e.preventDefault());
vc.addEventListener('click',e=>{if(largo&&e.target.closest('#lista')){largo=false;e.stopPropagation();e.preventDefault()}},true);
const antes=pintar;pintar=()=>{antes();filtrar()};
addEventListener('hashchange',()=>setTimeout(fondo,30));
/* modo claro/oscuro */
const cambiar=$('tema').onclick,icono=el('div','vidrio');icono.id='luz';icono.hidden=true;document.body.append(icono);
function barrido(){const h=()=>{cambiar();colores()};
  icono.innerHTML=svg(R.dataset.theme==='dark'?'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>':'<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>');
  icono.hidden=false;setTimeout(()=>icono.hidden=true,900);
  if(!document.startViewTransition)return h();R.classList.add('wipe');document.startViewTransition(h).finished.finally(()=>R.classList.remove('wipe'))}
$('tema').onclick=barrido;
const gear=document.querySelector('#velo [aria-label="Configuración"]');let espera;
gear.onclick=e=>{e.stopPropagation();if(espera){clearTimeout(espera);espera=null;$('velo').hidden=true;location.hash='config';return}
  espera=setTimeout(()=>{espera=null;$('velo').hidden=true;barrido()},320)};
/* colores y letra */
const C=Object.assign({on:false,p:null,s:null,t:'normal'},leer('rns-estilo'));
function colores(){[['--choc',C.p],['--sec',C.s]].forEach(([v,c])=>C.on&&c?R.style.setProperty(v,c):R.style.removeProperty(v));R.classList.toggle('color',C.on&&!!C.s);
  R.style.fontSize={pequeña:'14px',normal:'16px',grande:'19px'}[C.t]}
const tonos={Azul:'#2f6fd0',Rojo:'#d6323f',Dorado:'#b8913f',Plateado:'#8d939c',Rosado:'#e0679a'};
const panel=el('div');
function ajustes(){const guarda=()=>{poner('rns-estilo',C);colores();ajustes()};
  const l=el('label'),ch=el('input');ch.type='checkbox';ch.checked=C.on;ch.style.width='auto';ch.onchange=()=>{C.on=ch.checked;guarda()};l.append(ch,' Activar temas de color');
  panel.replaceChildren(el('h2','','Temas de color'),l);
  if(C.on)for(const [k,n] of [['p','Letras principales'],['s','Letras secundarias y horarios']]){
    const f=el('div','tonos'),mez=el('div','caja');mez.hidden=true;
    for(const [nom,c] of Object.entries(tonos)){const b=btn('',()=>{C[k]=c;guarda()},'ico');b.style.background=c;b.setAttribute('aria-label',nom);b.title=nom;b.setAttribute('aria-pressed',C[k]===c);f.append(b)}
    const rgb=[120,80,160],muestra=el('div','muestra'),ver=()=>muestra.style.background=`rgb(${rgb})`;ver();mez.append(muestra);
    ['Rojo','Verde','Azul'].forEach((nom,i)=>{const lb=el('label','',nom),r=el('input');r.type='range';r.min=0;r.max=255;r.value=rgb[i];r.oninput=()=>{rgb[i]=+r.value;ver()};lb.append(r);mez.append(lb)});
    mez.append(btn('Usar este color',()=>{C[k]='#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('');guarda()}));
    const mas=btn('+',()=>mez.hidden=!mez.hidden,'ico');mas.setAttribute('aria-label','Añadir un color');f.append(mas);
    panel.append(el('b','',n),f,mez)}
  const tam=el('div','tonos');for(const n of ['pequeña','normal','grande']){const b=btn(n,()=>{C.t=n;guarda()},C.t===n?'lleno':'');tam.append(b)}
  panel.append(el('h2','','Tamaño de letra'),tam)}
$('tema').after(panel);ajustes();colores();
/* carrito aparte y efecto arco */
const inv=$('v-inventario'),carrito=el('section','vista');carrito.id='v-carrito';carrito.append(inv.children[2],inv.children[3]);document.querySelector('main').append(carrito);
const cesta=btn('',()=>location.hash='carrito','ico lupa');cesta.id='cesta';cesta.setAttribute('aria-label','Carrito de compras');inv.prepend(cesta);
const cuantos=()=>{cesta.innerHTML=svg('<path d="M3 4h2l2.5 11h10L20 7H6"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>')+'<small>'+Object.values(d.cart||{}).reduce((a,b)=>a+b,0)+'</small>'};
addEventListener('hashchange',cuantos);cuantos();
inv.addEventListener('click',e=>{const b=e.target.closest('.prod button');if(!b||b.textContent!=='Añadir')return;
  const a=b.getBoundingClientRect(),z=cesta.getBoundingClientRect(),p=el('i','bola');document.body.append(p);
  const X=z.x+16-a.x,Y=z.y+16-a.y;
  p.style.left=a.x+'px';p.style.top=a.y+'px';p.animate(Array.from({length:11},(_,i)=>{const k=i/10;return{transform:`translate(${X*k}px,${Y*k-Math.sin(Math.PI*k)*140}px)`}}),{duration:700,easing:'ease-in-out'}).onfinish=()=>p.remove();
  setTimeout(cuantos,50)},true);
/* cuenta regresiva */
const avisados=new Set();let previo=Date.now();
setInterval(()=>{const ahora=Date.now();
  document.querySelectorAll('#v-agendar [data-t]').forEach(e=>{let c=e.querySelector('.cuenta');if(!c){c=el('div','cuenta');e.append(c)}
    const s=Math.floor((new Date(e.dataset.t)-ahora)/1000);c.textContent=s>0?`Faltan ${s>=86400?Math.floor(s/86400)+' d ':''}${[s/3600%24,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':')}`:'Es la hora de la cita'});
  if(window.esWeb)(d.citas||[]).forEach(x=>{const h=+new Date(x.fecha+'T'+x.hora),c=d.c.find(y=>y.id===x.cid);if(c&&!x.estado&&h>previo&&h<=ahora&&!avisados.has(x.id)){avisados.add(x.id);alert('Es la hora de la cita de '+c.nombre)}});
  previo=ahora},1000);
pintar();
})();
