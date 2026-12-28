
const hoy=()=>new Date().toLocaleDateString('sv'), rd=n=>'RD$ '+n.toLocaleString('en-US');
const db=new Promise((ok,no)=>{const r=indexedDB.open('rochx',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=no});
async function tx(modo,f){const t=(await db).transaction('f',modo),q=f(t.objectStore('f'));return new Promise((ok,no)=>{t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=no})}
const leer=id=>tx('readonly',s=>s.get(id));
async function guardarFoto(file){
  const b=await createImageBitmap(file),k=Math.min(1,1000/Math.max(b.width,b.height)),v=document.createElement('canvas');
  v.width=b.width*k;v.height=b.height*k;v.getContext('2d').drawImage(b,0,0,v.width,v.height);
  const id='f'+Date.now()+Math.random().toString(36).slice(2,7);
  await tx('readwrite',s=>s.put(v.toDataURL('image/jpeg',.75),id));return id;
}
function img(id,cls){const i=el('img',cls);i.alt='Foto';leer(id).then(u=>{if(u)i.src=u});return i}
const delAno=(c,a)=>(c.v||[]).filter(v=>v.fecha.startsWith(a)), debe=v=>v.pagado===false?(v.pend??v.monto):0, total=l=>l.reduce((s,v)=>s+v.monto-debe(v),0);
let ano=hoy().slice(0,4);
const base=pintar;
pintar=function(){
  base();const c=actual();
  $('perfil').hidden=!c;
  $('avatar').replaceChildren(...(c&&c.foto?[img(c.foto,'redonda')]:[]));
  [...$('lista').children].forEach((b,i)=>{const x=d.c[i];if(x.foto)b.querySelector('span').replaceChildren(img(x.foto,'redonda'))});
  const anos=[...new Set([hoy().slice(0,4),...d.c.flatMap(x=>(x.v||[]).map(v=>v.fecha.slice(0,4)))])].sort().reverse();
  $('ano').replaceChildren(...anos.map(a=>new Option(a,a,false,a===ano)));
  $('ranking').replaceChildren(...d.c.map(x=>[x.nombre,total(delAno(x,ano))]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>{const li=el('li');li.append(el('b','',x[0]),el('span','',rd(x[1])));return li}));
  if(!c)return;
  $('historial').replaceChildren(...delAno(c,ano).sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(v=>{
    const e=el('div','visita'),g=el('div','fotos'),q=el('button','link','Borrar visita');
    g.append(...v.fotos.map(f=>img(f)));
    q.onclick=()=>{if(q.textContent!=='Toca otra vez para borrar')return q.textContent='Toca otra vez para borrar';c.v=c.v.filter(y=>y!==v);guardar();pintar()};
    e.append(el('b','',v.serv),el('div','',`${v.fecha} · ${rd(v.monto)}${debe(v)?' · Pendiente: '+rd(debe(v)):''}`),g,q);
    if(v.pagado===false){const p=el('button','','Marcar como pagado');p.onclick=()=>{v.pagado=true;v.pend=0;guardar();pintar()};
      const m=el('input');m.type='number';m.min=0;m.value=debe(v);m.setAttribute('aria-label','Monto pendiente');
      m.onchange=()=>{v.pend=Math.max(0,Math.min(v.monto,Number(m.value)||0));v.pagado=!v.pend;guardar();pintar()};e.append(el('small','','Editar monto pendiente'),m,p)}return e}));
};
$('ano').onchange=e=>{ano=e.target.value;pintar()};
$('fotoP').onchange=async e=>{const c=actual(),f=e.target.files[0];if(!c||!f)return;try{c.foto=await guardarFoto(f);guardar();pintar()}catch(x){$('estadoV').textContent='No se pudo guardar la foto.'}e.target.value=''};
$('visita').onsubmit=async e=>{
  e.preventDefault();const c=actual(),b=$('guardarV');if(!c||b.disabled)return;b.disabled=true;
  try{
    const serv=$('vs').value.trim(),monto=Number($('vm').value),fecha=$('vf').value||hoy(),sello=$('vx').checked,fotos=[];
    if(!serv||!(monto>=0))return;
    for(const f of $('vi').files)fotos.push(await guardarFoto(f));
    (c.v=c.v||[]).push({id:Date.now(),fecha,serv,monto,fotos,pagado:$('vp').checked,pend:$('vp').checked?0:Math.min(monto,Number($('vpm').value)||monto)});$('pl').hidden=true;
    if(sello)c.n=Math.min(10,c.n+1);
    ano=fecha.slice(0,4);guardar();e.target.reset();pintar();$('estadoV').textContent='Visita guardada.';
  }catch(x){$('estadoV').textContent='No se pudo guardar. Revisa las fotos.'}finally{b.disabled=false}
};
$('rewind').onclick=async()=>{
  const c=actual(),l=c?delAno(c,ano):[];
  if(!l.length)return $('estadoV').textContent='No hay visitas en ese año.';
  const veces={};l.forEach(v=>veces[v.serv]=(veces[v.serv]||0)+1);
  const fav=Object.keys(veces).sort((a,b)=>veces[b]-veces[a])[0];
  const fotos=l.flatMap(v=>v.fotos).slice(-6);
  const v=document.createElement('canvas');v.width=1080;v.height=1920;const g=v.getContext('2d');
  g.fillStyle='#F7F1E7';g.fillRect(0,0,1080,1920);const lg=$('logo');g.drawImage(lg,190,70,700,700*lg.naturalHeight/lg.naturalWidth);
  g.textAlign='center';g.fillStyle='#17130F';g.font='110px Allura,cursive';g.fillText(c.nombre,540,370,960);
  g.font='italic 500 52px "Playfair Display",serif';g.fillText('Tu '+ano+' en uñas',540,460);
  g.fillStyle='#8F6B25';g.font='500 36px Montserrat,sans-serif';g.fillText(`Visitas: ${l.length} · Tu favorito: ${fav}`,540,535,960);
  for(let i=0;i<fotos.length;i++){
    const m=new Image();m.src=await leer(fotos[i]);await m.decode();
    const k=Math.min(m.width,m.height);g.drawImage(m,(m.width-k)/2,(m.height-k)/2,k,k,80+(i%2)*470,600+Math.floor(i/2)*430,450,410);
  }
  Android.compartir(v.toDataURL('image/png').split(',')[1],`${c.nombre}, este fue tu ${ano} en Rochx Nails Studio.`,c.tel);
};
const ids=x=>x.c.flatMap(c=>[c.foto,...(c.v||[]).flatMap(v=>v.fotos),...(c.g||[]).map(g=>g.id)]).concat((x.p||[]).map(p=>p.foto)).filter(Boolean);
$('guardarR').onclick=async()=>{
  const msg=$('estadoR');msg.textContent='Guardando…';
  try{
    if(!Android.abrirRespaldo())throw 0;
    Android.escribir('{"c":'+JSON.stringify(d.c)+',"p":'+JSON.stringify(d.p||[])+',"compras":'+JSON.stringify(d.compras||[])+',"cart":'+JSON.stringify(d.cart||{})+',"citas":'+JSON.stringify(d.citas||[])+',"horas":'+JSON.stringify(d.horas||'')+',"horarios":'+JSON.stringify(d.horarios||null)+',"fotos":{');let coma='';
    for(const id of ids(d)){const u=await leer(id);if(u){Android.escribir(coma+JSON.stringify(id)+':'+JSON.stringify(u));coma=','}}
    Android.escribir('}}');if(!Android.cerrarRespaldo())throw 0;
    msg.textContent='Respaldo listo. Guárdalo en Archivos.';
  }catch(e){msg.textContent='No se pudo guardar el respaldo.'}
};
const bien=c=>c&&typeof c.id==='number'&&typeof c.nombre==='string'&&c.nombre&&/^\d*$/.test(c.tel)&&Number.isInteger(c.n)&&c.n>=0&&c.n<=10&&(c.v||[]).every(v=>/^\d{4}-\d\d-\d\d$/.test(v.fecha)&&typeof v.serv==='string'&&v.monto>=0&&typeof v.monto==='number'&&Array.isArray(v.fotos));
$('archivoR').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;$('confirmarR').hidden=true;
  try{const x=JSON.parse(await f.text());if(!Array.isArray(x.c)||!x.c.every(bien))throw 0;pendiente=x;
    $('confirmarR').hidden=false;$('confirmarR').textContent=`Reemplazar mis clientas por las ${x.c.length} del respaldo`;$('estadoR').textContent='Se borrarán las que tienes ahora.';
  }catch(x){$('estadoR').textContent='Ese archivo no es un respaldo válido.'}
};
$('confirmarR').onclick=async()=>{
  try{for(const [k,u] of Object.entries(pendiente.fotos||{}))await tx('readwrite',s=>s.put(u,k));
    d={c:pendiente.c,p:pendiente.p||[],compras:pendiente.compras||[],cart:pendiente.cart||{},citas:pendiente.citas||[],horas:pendiente.horas||'',horarios:pendiente.horarios||undefined,s:null};clave='';guardar();pintar();$('confirmarR').hidden=true;$('estadoR').textContent='Respaldo cargado.';
  }catch(e){$('estadoR').textContent='No se pudo cargar el respaldo.'}
};
pintar();
$('vp').onchange=()=>{$('pl').hidden=$('vp').checked;$('vpm').value=$('vm').value};
