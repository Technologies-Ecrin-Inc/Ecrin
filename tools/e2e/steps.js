const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=(process.env.ECRIN_ROOT||require('path').resolve(__dirname,'../..'))+'/app';
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(path.join(root,p),(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(p)]||'application/octet-stream');r.end(d)})}).listen(8795);
(async()=>{const b=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'desktop'],[390,844,'phone']]){const pg=await b.newPage({viewport:{width:w,height:h}});await pg.goto('http://127.0.0.1:8795/');await pg.waitForTimeout(1500);await pg.mouse.move(w/2,h/2);const out=[];
 for(let i=0;i<60;i++){await pg.mouse.wheel(0,120);await pg.waitForTimeout(1100);
  out.push(await pg.evaluate(()=>{const f=filmSpot();if(!f)return '·';const id=['story','wallet','time'].find(x=>{const t=document.getElementById(x).getBoundingClientRect();return t.top<=innerHeight/2&&t.bottom>=innerHeight/2});return id[0]+f.p.toFixed(2)}));}
 console.log(tag,out.join(' '));await pg.close();}
await b.close();srv.close()})();
