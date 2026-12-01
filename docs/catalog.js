(function(root){
'use strict';
function validateRole(role){if(!['student','teacher'].includes(role))throw new Error('unknown_role');}
function parseCSV(text){
 const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
 const rows=lines.map(line=>{const out=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){s+='"';i++;}else q=!q;}else if(c===','&&!q){out.push(s);s='';}else s+=c;}if(q)throw new Error('CSV inválido');out.push(s);return out;});
 const keys=['id','label','status','student_allowed','teacher_allowed'];if(rows[0].join(',')!==keys.join(','))throw new Error('Cabecera CSV inválida');
 const ids=new Set();return rows.slice(1).map(row=>{if(row.length!==5)throw new Error('Fila CSV inválida');const x=Object.fromEntries(keys.map((k,i)=>[k,row[i]]));if(!x.id||!x.label||ids.has(x.id)||!['available','checked_out','maintenance'].includes(x.status)||!['0','1'].includes(x.student_allowed)||!['0','1'].includes(x.teacher_allowed))throw new Error('Datos CSV inválidoes');ids.add(x.id);return x;});
}
function eligible(item,role){validateRole(role);return item.status==='available'&&String(item[role+'_allowed'])==='1';}
function listAvailable(items,role){validateRole(role);return items.filter(x=>eligible(x,role));}
function loanDecision(items,id,role){validateRole(role);const x=items.find(x=>x.id===id);if(!x)return {id,eligible:false,reason:'unknown_item'};if(x.status!=='available')return {id,eligible:false,reason:x.status};if(!eligible(x,role))return {id,eligible:false,reason:'role_not_allowed'};return {id,eligible:true,reason:'available_and_role_allowed'};}
const api={parseCSV,eligible,listAvailable,loanDecision};if(typeof module!=='undefined')module.exports=api;else root.Warehouse=api;
})(typeof window==='undefined'?globalThis:window);
