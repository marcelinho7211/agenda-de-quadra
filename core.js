'use strict';
const Core=(()=>{
 const courts=['Quadra 1','Quadra 2'];
 const mins=s=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))throw Error('Horário inválido.');const [h,m]=s.split(':').map(Number);return h*60+m};
 function date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Data inválida.');const d=new Date(s+'T12:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)throw Error('Data inválida.');return d}
 function addDays(s,n){const d=date(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
 function monday(s){return addDays(s,-((date(s).getUTCDay()+6)%7))}
 function check(r,others=[]){
   if(!r||typeof r!=='object'||typeof r.id!=='string'||!r.id||r.id.length>100)throw Error('Identificador inválido.');
   date(r.day); if(!courts.includes(r.court))throw Error('Quadra inválida.');
   if(typeof r.group!=='string'||!r.group.trim()||r.group.length>80)throw Error('Informe um grupo de até 80 caracteres.');
   if(!['Agendado','Realizado','Cancelado'].includes(r.status))throw Error('Status inválido.');
   const a=mins(r.start),b=mins(r.end);if(a>=b)throw Error('O fim precisa ser depois do início, no mesmo dia.');
   if(r.status!=='Cancelado'&&others.some(o=>o.id!==r.id&&o.day===r.day&&o.court===r.court&&o.status!=='Cancelado'&&a<mins(o.end)&&mins(o.start)<b))throw Error('Já existe uma reserva nesse horário e nessa quadra.');
   return {id:r.id,day:r.day,court:r.court,group:r.group.trim(),status:r.status,start:r.start,end:r.end}
 }
 function importBackup(obj){if(!obj||obj.version!==1||!Array.isArray(obj.bookings)||obj.bookings.length>5000)throw Error('Backup incompatível.');const out=[],ids=new Set();for(const record of obj.bookings){const r=check(record,out);if(ids.has(r.id))throw Error('O backup contém reservas duplicadas.');ids.add(r.id);out.push(r)}return out}
 return {courts,addDays,monday,check,importBackup};
})();
if(typeof module!=='undefined')module.exports=Core;
