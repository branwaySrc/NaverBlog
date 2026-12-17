import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {calculate} from './calculate.mjs';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const day=process.argv[2],json=p=>JSON.parse(read(p,'utf8')),hash=b=>createHash('sha256').update(b).digest('hex');
const baseRaw=read('fixtures/baseline.json','utf8'),base=JSON.parse(baseRaw);
assert(/^\d{4}-\d\d-\d\d$/.test(day)&&new Date(day).toISOString().slice(0,10)===day&&day>=base.date,'invalid briefing date');
const raw=read('../DATA/'+day+'.json','utf8'),d=JSON.parse(raw);
assert(d.date===day && raw!==baseRaw,'candidate must be a separately collected daily briefing');
function check(v,s,path){
 if(s.type==='object'){
  assert(v&&typeof v==='object'&&!Array.isArray(v),path);
  for(const k of s.required||[]){assert(Object.hasOwn(v,k),path+'.'+k);check(v[k],s.properties[k],path+'.'+k)}
 }else if(s.type==='array'){
  assert(Array.isArray(v)&&v.length>=s.minItems&&v.length<=(s.maxItems??Infinity),path);
  v.forEach((x,i)=>check(x,s.items,path+'['+i+']'));
 }else if(s.type==='string'){
  assert(typeof v==='string'&&v.trim().length>=(s.minLength??0)&&(!s.pattern||new RegExp(s.pattern).test(v)),path)
 }
}
check(d,json('schema/briefing.schema.json'),'daily');
assert(d.headline.trim());
assert.deepEqual(Object.keys(d.sections),Object.keys(base.sections));
assert.deepEqual(d.overview,base.overview);
for(const rows of Object.values(d.audit.sources))for(const r of rows){
 const u=new URL(r.url);assert(u.protocol==='https:'&&!u.username&&!u.password&&r.asOf<=day&&new Date(r.asOf).toISOString().slice(0,10)===r.asOf)
}
const table=d.sections.volatility.blocks.find(b=>b.table).table;
assert(table.length===8);
for(const p of d.pairs){
 const bars=d.audit.bars[p.pair],v=calculate(p.pair,bars,day),row=table.find(r=>r[0]===p.pair);
 assert(row?.length===7&&Math.abs(Number(p.price)-bars.at(-1)[4])<1e-7,p.pair+' price');
 v.forEach((x,i)=>{const t=row[i+2].replace(/%$/,'');assert(/^\d+(\.\d+)?$/.test(t)&&Math.abs(Number(t)-x)<=0.500001*10**(-(t.split('.')[1]?.length||0)),p.pair+' volatility '+i)});
}
function build(date,mode){
 execFileSync(process.execPath,['build.mjs',mode,...(date?[date]:[])],{stdio:'inherit'});
 return read('dist/index.html','utf8')
}
assert.equal(hash(build(null,'--baseline')),'400ec27b1a237cddcd03195e0b28bad86536b5573ae91094b787258a08d9ac9c');
const html=build(day,'--expect');
for(const id of ['agenda','majors','fx1','fx5','fx20','themes','global','rates','volatility','positioning','sources'])assert(html.includes('id="'+id+'"'),id);
assert(!/NaN|undefined|Infinity|\{\{/.test(html));
console.log('PASS',day,hash(html));
