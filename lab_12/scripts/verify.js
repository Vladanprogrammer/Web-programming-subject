// Інтеграційний тест для навчального набору. Запуск з кореня проєкту.
require('dotenv').config({ quiet:true });
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const m=require('mongoose');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const data=require('../data/sensors.json');
const port=Number(process.env.TEST_PORT||34112);
const base='http://127.0.0.1:'+port;
const dbName=process.env.MONGODB_DB||'acoustic_guard';
const rows={};
let child,temp,col;
const name='Demo-'+randomUUID().slice(0,8);
async function boot(){
 child=spawn(process.execPath,['src/server.js'],{cwd:path.resolve(__dirname,'..'),env:{...process.env,HOST:'127.0.0.1',PORT:String(port),SEED_ON_START:'false'}});
 await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('start')),18000);
   child.stdout.on('data',s=>{if(s.toString().includes('HTTP port '+port)){clearTimeout(timer);resolve()}});
   child.once('exit',()=>{clearTimeout(timer);reject(Error('server exited'))});
 });
}
async function stop(){
 if(child && child.exitCode===null && !child.signalCode){const finished=once(child,'exit');child.kill('SIGTERM');await finished}
}
async function call(key,url,status=200,method='GET',body){
 const endpoint=url.startsWith('!')?url.slice(1):'/api/sensors'+url;
 const r=await fetch(base+endpoint,{method,headers:{'content-type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)});
 const raw=await r.text(), result=raw?JSON.parse(raw):null;
 rows[key]={method,endpoint,status:r.status,body,result};
 console.log(key,r.status);
 assert.equal(r.status,status,key);return result;
}
async function verify(){
 await m.connect(process.env.MONGODB_URI,{dbName,serverSelectionTimeoutMS:10000});
 col=m.connection.db.collection('sensors');
 const docs=await col.find({}).sort({name:1}).limit(31).toArray();
 assert.equal(docs.length,30);
 for(const [i,d] of data.entries())for(const k of Object.keys(d))if(k!=='createdAt')assert.equal(docs[i][k],d[k]);
 const indexes=(await col.indexes()).map(x=>x.name);
 const plans=[];
 for (const hint of [null,{location:1},{$natural:1}]){
   const q=col.find({location:'Львів'});
   if(hint)q.hint(hint);
   const r=await q.explain('executionStats');
   const {totalDocsExamined,totalKeysExamined,nReturned}=r.executionStats;
   const stages=[...JSON.stringify(r.queryPlanner.winningPlan).matchAll(/"stage":"([^"]+)"/g)].map(x=>x[1]);
   plans.push({hint,stages,totalDocsExamined,totalKeysExamined,nReturned});
 }
 await boot();
 await call('root','!/');
 assert.equal((await call('health','!/health')).database,'connected');
 const demo={name,location:'Львів',district:'Центральний',status:'active',batteryLevel:50,noiseLevel:45,isOnline:true};
 const created=await call('create','',201,'POST',demo);
 temp=created._id;assert.equal(created.name,name);
 await stop();await boot();
 const id='/'+temp;
 assert.deepEqual(await call('restart',id),created);
 assert.equal((await call('update',id,200,'PUT',{batteryLevel:75})).batteryLevel,75);
 assert.equal((await call('patch',id,200,'PATCH',{isOnline:false})).isOnline,false);
 await call('invalidUpdate',id,400,'PATCH',{noiseLevel:-1});
 assert.equal((await call('delete',id,204,'DELETE')),null);
 await call('after',id,404);await call('repeat',id,404,'DELETE');
 temp=undefined;
 await call('badId','/123',400);
 await call('badBattery','',400,'POST',{...demo,batteryLevel:101});
 await call('badType','',400,'POST',{...demo,batteryLevel:'50'});
 await call('invalidPage','?page=0',400);
 await call('invalidRange','/search?minBattery=90&maxBattery=10',400);
 await call('invalidLimit','/statistics/top-noise?limit=101',400);
 for(const [k,u,n] of [['all','',30],['active','?status=active',15],['lviv','?location=Львів',6],['battery','?minBattery=20&maxBattery=80',15],['term','?search=Sensor',30],['online','?isOnline=true',15],['combo','?status=active&location=Львів',3]]){
   assert.equal((await call(k,u)).length,n);
 }
 for(const [field,order] of [['batteryLevel','asc'],['noiseLevel','desc']]){
  const x=await call(field,'?sort='+field+'&order='+order);
  assert.deepEqual(x.map(v=>v[field]),data.map(v=>v[field]).sort((a,b)=>order==='asc'?a-b:b-a))
 }
 const page=await call('page','?page=2&limit=10');
 assert.equal(page.data.length,10);assert.equal(page.pagination.total,30);
 const query='/search?location=Львів&minNoise=40&page=1&limit=5';
 const found=await call('search',query);
 assert.equal(found.data.length,5);assert.equal(found.pagination.total,5);
 assert(found.data.every(v=>v.location==='Львів'&&v.noiseLevel>=40));
 assert.equal((await call('empty','/search?search=missing123')).pagination.total,0);
 const stat='/statistics/';
 const summary=await call('summary',stat+'summary');
 assert.deepEqual(summary,{total:30,active:15,inactive:10,lowBattery:5,avgBattery:56.5,avgNoise:62,maxNoise:94});
 assert.deepEqual(await call('alias','/statistics'),summary);
 const cities=await call('cities',stat+'by-location');
 assert.equal(cities.length,5);assert(cities.every(x=>x.total===6));
 assert.deepEqual((await call('status',stat+'by-status')).map(x=>x.total),[15,10,5]);
 const low=await call('low',stat+'low-battery');
 assert.equal(low.length,5);assert(low.every(x=>x.isCritical && x.batteryLevel<20));
 const high=await call('top',stat+'top-noise?limit=5');
 assert.equal(high[0].name,'Sensor-030');assert.equal(high.length,5);
 assert.equal(await col.countDocuments({}),30);
 const direct=docs.map(({_id,name,district,location,status,batteryLevel,noiseLevel,isOnline,createdAt,updatedAt})=>({_id,name,district,location,status,batteryLevel,noiseLevel,isOnline,createdAt,updatedAt}));
 console.log('PASS',Object.keys(rows).length,plans);
 if(process.argv.includes('--save'))fs.writeFileSync('results.json',JSON.stringify({rows,docs:direct,indexes,plans},null,2));
}
verify().catch(e=>{console.error('Verification failed',e.name,e.code,e.stack?.split('\n').find(t=>t.includes('verify.js:')));process.exitCode=1}).finally(async()=>{
 await stop();
 if(temp && col)await col.deleteOne({_id:new m.Types.ObjectId(temp),name});
 await m.disconnect();
});

