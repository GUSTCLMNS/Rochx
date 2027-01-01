(()=>{
const btn=(t,f,cls)=>{const b=el('button',cls,t);b.type='button';b.onclick=f;return b},caja=(cls,...n)=>{const e=el('div',cls);e.append(...n);return e};
const wa=(t,c,m)=>{const l=el('a','wa',t);l.href=`https://wa.me/${c.tel}?text=${encodeURIComponent(m)}`;return l};
const h12=h=>{const[a,m]=h.split(':').map(Number);return`${a%12||12}:${String(m).padStart(2,'0')} ${a<12?'a. m.':'p. m.'}`};
const dia=f=>new Date(f+'T12:00').toLocaleDateString('es-DO',{weekday:'long',day:'numeric',month:'long'});
const A=()=>(d.citas=d.citas||[]),de=id=>d.c.find(c=>c.id===id);
/* Menú radial */
const velo=caja('');velo.id='velo';velo.hidden=true;
const casa=btn('',()=>{const t=Date.now();if(t-toque<400){toque=0;velo.hidden=true;location.hash='inicio';return}toque=t;velo.hidden=!velo.hidden});let toque=0;casa.id='casa';casa.setAttribute('aria-label','Menú');
casa.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>';
const cal=btn('',()=>location.hash='agendar');cal.setAttribute('aria-label','Agendar');
cal.innerHTML='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
[...document.querySelectorAll('.menu button'),cal].forEach((b,i)=>{b.style.setProperty('--a',180+i*30+'deg');velo.append(b)});
velo.onclick=()=>velo.hidden=true;document.body.append(velo,casa);
$('v-inicio').querySelector('button').remove();
/* Agenda */
const v=el('section','vista');v.id='v-agendar';document.querySelector('main').append(v);
const form=el('form');form.innerHTML='<div class="elige"><label>Clienta<select name="cid" required></select></label><button type="button" name="mas" aria-label="Agendar clienta nueva">+</button></div><div class="nueva" hidden><label>Nombre de la clienta nueva<input name="nom" maxlength="40"></label><label>WhatsApp (opcional)<input name="cel" type="tel" placeholder="809 000 0000"></label></div><label>Día<input name="fecha" type="date" required></label><label>Hora<input name="hora" type="time" required></label><label>Servicios por realizarse<input name="serv" required maxlength="80"></label><button class="lleno">Agendar cita</button><p class="aviso"></p>';
const F=form.elements,zona=form.querySelector('.nueva');
const modo=si=>{zona.hidden=!si;F.cid.disabled=si;F.nom.required=si;F.mas.textContent=si?'×':'+';F.mas.setAttribute('aria-label',si?'Elegir clienta existente':'Agendar clienta nueva')};
F.mas.onclick=()=>{modo(zona.hidden);if(!zona.hidden)F.nom.focus()};
const msg=form.querySelector('p'),lista=el('div'),libre=el('form');
libre.innerHTML='<b>Horarios de cada día (separa con comas; vacío = cerrado)</b><label>Lunes<input name="h1"></label><label>Martes<input name="h2"></label><label>Miércoles<input name="h3"></label><label>Jueves<input name="h4"></label><label>Viernes<input name="h5"></label><label>Sábado<input name="h6"></label><button type="button" name="guardarH">Guardar horarios</button><label>Desde el día<input name="desde" type="date"></label><button class="lleno">Compartir espacios disponibles</button><p class="aviso"></p>';
const L=libre.elements,DIAS=[1,2,3,4,5,6];
const limpiar=t=>t.split(',').map(h=>h.trim()).filter(Boolean).map(h=>tarde(h.padStart(5,'0'))).sort();
const valida=h=>/^([01]\d|2[0-3]):[0-5]\d$/.test(h);
const VIEJO='09:00, 11:00, 13:00, 15:00, 17:00',FIJO='09:00, 11:00, 14:00, 16:00, 18:00';
const horario=n=>{const h=(d.horarios||{})[n]??d.horas;return h===undefined||h===null||h===VIEJO||(h===''&&!d.horarios)?FIJO:h};
const guardarHorarios=()=>{const o={};for(const n of DIAS){const l=L['h'+n].value.split(',').filter(t=>t.trim()).map(de12);if(!l.every(valida))return false;o[n]=l.sort().join(', ')}d.horarios=o;guardar();return true};
const MAL='Escribe las horas así: 9, 11, 1, 3:30.';
const regla=n=>n>12?n:(n===12||n<=7)?(n%12)+12:n;
const de12=t=>{const m=t.toLowerCase().replace(/[\s.]/g,'').match(/^(\d{1,2})(?::([0-5]\d))?([ap]m)?$/);if(!m||m[1]<1||m[1]>23||(m[3]&&m[1]>12))return'';
  const n=Number(m[1]),h=m[3]?n%12+(m[3]==='pm'?12:0):regla(n);return String(h).padStart(2,'0')+':'+(m[2]||'00')};
const corta=h=>{const[n,m]=h.split(':'),c=(n%12||12)+':'+m;return de12(c)===h?c:h12(h)};
const tarde=h=>h<'07:00'?String(Number(h.slice(0,2))+12)+h.slice(2):h;
L.guardarH.onclick=()=>libre.querySelector('p').textContent=guardarHorarios()?'Horarios guardados.':MAL;
v.append(el('h2','','Agendar'),form,el('h2','','Citas'),lista,el('h2','','Espacios disponibles'),libre);
const avisos=()=>window.Android&&Android.agenda&&Android.agenda(JSON.stringify(A().filter(x=>!x.estado&&de(x.cid)).map(x=>({f:x.fecha,h:x.hora,t:h12(x.hora),n:de(x.cid).nombre}))));
const aCalendario=x=>{const c=de(x.cid),ini=new Date(x.fecha+'T'+x.hora),titulo=`Cita: ${c.nombre}`;x.cal=1;guardar();
  if(window.Android&&Android.calendario){Android.calendario(titulo,x.serv,String(+ini));return}
  const z=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,''),t=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\n/g,' '),av=new Date(x.fecha+'T20:00');av.setDate(av.getDate()-1);
  const al=q=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+t(titulo),q,'END:VALARM'];
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Agenda//ES','BEGIN:VEVENT',`UID:cita-${x.id}-${+ini}@agenda`,'DTSTAMP:'+z(new Date()),'DTSTART:'+z(ini),'DTEND:'+z(new Date(+ini+36e5)),'SUMMARY:'+t(titulo),'DESCRIPTION:'+t(x.serv),...al('TRIGGER;VALUE=DATE-TIME:'+z(av)),...al('TRIGGER:PT0M'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const file=new File([ics],`cita-${x.fecha}-${x.hora.replace(':','')}.ics`,{type:'text/calendar'});
  if(window.hoja)hoja(file);else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click()}};
