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
window.hoja=hoja;
navigator.storage?.persist?.();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
})();
