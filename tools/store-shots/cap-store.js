// The seven store screens from the store build (mainnet only, as people get it), EN or FR:
//   STORE=1 VW=430 VH=932 LOC=en-US OUT=raw/en node cap-store.js
// Story: a Safe with money in it and one withdrawal waiting (Cancel), so Home, Activity and the Safe show it.
const FR=(process.env.LOC||'').startsWith('fr');const T=(en,fr)=>FR?fr:en;
require('./flow.js')(async h=>{const p=h.p;
 h.slide=async()=>{const t=p.locator('.slide').locator('visible=true').first();const bx=await t.boundingBox();const y=bx.y+bx.height/2;await p.mouse.move(bx.x+30,y);await p.mouse.down();for(let i=1;i<=20;i++){await p.mouse.move(bx.x+30+(bx.width-40)*i/20,y);await h.W(25)}await p.mouse.up();await h.W(800)};
 await h.open('/wallet/');await h.W(1500);
 for(let i=1;i<4;i++){await h.act('[data-act=tour-next]',3400);if(i===2)await h.shot('tour-shield');if(i===3)await h.shot('tour-every')}
 await h.open('/wallet-demo/');await h.act('[data-act=demo-quick]',4000);
 await h.act('[data-act=panel][data-p=protect]',2500);await h.shot('protect');
 await h.text(T('Open my Safe','Ouvrir mon Safe'),25000);
 await h.act('[data-act=pct][data-v="50"]',800);
 await h.slide();await h.W(10000);

 await h.btn(T('View Safe','Voir le Safe'),2500);
 await h.act('[data-act=tb-go][data-p=vault], [data-act=panel][data-p=vault]',3000);

 await h.btn(T('Withdraw','Retirer'),2500);
 await h.act('[data-act=pct][data-v="25"]',800);
 await h.act('#panel [data-act=do-withdraw]',2500);
 await h.slide();await h.W(10000);
 await h.btn(T('Done','Terminé'),4500);await h.W(2000);await h.shot('safe');
 await h.act('[aria-label=Back], [aria-label=Retour]',4000);await p.evaluate(()=>{document.scrollingElement.scrollTo(0,0);document.querySelectorAll('*').forEach(e=>{if(e.scrollTop)e.scrollTop=0})});await h.W(800);await h.shot('home');
 await h.act('.home .tabs [data-act=tab][data-t=activity]',1500);
 await p.evaluate(()=>{const t=document.querySelector('.home .tabs');let e=t;while(e&&!e.parentElement.classList.contains('home'))e=e.parentElement;for(let x=e&&e.previousElementSibling;x;x=x.previousElementSibling)x.style.display='none';document.querySelectorAll('*').forEach(z=>{if(z.scrollTop)z.scrollTop=0})});await h.W(1200);await h.shot('activity');await p.evaluate(()=>{document.querySelectorAll('.home > *').forEach(x=>x.style.display='')});
 await p.evaluate(()=>{document.querySelector('.home .tabs')?.closest('#root')?.scrollTo?.(0,0);document.scrollingElement.scrollTo(0,0);document.querySelectorAll('*').forEach(e=>{if(e.scrollTop)e.scrollTop=0})});
 await h.act('.home .tabs [data-act=tab][data-t=tokens]',1000);
 await h.text(T('Net worth','Valeur totale'),3000);await h.shot('worth');
 await h.act('[aria-label=Back], [aria-label=Retour]',1500);
 await h.act('[data-act=panel][data-p=send]',2000);
 await p.locator('#panel input').locator('visible=true').first().fill('9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM');await h.W(800);
 await h.act('#panel [data-act=send-to]',1500);
 await h.act('#panel [data-act=pct][data-v="25"]',800);
 await h.act('#panel [data-act=review]',2500);await p.evaluate(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.includes(' · demo'))n.nodeValue=n.nodeValue.replace(' · demo','')});await h.shot('review');
});
