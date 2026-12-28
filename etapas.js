(()=>{
const P=()=>(d.p=d.p||[]),K=()=>(d.cart=d.cart||{}),C=()=>(d.compras=d.compras||[]),suma=l=>l.reduce((s,x)=>s+x,0);
const btn=(t,f,cls)=>{const b=el('button',cls,t);b.type='button';b.onclick=f;return b};
const dos=(t,f)=>{const b=btn(t,()=>b.textContent==='Toca otra vez'?f():b.textContent='Toca otra vez','link');return b};
const caja=(cls,...n)=>{const e=el('div',cls);e.append(...n);return e};
const campo=(t,tipo)=>{const l=el('label','',t),i=el('input');i.type=tipo;l.append(i);return[l,i]};
const yo=()=>location.hash.slice(1),V=k=>$('v-'+k);
const periodo=(opciones,al)=>{const s=el('select'),[l1,a]=campo('Desde','date'),[l2,b]=campo('Hasta','date');
  opciones.forEach(([v,t])=>s.add(new Option(t,v)));
  const ver=()=>{l1.hidden=l2.hidden=s.value!=='x';al()};s.onchange=a.onchange=b.onchange=ver;l1.hidden=l2.hidden=true;
  const rango=()=>{const h=hoy(),t=s.value;
    if(t==='x')return[a.value||'0000',b.value||'9999'];
    if(t==='w'){const x=new Date(h+'T12:00');x.setDate(x.getDate()-(x.getDay()+6)%7);const i=x.toLocaleDateString('sv');x.setDate(x.getDate()+6);return[i,x.toLocaleDateString('sv')]}
    const n={d:10,m:7,y:4,all:0}[t];return n?[h.slice(0,n),h.slice(0,n)+'~']:['0000','9999']};
  return{nodo:caja('',s,l1,l2),rango}};
const en=(f,[a,b])=>f>=a&&f<=b;
const pagos=(c,r)=>(c.v||[]).filter(v=>en(v.fecha,r)).map(v=>({fecha:v.fecha,monto:v.monto-debe(v)})).filter(v=>v.monto>0);
const orden=r=>d.c.map(c=>[c,suma(pagos(c,r).map(v=>v.monto))]).sort((x,y)=>y[1]-x[1]);
const cara=c=>c.foto?img(c.foto):el('div','ini',c.nombre[0].toUpperCase());
const medalla=(i,t)=>t>0&&i<3?' m'+i:'';
/* Ranking */
$('ano').hidden=false;$('rewind').before($('ano'));$('ranking').hidden=true;
const rk=el('div'),rp=periodo([['all','Todo el historial'],['m','Este mes'],['y','Este año'],['x','Personalizado']],()=>ranking());
V('ranking').append(rp.nodo,rk);
function ranking(){rk.replaceChildren(...orden(rp.rango()).filter(x=>x[1]>0).map(([c,t],i)=>caja('puesto'+medalla(i,t),el('b','',i+1+'.'),cara(c),el('span','',c.nombre),el('b','',rd(t)))));if(!rk.children.length)rk.append(el('p','aviso','No hay pagos en este período.'))}
/* Rewind */
let alb=null;const bento=el('div','bento');V('rewind').replaceChildren(el('h2','','Rewind'),bento);
const album=el('section','vista');album.id='v-album';document.querySelector('main').append(album);
function rewind(){bento.replaceChildren(...orden(['0000','9999']).map(([c,t],i)=>{const b=btn('',()=>{alb=c.id;location.hash='album'},'ficha'+medalla(i,t));b.append(cara(c),el('b','',c.nombre));return b}))}
const visor=el('div');visor.id='visor';visor.hidden=true;visor.onclick=()=>visor.hidden=true;document.body.append(visor);
function galeria(){const c=d.c.find(x=>x.id===alb);if(!c)return album.replaceChildren();
  const fotos=[...(c.v||[]).flatMap(v=>v.fotos.map(f=>[f,v.fecha])),...(c.g||[]).map(g=>[g.id,g.fecha])].sort((x,y)=>x[1].localeCompare(y[1]));
  const sub=(t,camara)=>{const[l,i]=campo(t,'file');i.accept='image/*';if(camara)i.setAttribute('capture','environment');else i.multiple=true;
    i.onchange=async()=>{try{for(const f of i.files){const id=await guardarFoto(f);(c.g=c.g||[]).push({id,fecha:hoy()});guardar()}}catch(e){alerta.textContent='No se pudo guardar la foto.';return}galeria()};return l};
  const alerta=el('p','aviso');
  album.replaceChildren(caja('cabeza',cara(c),caja('',el('b','',c.nombre),el('div','',fotos.length+' fotos'))),sub('Añadir de la galería'),sub('Tomar foto',true),alerta,
    caja('bento',...fotos.map(([f,fecha])=>{const i=img(f),x=caja('ficha',i,el('small','',fecha));x.onclick=()=>{visor.replaceChildren(img(f),el('p','',fecha));visor.hidden=false};return x})))}
/* Inventario */
const inv=V('inventario'),lista=el('div'),carro=el('div'),alta=el('form'),[n1,nom]=campo('Nombre','text'),[n2,pre]=campo('Precio (RD$)','number'),[n3,pic]=campo('Imagen','file'),av=el('p','aviso');
nom.required=pre.required=true;pre.min=0;pic.accept='image/*';alta.append(n1,n2,n3,el('button','lleno','Añadir producto'),av);
alta.onsubmit=async e=>{e.preventDefault();const b=alta.querySelector('button');if(b.disabled||!nom.value.trim())return;b.disabled=true;
  try{const foto=pic.files[0]?await guardarFoto(pic.files[0]):'';P().push({id:Date.now(),nombre:nom.value.trim(),precio:Number(pre.value),foto});guardar();alta.reset();av.textContent='';inventario()}catch(x){av.textContent='No se pudo guardar.'}b.disabled=false};
inv.replaceChildren(el('h2','','Inventario'),lista,el('h2','','Lista de compras'),carro,el('h2','','Nuevo producto'),alta);
const mueve=(id,n)=>{K()[id]=(K()[id]||0)+n;if(K()[id]<1)delete K()[id];guardar();inventario()};
function inventario(){
  lista.replaceChildren(...P().map(p=>caja('prod',p.foto?img(p.foto):el('div'),caja('',el('b','',p.nombre),el('div','',rd(p.precio)),btn('Añadir',()=>mueve(p.id,1)),dos('Borrar',()=>{d.p=P().filter(x=>x!==p);delete K()[p.id];guardar();inventario()})))));
  const items=P().filter(p=>K()[p.id]).map(p=>({id:p.id,nombre:p.nombre,precio:p.precio,cant:K()[p.id]})),tot=suma(items.map(x=>x.precio*x.cant));
  const texto='Lista de compras Rochx Nails Studio\n'+items.map(x=>`${x.cant} x ${x.nombre} (${rd(x.precio)}) = ${rd(x.precio*x.cant)}`).join('\n')+'\nTotal: '+rd(tot);
  const envio=el('div');
  const comprar=btn('Comprar',()=>envio.replaceChildren(...[['849-377-8017','18493778017'],['809-218-9547','18092189547']].map(([t,n])=>{const l=el('a','wa','Enviar a '+t);l.href=`https://wa.me/${n}?text=${encodeURIComponent(texto)}`;return l})),'lleno');
  carro.replaceChildren(...items.map(x=>caja('fila',el('span','',`${x.cant} x ${x.nombre} · ${rd(x.precio*x.cant)}`),btn('−',()=>mueve(x.id,-1)),btn('+',()=>mueve(x.id,1)))),el('b','','Total: '+rd(tot)));
  if(items.length)carro.append(comprar,envio,dos('Confirmar compra realizada (se anota como gasto)',()=>{C().push({id:Date.now(),fecha:hoy(),items,total:tot});d.cart={};guardar();inventario()}),dos('Vaciar lista',()=>{d.cart={};guardar();inventario()}));
}
/* Cuentas */
const cu=el('div'),cp=periodo([['m','Este mes'],['d','Hoy'],['w','Esta semana'],['y','Este año'],['all','Todo'],['x','Personalizado']],()=>cuentas());
V('cuentas').replaceChildren(el('h2','','Cuentas'),cp.nodo,cu);
const barras=(t,o)=>{const m=Math.max(1,...Object.values(o));return caja('',el('h2','',t),...Object.keys(o).sort().map(k=>{const i=el('i');i.style.width=o[k]/m*100+'%';return caja('bar',el('small','',`${k} · ${rd(o[k])}`),i)}))};
function cuentas(){
  const r=cp.rango(),ing={},gas={},todas=[];
  d.c.forEach(c=>pagos(c,r).forEach(v=>ing[v.fecha]=(ing[v.fecha]||0)+v.monto));
  C().filter(x=>en(x.fecha,r)).forEach(x=>gas[x.fecha]=(gas[x.fecha]||0)+x.total);
  const ti=suma(Object.values(ing)),tg=suma(Object.values(gas));
  const primero=[...d.c.flatMap(c=>(c.v||[]).map(v=>v.fecha)),...C().map(x=>x.fecha)].sort()[0]||hoy(),sin=[];
  const x=new Date((r[0].length===10&&r[0]>primero?r[0]:r[0].length<10&&r[0]>primero?(r[0]+'-01-01').slice(0,10):primero)+'T12:00');
  for(let f=x.toLocaleDateString('sv');f<=hoy()&&f<=r[1];x.setDate(x.getDate()+1),f=x.toLocaleDateString('sv'))if(x.getDay()&&!ing[f])sin.push(f);
  const dias=Object.entries(ing).filter(([f,m])=>m>0&&new Date(f+'T12:00').getDay()).sort((a,b)=>b[1]-a[1]),fmt=l=>l.map(([f,m])=>f+' ('+rd(m)+')').join(', ')||'sin datos';
  const acum={};let s=0;[...new Set([...Object.keys(ing),...Object.keys(gas)])].sort().forEach(f=>acum[f]=s+=(ing[f]||0)-(gas[f]||0));
  const evo=el('div');Object.entries(acum).forEach(([f,m])=>evo.append(el('div','',f+': '+rd(m))));
  cu.replaceChildren(el('p','','Ingresos: '+rd(ti)),el('p','','Gastos en materiales: '+rd(tg)),el('p','','Balance: '+rd(ti-tg)),
    el('p','','Mejores días: '+fmt(dias.slice(0,3))),el('p','','Días más bajos: '+fmt(dias.slice(-3).reverse())),el('p','',`Días sin ingresos (sin domingos): ${sin.length}. ${sin.slice(-10).join(', ')}`),
    barras('Ingresos por día',ing),barras('Gastos',gas),barras('Ingresos y gastos',{Ingresos:ti,Gastos:tg}),el('h2','','Evolución del balance'),evo,el('h2','','Compras'),
    ...C().filter(x=>en(x.fecha,r)).map(c=>caja('fila',el('span','',`${c.fecha} · ${c.items.map(i=>i.cant+' x '+i.nombre).join(', ')} · ${rd(c.total)}`),dos('Borrar',()=>{d.compras=C().filter(y=>y!==c);guardar();cuentas()}))));
}
const enCajas=()=>{let b;for(const n of [...cu.children]){if(!b||n.tagName==='P'||n.tagName==='H2'||n.querySelector(':scope>h2')){b=el('div','caja');cu.append(b)}b.append(n)}};
const base_c=cuentas;cuentas=()=>{base_c();enCajas()};
const vistas={ranking,rewind,album:galeria,inventario,cuentas},render=()=>vistas[yo()]&&vistas[yo()]();
addEventListener('hashchange',render);addEventListener('popstate',render);
const antes=pintar;pintar=()=>{antes();render()};
render();
})();
