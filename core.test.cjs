const assert=require('node:assert/strict'), {test}=require('node:test'), c=require('./core.js');
const r={id:'r1',day:'2026-12-18',court:'Quadra 1',group:'Grupo exemplo',status:'Agendado',start:'18:00',end:'19:00'};
test('semana começa na segunda e cruza o ano',()=>{assert.equal(c.monday('2026-12-20'),'2026-12-14');assert.equal(c.addDays('2026-12-31',1),'2027-01-01')});
test('bloqueia sobreposição, mas aceita horário vizinho e outra quadra',()=>{assert.throws(()=>c.check({...r,id:'r2',start:'18:30'},[r]),/Já existe/);assert.doesNotThrow(()=>c.check({...r,id:'r2',start:'19:00',end:'20:00'},[r]));assert.doesNotThrow(()=>c.check({...r,id:'r3',court:'Quadra 2'},[r]))});
test('cancelar libera, editar não cria conflito consigo',()=>{assert.doesNotThrow(()=>c.check({...r,id:'r2'},[{...r,status:'Cancelado'}]));assert.doesNotThrow(()=>c.check({...r,group:'Outro'},[r]))});
test('não aceita datas, horários, status ou faixa inválidos',()=>{for(const patch of [{day:'2026-02-30'},{start:'25:00'},{end:'17:59'},{status:'X'}])assert.throws(()=>c.check({...r,...patch}))});
test('importa o backup válido e recusa duplicatas e versão desconhecida',()=>{assert.deepEqual(c.importBackup({version:1,bookings:[r]}),[r]);assert.throws(()=>c.importBackup({version:1,bookings:[r,r]}),/duplicadas/);assert.throws(()=>c.importBackup({version:2,bookings:[]}))});
test('backup também recusa choque entre registros',()=>assert.throws(()=>c.importBackup({version:1,bookings:[r,{...r,id:'r2'}]}),/Já existe/));
