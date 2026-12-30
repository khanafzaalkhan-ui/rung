import {Aedes} from 'aedes';import http from 'http';import {WebSocketServer,createWebSocketStream} from 'ws';
for(const port of process.argv.slice(2)){const a=await Aedes.createBroker();const s=http.createServer();new WebSocketServer({server:s}).on('connection',(w,r)=>a.handle(createWebSocketStream(w),r));s.listen(+port,()=>console.log('up',port))}
