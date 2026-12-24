const http=require('http'),fs=require('fs');let db=null;const subs=[];
const parts=p=>p.split('/').filter(Boolean);
const get=p=>parts(p).reduce((o,k)=>o&&typeof o==='object'?o[k]??null:null,db);
function set(p,v){const k=parts(p);if(!db)db={};let o=db;while(k.length>1){const x=k.shift();if(typeof o[x]!=='object'||!o[x])o[x]={};o=o[x]}if(v===null)delete o[k[0]];else o[k[0]]=v;
for(const s of subs){setTimeout(()=>{if((p+'/').startsWith(s.p+'/'))s.res.write(`event: put\ndata: ${JSON.stringify({path:p.slice(s.p.length)||'/',data:v})}\n\n`);else if(s.p.startsWith(p+'/'))s.res.write(`event: put\ndata: ${JSON.stringify({path:'/',data:get(s.p)})}\n\n`)},60)}}
http.createServer((q,res)=>setTimeout(()=>{const u=q.url.split('?')[0];if(!u.endsWith('.json')){res.setHeader('content-type','text/html');return res.end(fs.readFileSync(__dirname+'/test.html'))}
const p=u.slice(0,-5).replace(/^\/db/,'');
if(q.method==='GET'&&/event-stream/.test(q.headers.accept)){res.writeHead(200,{'content-type':'text/event-stream'});const s={p,res};subs.push(s);res.write(`event: put\ndata: ${JSON.stringify({path:'/',data:get(p)})}\n\n`);q.on('close',()=>subs.splice(subs.indexOf(s),1));return}
let b='';q.on('data',d=>b+=d);q.on('end',()=>{if(q.method==='PUT')set(p,JSON.parse(b));if(q.method==='DELETE')set(p,null);res.setHeader('content-type','application/json');res.end(q.method==='GET'?JSON.stringify(get(p)):b||'null')})},60)).listen(8125);
