const O=require('./onboard.js');const C2=JSON.parse(require('fs').readFileSync(__dirname+'/contracts.json','utf8'));
const store={netMode:'main',net:'solm',earlySafe:true,dev:{evm:{ethm:{rpc:'http://127.0.0.1:8545',chainId:31337,address:C2.v1,fromBlock:0,v:1}}}};
require('./h.js')(store,async h=>{const p=h.p;p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await O.onboard(h);
 await p.evaluate(()=>{const k='ecrin-wallet-web';const o=JSON.parse(localStorage.getItem(k)||'{}');o.netMode='main';o.net='solm';o.earlySafe=true;localStorage.setItem(k,JSON.stringify(o));});
 await p.reload();await h.W(2500);{const pw=p.locator('input[type=password]');if(await pw.count()){await pw.first().fill('correct horse battery 9');await pw.first().press('Enter');await h.W(3500);}}
 for(const [act,extra] of [['panel',''],['safe-go','data-n="solm"']]){
  await p.evaluate(([a,x])=>{const b=document.createElement('button');b.setAttribute('data-act',a);b.setAttribute('data-p','protect');if(x)b.setAttribute('data-n','solm');b.id='tst';document.body.append(b);b.click();b.remove();},[act,extra]);
  await h.W(2500);console.log(act,'→',await p.evaluate(()=>(document.querySelector('#panel')?.innerText||'').replace(/\s+/g,' ').slice(0,170)));
  await p.evaluate(()=>{for(let i=0;i<6&&globalThis.ecrinBack&&globalThis.ecrinBack();i++){}});await h.W(800);}
 await h.shot('solm-block');
});
