(()=>{
const main=document.querySelector('main'),logo=$('logo').closest('h1');
const vista=(id,...n)=>{const s=el('section','vista');s.id='v-'+id;s.append(...n);main.append(s);return s};
const titulo=t=>el('h2','',t);
const tarjeta=document.querySelector('.tarjeta'),rank=$('ano').previousElementSibling,clientas=$('lista').previousElementSibling,resp=$('guardarR').parentElement,respT=resp.previousElementSibling;
const entrar=el('button','lleno','Abrir menú');entrar.onclick=()=>ir('menu');
vista('inicio',logo,entrar);
const volver=el('button','','‹ Volver');volver.id='volver';volver.onclick=()=>history.back();main.prepend(volver);
const iconos={
clientes:['Clientes','<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>'],
rewind:['Rewind','<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="M8 6l2-3h4l2 3"/>'],
ranking:['Ranking','<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 14v4M8 21h8"/>'],
inventario:['Inventario','<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>'],
cuentas:['Cuentas','<path d="M4 21V11M10 21V4M16 21v-7M22 21H2"/>'],
config:['Configuración','<circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>']};
const menu=el('div','menu');
for(const [k,[n,p]] of Object.entries(iconos)){const b=el('button');b.setAttribute('aria-label',n);b.title=n;b.innerHTML='<svg viewBox="0 0 24 24">'+p+'</svg>';b.onclick=()=>ir(k);menu.append(b)}
vista('menu',menu);
vista('clientes',$('aviso'),clientas,$('lista'),$('nueva'),$('form'));
const split=el('div'),datos=el('details');split.id='split';datos.id='datos';
vista('perfil',split,tarjeta,$('acciones'),datos,$('perfil'));
vista('ranking',rank,$('ano'),$('ranking'));
const pronto=t=>el('p','aviso',t);
vista('rewind',titulo('Rewind'));
vista('inventario',titulo('Inventario'));
vista('cuentas',titulo('Cuentas'));
const firma=el('div','','CLMNS');firma.id='firma';
const ayuda=el('a','wa','Soporte por WhatsApp');ayuda.href='https://wa.me/18092189547?text=AYUDA';
vista('config',titulo('Apariencia'),$('tema'),respT,resp,$('archivoR'),titulo('Información'),el('p','','Versión 5.2'),ayuda,firma);
$('tema').style.margin='0';
function mostrar(){
  const k=location.hash.slice(1),v=$('v-'+k)||$('v-inicio');
  document.querySelectorAll('.vista').forEach(s=>s.classList.toggle('activa',s===v));
  volver.hidden=v.id==='v-inicio';scrollTo(0,0);
}
function ir(k){location.hash=k}
onhashchange=mostrar;mostrar();
$('nueva').textContent='+';$('nueva').setAttribute('aria-label','Agregar clienta');
datos.innerHTML='<summary>Información personal</summary><form><label>Nombre<input name="nombre" required maxlength="40"></label><label>WhatsApp<input name="tel" type="tel"></label><label>Notas<textarea name="notas" rows="3"></textarea></label><button class="lleno">Guardar datos</button></form>';
const fd=datos.querySelector('form'),campos=fd.elements;
let visto=null;
const antes=pintar;
pintar=function(){
  antes();const c=actual();if(!c)return;
  const l=c.v||[],izq=el('div'),der=el('div'),f=c.foto?img(c.foto):el('div','',c.nombre[0].toUpperCase());f.id='foto';izq.append(f);
  const pend=l.reduce((s,v)=>s+debe(v),0),ult=l.map(v=>v.fecha).sort().pop();
  der.append(el('b','',c.nombre),el('div','',c.tel||'Sin teléfono'),el('div','','Gastado: '+rd(total(l))),el('div','','Pendiente: '+rd(pend)),el('div','','Visitas: '+l.length),el('div','','Última: '+(ult||'ninguna')));
  split.replaceChildren(izq,der);
  if(visto!==c.id){visto=c.id;datos.open=false;campos.nombre.value=c.nombre;campos.tel.value=c.tel;campos.notas.value=c.notas||''}
};
fd.onsubmit=e=>{
  e.preventDefault();const c=actual(),n=campos.nombre.value.trim();if(!c||!n)return;
  let t=campos.tel.value.replace(/\D/g,'');if(t.length===10&&/^8[024]9/.test(t))t='1'+t;
  c.nombre=n;c.tel=t;c.notas=campos.notas.value;clave='';guardar();pintar();datos.open=false;
};
$('lista').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;e.stopPropagation();
  const c=d.c[[...$('lista').children].indexOf(b)],foto=b.querySelector('.anillo');
  const abrir=()=>{foto.style.viewTransitionName='';d.s=c.id;porBorrar=false;guardar();pintar();history.pushState(null,'','#perfil');mostrar();$('foto').style.viewTransitionName='foto'};
  if(!document.startViewTransition)return abrir();
  foto.style.viewTransitionName='foto';
  document.startViewTransition(abrir).finished.then(()=>$('foto').style.viewTransitionName='');
},true);
onpopstate=mostrar;
$('borrar').addEventListener('click',()=>{if(d.s===null)history.back()});
$('form').addEventListener('submit',()=>{if($('form').hidden)ir('perfil')});
pintar();
const sp=$('splash'),fin=()=>{sp.classList.add('fuera');setTimeout(()=>sp.remove(),600)};
let pct=0;const barra=sp.querySelector('#barra i'),num=sp.querySelector('#pct');
const reloj=setInterval(()=>{pct+=2;barra.style.width=pct+'%';num.textContent=pct+'%';if(pct>=100){clearInterval(reloj);setTimeout(fin,300)}},60);
})();
