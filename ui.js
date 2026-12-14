'use strict';
const $=s=>document.querySelector(s), form=$('#booking'), field=n=>form.elements.namedItem(n);
const key='agenda-quadra-v1';
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const fmt=d=>d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(0,4);
let bookings=[], selected=today(), editing=null, unreadable=false;
function msg(s,error=false){const e=$('#msg');e.textContent=s;e.className=error?'error':''}
try {const old=localStorage.getItem(key);if(old)bookings=Core.importBackup(JSON.parse(old))}
catch {unreadable=true;msg('Não consegui ler o armazenamento local. Importe um backup para restaurar ou tente outro navegador.',true)}
function save(rows,restore=false){if(unreadable&&!restore)throw Error('Restaure um backup antes de sobrescrever os dados locais.');localStorage.setItem(key,JSON.stringify({version:1,bookings:rows}));bookings=rows;unreadable=false}
function elem(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
function reset(){editing=null;form.reset();field('day').value=selected;field('start').value='18:00';field('end').value='19:00';$('#formTitle').textContent='Nova reserva';$('#reset').hidden=true}
function show(){
 const start=Core.monday(selected), days=$('#days');days.replaceChildren();
 $('#range').textContent=fmt(start)+' a '+fmt(Core.addDays(start,6));
 ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].forEach((n,i)=>{const d=Core.addDays(start,i), btn=elem('button',n+' '+d.slice(8));btn.type='button';btn.setAttribute('aria-pressed',String(d===selected));btn.onclick=()=>jump(d);days.append(btn)});
 const rows=bookings.filter(r=>r.day===selected).sort((a,b)=>a.start.localeCompare(b.start)||a.court.localeCompare(b.court));
 $('#summary').textContent=fmt(selected)+' · '+rows.filter(r=>r.status!=='Cancelado').length+' reserva(s) ativa(s)';
 const list=$('#list');list.replaceChildren();
 if(!rows.length)list.append(elem('p','Nenhum horário registrado neste dia.'));
 for(const r of rows){const article=elem('article',''),desc=elem('div',''),edit=elem('button','Editar');desc.append(elem('h3',r.start+'–'+r.end+' · '+r.group),elem('small',r.court+' · '+r.status));edit.onclick=()=>{editing=r.id;for(const name of ['day','group','start','end','court','status'])field(name).value=r[name];$('#formTitle').textContent='Editar reserva';$('#reset').hidden=false;field('group').focus()};article.append(desc,edit);list.append(article)}
}
function jump(d){selected=d;if(!editing)field('day').value=d;show()}
form.onsubmit=e=>{e.preventDefault();try{const values=Object.fromEntries(new FormData(form));const id=editing??('r-'+Date.now()+'-'+Math.random().toString(36).slice(2));const row=Core.check({...values,id},bookings);save([...bookings.filter(o=>o.id!==id),row]);selected=row.day;reset();show();msg('Reserva salva.')}catch(err){msg(err.message,true)}};
$('#reset').onclick=()=>{reset();msg('Edição descartada.')};
$('#prev').onclick=()=>jump(Core.addDays(selected,-7));$('#next').onclick=()=>jump(Core.addDays(selected,7));$('#today').onclick=()=>jump(today());
$('#export').onclick=()=>{if(unreadable){msg('O armazenamento local não pôde ser lido.',true);return}const b=new Blob([JSON.stringify({version:1,bookings},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='agenda-quadra-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#restore').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>5*1024*1024)throw Error('Arquivo muito grande.');const rows=Core.importBackup(JSON.parse(await f.text()));if(!confirm('Substituir as reservas locais por '+rows.length+' reservas do backup?'))return;save(rows,true);reset();show();msg('Backup importado.')}catch(err){msg('Não foi possível importar: '+err.message,true)}};
reset();show();
