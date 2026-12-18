const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=(process.env.ECRIN_ROOT||require('path').resolve(__dirname,'../..'))+'/app';const miss=new Set();
const CSP=fs.readFileSync(root+'/_headers','utf8').match(/Content-Security-Policy: (.*)/)[1];
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);fs.readFile(f,(e,d)=>{if(e){miss.add(p);r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');if(p.endsWith('.html'))r.setHeader('content-security-policy',CSP);r.end(d)})}).listen(8792);
(async()=>{const b=await chromium.launch();
for(const [u,w,h,tag] of [['/',1440,900,'en-d'],['/fr/',390,844,'fr-m'],['/',390,844,'en-m']]){const pg=await b.newPage({viewport:{width:w,height:h}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,140))});
 await pg.goto('http://127.0.0.1:8792'+u,{waitUntil:'load'});await pg.waitForTimeout(1500);
 const H=await pg.evaluate(()=>document.documentElement.scrollHeight-innerHeight);for(let y=0;y<=H;y+=Math.round(H/14)){await pg.evaluate(v=>scrollTo(0,v),y);await pg.waitForTimeout(500);}
 await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(600);await pg.screenshot({path:`live-${tag}.png`});
 console.log(tag,'h1:',await pg.evaluate(()=>document.querySelector('h1')?.innerText.replace(/\n/g,' ')),'| errors:',errs.slice(0,4).join(' || ')||'none');await pg.close();}
console.log('missing',[...miss].join(' ')||'none');await b.close();srv.close()})();
