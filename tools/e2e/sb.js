// The new Safe screen, every state, from the real contract on the local chain.
const O=require('./onboard.js'),K=require('./chain.js');
const A0='0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266', TAG=process.env.TAG||'d';
const ABI=["function createVault(uint8 preset,address guardian,uint64 lockUntil)","function deposit() payable","function requestWithdrawal(address dest,uint256 amount)"];
const C2=JSON.parse(require('fs').readFileSync(__dirname+'/contracts.json','utf8'));
const store=process.env.MAIN?{netMode:'main',net:'ethm',dev:{evm:{ethm:{rpc:'http://127.0.0.1:8545',chainId:31337,address:C2.v1,fromBlock:0,v:1,safeV2:{address:C2.v2,fromBlock:0,v:6,staking:false}}}},earlySafe:true}:JSON.parse(JSON.stringify(O.store)); if(process.env.THEME) store.theme=process.env.THEME; 
require('./h.js')(store,async h=>{const p=h.p;p.on('dialog',d=>d.accept());p.on('pageerror',e=>console.log('PAGEERR',e.message));
 const snap=await K.p.send('evm_snapshot',[]);
 try{
 await O.onboard(h);
 if(process.env.LANG2) await p.evaluate(l=>{const k='ecrin-wallet-web';const o=JSON.parse(localStorage.getItem(k)||'{}');o.lang=l;localStorage.setItem(k,JSON.stringify(o));},process.env.LANG2);
 const s=new K.ethers.Contract(K.C.v2,ABI,await K.signer(A0));
 const now=async()=>(await K.p.getBlock('latest')).timestamp;
 
 const check=async(n)=>{const issues=await p.evaluate(()=>{const out=[];const root=document.querySelector('#panel .pane:last-child .sb')||document.querySelector('.sb');if(!root)return['no .sb'];
   const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
   const label=e=>(e.className&&typeof e.className==='string'?e.className.split(' ')[0]:e.tagName)+':'+(e.textContent||'').trim().slice(0,30);
   // 1. text cut or squeezed
   root.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const cs=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&cs.overflowX!=='visible'&&e.clientWidth>0)out.push('clipped '+label(e)+' '+e.scrollWidth+'>'+e.clientWidth);});
   // 2. anything outside its card or button
   root.querySelectorAll('.sb-card, .sb .sb-b, .sb-rules, .sx-coin, .sb .rs-card, .sb > .sx-set, .sb .sz-b').forEach(box=>{if(!vis(box))return;const b=box.getBoundingClientRect();box.querySelectorAll('*').forEach(c=>{if(!vis(c)||c.closest('svg')&&c.tagName!=='svg')return;const r=c.getBoundingClientRect();if(r.left<b.left-0.5||r.right>b.right+0.5||r.top<b.top-0.5||r.bottom>b.bottom+0.5)out.push('outside '+label(c)+' in '+label(box));});});
   // 3. diamond text stays clear of the slopes (8% margin)
   const svg=root.querySelector('.sb-dia');if(svg){const R=svg.getBoundingClientRect(),k=R.width/390;
     const inside=(x,y)=>{const vx=(x-R.left)/k,vy=(y-R.top)/k;return Math.abs(vx-195)/130.4+Math.abs(vy-165)/154<=0.92};
     let mn=1e9;root.querySelectorAll('.sb-in .sb-lbl,.sb-in .sb-tot').forEach(e=>{const rg=document.createRange();rg.selectNodeContents(e);for(const r of rg.getClientRects()){if(r.width<1)continue;for(const [x,y] of [[r.left,r.top],[r.right,r.top],[r.left,r.bottom],[r.right,r.bottom]]){const vx=(x-R.left)/k,vy=(y-R.top)/k,f=1-(Math.abs(vx-195)/130.4+Math.abs(vy-165)/154);const d=f*(130.4*154/Math.hypot(130.4,154))*k;mn=Math.min(mn,d);}}});out.push('MINGAP '+Math.round(mn)+'px');if(mn<24)out.push('TOO CLOSE to diamond edge');}
     root.querySelectorAll('.sq-r').forEach(row=>{const b=row.getBoundingClientRect();row.querySelectorAll('*').forEach(c=>{if(!vis(c))return;const r=c.getBoundingClientRect();if(r.left<b.left-0.5||r.right>b.right+0.5)out.push('row overflow '+label(c));});});
   // 4. buttons: label fits with padding
   root.querySelectorAll('.sb .sb-b').forEach(b=>{if(!vis(b))return;const rg=document.createRange();rg.selectNodeContents(b);const r=rg.getBoundingClientRect(),bb=b.getBoundingClientRect();if(r.width>bb.width-16)out.push('tight button '+label(b)+' '+Math.round(r.width)+'/'+Math.round(bb.width));});
   return [...new Set(out)];});
   console.log(`CHECK ${n}: ${issues.length?issues.join(' | '):'ok'}`);};

 const open=async(n)=>{await p.reload();await h.W(2500);const pw=p.locator('input[type=password]');if(await pw.count()){await pw.first().fill('correct horse battery 9');await pw.first().press('Enter');await h.W(3500);}
   await h.act('[data-act="tb-go"][data-p="vault"]',4500);await h.shot(`sb-${TAG}-${n}`);await check(n);await p.evaluate(()=>{const s=[...document.querySelectorAll('#panel .pane')].at(-1);if(s)s.scrollTop=420});await h.W(500);await h.shot(`sb-${TAG}-${n}-low`);};
 await (await s.createVault(0,K.ethers.ZeroAddress,0)).wait(); await open('empty');
 await (await s.deposit({value:K.ethers.parseEther('5')})).wait(); await open('protected');
 await (await s.requestWithdrawal(K.ethers.Wallet.createRandom().address,K.ethers.parseEther('0.85'))).wait(); await open('one');
 await (await s.requestWithdrawal(A0,K.ethers.parseEther('0.25'))).wait(); await open('two');
 await K.travel(8*86400); await p.context().addInitScript(o=>{const D=Date.now.bind(Date);Date.now=()=>D()+o;},8*86400e3); await open('ready');
 await p.locator('.sb-rules').click();await h.W(1500);await p.locator('[data-act="rule-open"][data-k="freeze"]').click();await h.W(1200);
 await p.locator('[data-act="rule-set"][data-k="freeze"][data-v="7"]').click();await h.W(7000);
 await p.evaluate(()=>{for(let i=0;i<12&&globalThis.ecrinBack&&globalThis.ecrinBack();i++){}});await h.W(800);await open('frozen');
 }catch(e){console.log('STEP FAILED',String(e.message).split('\n')[0].slice(0,200));}
 await K.p.send('evm_revert',[snap]).catch(()=>{});
});
