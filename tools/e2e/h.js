// Local end-to-end harness: the built web wallet (app/wallet) served at site.test, RPC calls for Sepolia sent to a
// local Hardhat chain through the wallet's own dev override.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=(process.env.ECRIN_ROOT||require('path').resolve(__dirname,'../..'))+'/app';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.webmanifest':'application/json','.wasm':'application/wasm'};
module.exports=async(store,fn)=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:+(process.env.VW||390),height:+(process.env.VH||844)},deviceScaleFactor:+(process.env.DSF||1)});
 await c.addInitScript(s=>{if(!localStorage.getItem('ecrin-wallet-web'))localStorage.setItem('ecrin-wallet-web',s)},JSON.stringify(store));
 await c.route('**/*',async r=>{const u=new URL(r.request().url());if(process.env.LOGNET&&u.host!=='localhost:7777')console.log('NET',r.request().method(),u.href.slice(0,100));
  if(u.hostname==='127.0.0.1'){const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST, OPTIONS'}});
   const res=await fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:q.postData()});
   return r.fulfill({status:res.status,headers:{'content-type':'application/json','access-control-allow-origin':'*'},body:await res.text()});}
  if(u.href.startsWith('https://ecrinprotocol.app/api/prices')){const E=+(process.env.ETHPX||3000);return r.fulfill({status:200,headers:{'content-type':'application/json','access-control-allow-origin':'*'},body:JSON.stringify({prices:{solana:{usd:150,usd_24h_change:1.2},ethereum:{usd:E,usd_24h_change:0.8},'usd-coin':{usd:1,usd_24h_change:0},bitcoin:{usd:90000,usd_24h_change:0.5},tether:{usd:1},binancecoin:{usd:600},'avalanche-2':{usd:30},'polygon-ecosystem-token':{usd:0.3},sui:{usd:3},tron:{usd:0.25},ripple:{usd:2},hyperliquid:{usd:25}}})})}
  if(u.host!=='localhost:7777')return r.abort();
  if(u.pathname==='/api/rescue/relay'){const R=await import((process.env.ECRIN_ROOT||require('path').resolve(__dirname,'../..'))+'/worker/relay.js');const C=JSON.parse(fs.readFileSync(__dirname+'/contracts.json','utf8'));
   const rpc=async(m,p)=>{const x=await (await fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:m,params:p})})).json();if(x.error)throw new Error(x.error.message);return x.result};
   const st=globalThis.__rl||(globalThis.__rl={});const limits={ok:async(k,max)=>(st[k]||0)<max,add:async k=>{st[k]=(st[k]||0)+1}};
   let out;const body=JSON.parse(r.request().postData());if(body.finish){try{out={ok:true,...await R.relayFinish(body.owner,{N:{chainId:31337,safe:C.v2},rpc,key:'0x2a871d0798f97d79848a013d4936a73bf4cc922c825d33c1cf7073dff6d409c6'})};console.log('RELAY finish',out.hash)}catch(e){out={error:e.message};console.log('RELAY finish refused',e.message)}return r.fulfill({status:200,headers:{'content-type':'application/json'},body:JSON.stringify(out)})}try{const req=R.checkRequest(body);out=await R.relayRescue(req,{N:{chainId:31337,safe:C.v2},rpc,key:'0x2a871d0798f97d79848a013d4936a73bf4cc922c825d33c1cf7073dff6d409c6',ip:'1.1.1.1',limits});out={ok:true,...out};console.log('RELAY sent',out.hash)}catch(e){out={error:e.message};console.log('RELAY refused',e.message)}
   return r.fulfill({status:200,headers:{'content-type':'application/json'},body:JSON.stringify(out)})}
  let p=decodeURIComponent(u.pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);
  if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
  r.fulfill({status:200,headers:{'content-type':types[path.extname(f)]||'application/octet-stream'},body:fs.readFileSync(f)})});
 const p=await c.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));
 const W=ms=>p.waitForTimeout(ms);
 const H={p,W,
  btn:async(t,ms=1200)=>{try{await p.getByRole('button',{name:t}).locator('visible=true').last().click({timeout:6000})}catch(e){console.log('FAIL btn',t)}await W(ms)},
  text:async(t,ms=1200)=>{try{await p.getByText(t).locator('visible=true').first().click({timeout:6000})}catch(e){console.log('FAIL text',t)}await W(ms)},
  act:async(sel,ms=1200)=>{try{await p.locator(sel).locator('visible=true').first().click({timeout:6000})}catch(e){console.log('FAIL',sel)}await W(ms)},
  shot:async n=>{await p.screenshot({path:n+'.png'});console.log('shot',n)},
  say:async()=>console.log((await p.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(0,700))};
 try{await fn(H)}finally{await b.close()}};
