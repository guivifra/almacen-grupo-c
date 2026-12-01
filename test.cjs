const assert=require('node:assert/strict');const fs=require('node:fs');const w=require('./docs/catalog.js');const items=w.parseCSV(fs.readFileSync(__dirname+'/docs/equipment.csv','utf8'));
assert.deepEqual(w.listAvailable(items,'student').map(x=>x.id),['KIT-01','KIT-05']);
assert.deepEqual(w.listAvailable(items,'teacher').map(x=>x.id),['KIT-01','KIT-02','KIT-05']);
assert.equal(w.loanDecision(items,'KIT-02','student').reason,'role_not_allowed');
for(const role of ['student','teacher'])for(const id of ['KIT-03','KIT-04','KIT-06'])assert.equal(w.loanDecision(items,id,role).eligible,false);
assert.equal(w.loanDecision(items,'MISSING','student').reason,'unknown_item');
for(const role of ['unknown',"admin' OR 1=1 --",'']){assert.throws(()=>w.listAvailable(items,role),/unknown_role/);assert.throws(()=>w.loanDecision(items,'MISSING',role),/unknown_role/);}
assert.equal(w.loanDecision(items,'KIT-01','student').eligible,true);
assert.throws(()=>w.parseCSV('id,label\na,b'),/CSV/);
console.log('PASS: dos llistats per rol, permisos, exclusions per estat, identificador desconegut, rols invàlids i validació CSV.');
