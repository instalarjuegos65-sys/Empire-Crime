const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const page=path.join(__dirname,'index.html');
const srv=http.createServer((q,r)=>fs.readFile(page,(e,d)=>{r.writeHead(e?500:200,{'Content-Type':'text/html; charset=utf-8'});r.end(d)}));
const wss=new WebSocketServer({server:srv}),P=new Map();let n=0;
wss.on('connection',ws=>{ws.id=++n;ws.send(JSON.stringify({me:ws.id}));
 ws.on('message',m=>{try{const d=JSON.parse(m);P.set(ws.id,{id:ws.id,x:+d.x||0,z:+d.z||0,a:+d.a||0,c:(d.c|0)%3})}catch{}});
 ws.on('close',()=>P.delete(ws.id))});
setInterval(()=>{const s=JSON.stringify([...P.values()]);wss.clients.forEach(c=>c.readyState===1&&c.send(s))},100);
srv.listen(process.env.PORT||3000,()=>console.log('Liberty Streets en puerto',process.env.PORT||3000));
