// No install is required. Expose only the built files, and only over loopback.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.join(__dirname, 'site');
const port = Number(process.env.PORT || 3000);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
 '.wasm':'application/wasm','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml',
 '.txt':'text/plain; charset=utf-8','.css':'text/css; charset=utf-8','.bin':'application/octet-stream','.hdr':'application/octet-stream'};
const server=http.createServer((req,res)=>{
 function fail(code){res.writeHead(code);res.end();}
 if(!['GET','HEAD'].includes(req.method))return fail(405);
 const url = req.url.split('?')[0];
 const name = url==='/'?'index.html':url.slice(1);
 if(!/^(assets\/)?[a-z0-9][a-z0-9._-]*$/i.test(name))return fail(404);
 const file=path.join(root,name);
 fs.stat(file,(error,stat)=>{
   if(error||!stat.isFile())return fail(404);
   const tag='"'+stat.mtimeMs+'-'+stat.size+'"';
   res.setHeader('Cache-Control','no-cache');
   res.setHeader('ETag',tag);
   if(req.headers['if-none-match']===tag)return fail(304);
   res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream',
    'Content-Length':stat.size,'X-Content-Type-Options':'nosniff'});
   if(req.method==='HEAD')return res.end();
   fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 });
});
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port '+port+' is busy. Use PORT=3100 npm start or stop your old server.':e.message);process.exitCode=1});
server.listen(port,'127.0.0.1',()=>console.log('The Last Signal    http://localhost:'+port+'/    Press Control+C to stop.'));