const cambio=()=>{guardar();avisos();agenda()};
function agenda(){
  const sel=F.cid.value;F.cid.replaceChildren(...d.c.map(c=>new Option(c.nombre,c.id)));if(sel)F.cid.value=sel;
  if(!libre.contains(document.activeElement))for(const n of DIAS)L['h'+n].value=limpiar(horario(n)).map(corta).join(', ');
  const ahora=new Date(),lim=new Date(Date.now()-30*864e5).toLocaleDateString('sv');
  lista.replaceChildren(...A().filter(x=>de(x.cid)&&x.fecha>=lim).sort((p,q)=>(p.fecha+p.hora).localeCompare(q.fecha+q.hora)).map(x=>{
    const c=de(x.cid),paso=new Date(x.fecha+'T'+x.hora)<ahora,e=caja('caja',el('b','',`${c.nombre} · ${h12(x.hora)}`),el('div','',`${dia(x.fecha)} · ${x.serv}`));
    if(x.estado==='vino')e.append(el('div','','Asistió'));
    else if(x.estado==='falto')e.append(el('div','','Faltó'),wa('Avisar que perdió su cita',c,`Hola ${c.nombre}, perdiste tu cita en Rochx Nails Studio del ${dia(x.fecha)} a las ${h12(x.hora)}. Escríbenos para darte un nuevo horario.`));
    else{if(!paso)e.append(wa('Mandar recordatorio',c,`Hola ${c.nombre}, te recordamos tu cita en Rochx Nails Studio el ${dia(x.fecha)} a las ${h12(x.hora)} para ${x.serv}. ¡Te esperamos!`));
      else e.append(btn('Sí asistió',()=>{x.estado='vino';cambio()}),btn('No asistió',()=>{x.estado='falto';cambio()}))}
    const q=btn('Borrar cita',()=>{if(q.textContent!=='Toca otra vez')return q.textContent='Toca otra vez';d.citas=A().filter(y=>y!==x);cambio()},'link');if(!x.estado&&!paso)e.append(btn(x.cal?'Volver a añadir al calendario':'Añadir al calendario',()=>{aCalendario(x);agenda()}));e.append(q);if(!x.estado)e.dataset.t=x.fecha+'T'+x.hora;return e}));
}
form.onsubmit=e=>{e.preventDefault();const f=F.fecha.value,h=F.hora.value;
  const nueva=!zona.hidden,nom=F.nom.value.trim();let cid=Number(F.cid.value);
  if(nueva?!nom:!de(cid))return msg.textContent=nueva?'Escribe el nombre.':'Toca + para agendar una clienta nueva.';
  if(!new Date(f+'T12:00').getDay())return msg.textContent='Los domingos no se trabaja.';
  if(A().some(x=>x.fecha===f&&x.hora===h&&x.estado!=='falto'))return msg.textContent='Ya hay una cita a esa hora.';
  if(nueva){
    let tel=F.cel.value.replace(/\D/g,'');if(tel.length===10&&/^8[024]9/.test(tel))tel='1'+tel;
    const ya=d.c.find(c=>c.nombre.toLowerCase()===nom.toLowerCase()&&c.tel===tel);
    cid=ya?ya.id:Date.now();if(!ya)d.c.push({id:cid,nombre:nom,tel,n:0});
  }
  A().push({id:Date.now()+1,cid,fecha:f,hora:h,serv:F.serv.value.trim(),estado:''});msg.textContent='Cita guardada.';F.serv.value=F.hora.value=F.nom.value=F.cel.value='';modo(false);guardar();pintar();cambio();F.cid.value=cid;aCalendario(A()[A().length-1]);agenda()};
