// Withdrawal flow and Safe history in the high-end look; measures the timeline's dot alignment.
const O=require('./onboard.js'),K=require('./chain.js');
require('./h.js')(O.store,async h=>{const p=h.p;p.on('dialog',d=>d.accept());p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await O.onboard(h);const home=async()=>{await p.evaluate(()=>{for(let i=0;i<12&&globalThis.ecrinBack&&globalThis.ecrinBack();i++){}});await h.W(900)};
 const sf=new K.ethers.Contract(K.C.v2,["function createVault(uint8,address,uint64)","function deposit() payable","function requestWithdrawal(address,uint256)","function cancelWithdrawal(uint32)"],await K.signer('0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266'));
 try{await (await sf.createVault(0,K.ethers.ZeroAddress,0)).wait();}catch(e){}await (await sf.deposit({value:K.ethers.parseEther('5')})).wait();
 await p.reload();await h.W(2500);{const pw=p.locator('input[type=password]');if(await pw.count()){await pw.first().fill('correct horse battery 9');await pw.first().press('Enter');await h.W(3500);}}
 // a few events for the history (as the wallet records them)
 await p.evaluate(()=>{const k='ecrin-wallet-web',o=JSON.parse(localStorage.getItem(k)||'{}'),now=Date.now(),D=86400e3;
   o['act:eth:0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266']=[{t:'withdraw',k:'eth',a:'native',n:1500000000,at:now-D},{t:'release',k:'eth',a:'native',at:now-2*D},{t:'cancel',k:'eth',a:'native',n:2000000000,at:now-4*D},{t:'withdraw',k:'eth',a:'native',n:2000000000,at:now-4.2*D},{t:'protect',k:'eth',a:'native',n:5000000000,at:now-6*D},{t:'vault',k:'eth',at:now-6.1*D}];
   localStorage.setItem(k,JSON.stringify(o));});
 await p.reload();await h.W(2500);{const pw=p.locator('input[type=password]');if(await pw.count()){await pw.first().fill('correct horse battery 9');await pw.first().press('Enter');await h.W(3500);}}
 await h.btn('Protect',2000);await p.locator('[data-act="key"][data-k="2"]').click().catch(()=>{});await h.W(300);await h.shot('wf-protect');
 await home();
 await h.act('[data-act="tb-go"][data-p="vault"]',3500);await p.locator('[data-act="safe-pick"][data-p="withdraw"]').first().click();await h.W(2000);
 for(const k of ['1','.','5']){await p.locator(`[data-act="key"][data-k="${k}"]`).click().catch(()=>{});await h.W(150);}
 await h.shot('wf-amount');await p.locator('[data-act="do-withdraw"]').first().click();await h.W(2500);{const sa=p.getByText('Start anyway');if(await sa.count()){await sa.first().click();await h.W(2000);}}await h.shot('wf-review');
 console.log('BTN',await p.locator('button.sr-only[data-act="do-withdraw"]').count());await p.evaluate(()=>document.querySelector('button.sr-only[data-act="do-withdraw"]').click()).catch(e=>console.log('NOSLIDE',e.message.slice(0,200)));for(const t of [300,1500]){await h.W(t);console.log('AFTER',t,await p.evaluate(()=>[document.querySelector('#panel')?.innerText.slice(0,100).replace(/\n/g,' '),[...document.querySelectorAll('[class*=toast]')].map(x=>x.innerText).join('/'),[...document.querySelectorAll('.choose,.sheet,[class*=sheet]')].map(x=>x.innerText.slice(0,60)).join('/')].join(' | ')));}await h.W(2500);await h.shot('wf-sending');await h.W(4500);await h.shot('wf-sent');
 await home();await h.act('[data-act="tb-go"][data-p="vault"]',3500);await h.shot('wf-safe');console.log('ACTS',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#panel [data-act]')].map(x=>x.dataset.act+':'+(x.innerText||'').trim().slice(0,20)).filter(x=>/cancel|withdraw|w-/i.test(x)))));await p.evaluate(()=>document.querySelector('#panel [data-act="cancel-w"]').click());await h.W(2500);await h.shot('wf-cancelling');await h.W(5000);await h.shot('wf-kept');console.log('KEPT',await p.evaluate(()=>document.querySelector('#panel')?.innerText.slice(0,140).replace(/\n/g,' ')));
 await home();await h.act('[data-act="tb-go"][data-p="vault"]',3500);
 await p.evaluate(()=>{const s=[...document.querySelectorAll('#panel .pane')].at(-1);s.scrollTop=9999});await h.W(700);await h.shot('wf-history');
 console.log('TIMELINE',JSON.stringify(await p.evaluate(()=>{const tl=document.querySelector('#panel .sb .sx-tl');if(!tl)return 'none';
   const lr=tl.getBoundingClientRect(),cs=getComputedStyle(tl,'::before'),lineX=lr.left+parseFloat(cs.left)+0.5;
   return [...tl.querySelectorAll('li')].map(li=>{const d=li.querySelector('i').getBoundingClientRect(),t=li.querySelector('b').getBoundingClientRect();return {dx:+((d.left+d.width/2)-lineX).toFixed(2),dy:+((d.top+d.height/2)-(t.top+t.height/2)).toFixed(2)}})})));
});
