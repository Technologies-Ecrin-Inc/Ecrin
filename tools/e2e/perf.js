const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=(process.env.ECRIN_ROOT||require('path').resolve(__dirname,'../..'))+'/app';
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(path.join(root,p),(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(p)]||'application/octet-stream');r.setHeader('cache-control','public, max-age=3600');r.end(d)})}).listen(8794);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3});
const cdp=await pg.context().newCDPSession(pg);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await pg.goto("http://127.0.0.1:8794/");await pg.waitForTimeout(20000);
const H=await pg.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
const sections=await pg.evaluate(()=>[...document.querySelectorAll('main>section')].map(s=>[s.id||s.className.split(' ')[0],Math.round(s.getBoundingClientRect().top+scrollY),s.offsetHeight]));
for(const [name,top,hgt] of sections.slice(-3)){const r=await pg.evaluate(async([a,b])=>{let last=performance.now(),g=[],run=true;const f=t=>{g.push(t-last);last=t;if(run)requestAnimationFrame(f)};requestAnimationFrame(f);for(let y=a;y<=b;y+=10){scrollTo(0,y);await new Promise(r=>setTimeout(r,16))}run=false;g.sort((x,y)=>x-y);return [g.length,g[g.length>>1].toFixed(0),g[Math.floor(g.length*.95)].toFixed(0),g.at(-1).toFixed(0)]},[top,top+hgt]);console.log(name.padEnd(12),'frames',r[0],'p50',r[1],'p95',r[2],'max',r[3]);}
await b.close();srv.close()})();
