(()=>{
function hoja(file,texto){
  document.getElementById('hoja')?.remove();
  const h=document.createElement('div');h.id='hoja';
  const b=(t,f)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=f;h.append(x)};
  if(navigator.canShare&&navigator.canShare({files:[file]}))b('Compartir o guardar',async()=>{try{await navigator.share(texto?{files:[file],text:texto}:{files:[file]});h.remove()}catch(e){}});
  b('Descargar',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove()});
  b('Cerrar',()=>h.remove());document.body.append(h);
}
let partes=[],citas=[];
window.esWeb=true;
window.Android={
  compartir(b64,texto){const n=atob(b64),u=new Uint8Array(n.length);for(let i=0;i<n.length;i++)u[i]=n.charCodeAt(i);hoja(new File([u],'rochx.png',{type:'image/png'}),texto)},
  abrirRespaldo(){partes=[];return true},
  escribir(p){partes.push(p)},
  cerrarRespaldo(){hoja(new File(partes,'respaldo-rochx-'+new Date().toLocaleDateString('sv')+'.json',{type:'application/json'}));return true},
  agenda(j){citas=JSON.parse(j)}
};
const z=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,''),txt=t=>t.replace(/[\\;,]/g,'\\$&');
addEventListener('load',()=>{
  const v=document.getElementById('v-agendar');if(!v)return;
  const b=document.createElement('button');b.type='button';b.textContent='Pasar citas al Calendario del iPhone';
  b.onclick=()=>{
    const futuras=citas.filter(c=>new Date(c.f+'T'+c.h)>new Date());
    if(!futuras.length)return b.textContent='No hay citas próximas';
    const ev=futuras.flatMap(c=>{const ini=new Date(c.f+'T'+c.h),av=new Date(c.f+'T20:00');av.setDate(av.getDate()-1);
      return['BEGIN:VEVENT',`UID:rochx-${c.f}-${c.h.replace(':','')}@rochx`,'DTSTAMP:'+z(new Date()),'DTSTART:'+z(ini),'DTEND:'+z(new Date(+ini+36e5)),'SUMMARY:'+txt(c.n+' · '+c.t),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+txt(c.n+' · '+c.t),'TRIGGER;VALUE=DATE-TIME:'+z(av),'END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+txt(c.n),'TRIGGER:PT0M','END:VALARM','END:VEVENT']});
    hoja(new File([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rochx//ES',...ev,'END:VCALENDAR'].join('\r\n')],'citas-rochx.ics',{type:'text/calendar'}));
  };
  v.append(b);
});
navigator.storage?.persist?.();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
})();