libre.onsubmit=async e=>{e.preventDefault();const aviso=libre.querySelector('p');
  if(!guardarHorarios())return aviso.textContent=MAL;
  if(!DIAS.some(n=>horario(n)))return aviso.textContent='Pon al menos un día con horarios.';
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d');
  g.fillStyle='#F7F1E7';g.fillRect(0,0,1080,1920);g.fillStyle='#FFFDF9';g.fillRect(50,50,980,1820);g.strokeStyle='#B8913F';g.lineWidth=4;g.strokeRect(50,50,980,1820);
  const lg=$('logo');g.drawImage(lg,190,90,700,700*lg.naturalHeight/lg.naturalWidth);g.textAlign='center';g.fillStyle='#17130F';g.font='italic 500 58px "Playfair Display",serif';g.fillText('Espacios disponibles',540,380);
  const x=new Date((L.desde.value||hoy())+'T12:00');let y=480,n=0;
  while(n<6){const f=x.toLocaleDateString('sv'),horas=x.getDay()?limpiar(horario(x.getDay())):[];if(horas.length){
      const tomadas=new Set();
      A().filter(c=>c.fecha===f&&c.estado!=='falto'&&de(c.cid)).forEach(c=>{const libre_=(h,i)=>!tomadas.has(i);
        let i=horas.findIndex((h,i)=>h===c.hora&&libre_(h,i));if(i<0)i=horas.findIndex((h,i)=>h.slice(0,2)===c.hora.slice(0,2)&&libre_(h,i));if(i>=0)tomadas.add(i)});
      const ver=horas.map((h,i)=>[h,tomadas.has(i)]).filter(([h,o])=>o||new Date(f+'T'+h)>new Date());
      g.fillStyle='#8F6B25';g.font='600 40px Montserrat,sans-serif';g.fillText(dia(f),540,y);g.font='500 32px Montserrat,sans-serif';
      if(!ver.length){g.fillStyle='#17130F';g.fillText('Sin espacios',540,y+60)}
      ver.forEach(([h,o],i)=>{const s=h12(h),px=270+(i%3)*270,py=y+60+Math.floor(i/3)*46;g.fillStyle=o?'#d6323f':'#17130F';g.fillText(s,px,py);
        if(o){const m=g.measureText(s).width/2+6;g.beginPath();g.moveTo(px-m,py-11);g.lineTo(px+m,py-11);g.strokeStyle='#d6323f';g.lineWidth=5;g.stroke()}});
      y+=120+Math.max(1,Math.ceil(ver.length/3))*46;n++}x.setDate(x.getDate()+1);if(y>1700)break}
  if(!window.Android)return aviso.textContent='Solo disponible en la app.';
  Android.compartir(cv.toDataURL('image/png').split(',')[1],'Espacios disponibles en Rochx Nails Studio','');
};
const render=()=>{velo.hidden=true;if(location.hash==='#agendar')agenda()};
window.avisos=avisos;
addEventListener('hashchange',render);addEventListener('popstate',render);avisos();render();
})();
