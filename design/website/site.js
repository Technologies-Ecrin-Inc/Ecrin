const $ = id => document.getElementById(id)
let fr = location.hash==='#fr' || new URLSearchParams(location.search).get('lang')==='fr'
let chapter=0, tab=0, hours=24, cancelled=false, confirming=false
let until=Date.now()+66240000
const T=(en,ca)=>fr?ca:en
const mark=`<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,6.91 23.7,16 16,25.09 8.3,16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><polygon points="16,12.19 19.23,16 16,19.81 12.77,16" fill="currentColor"/></svg>`
const paths={arrow:'M4 12h16m-7-7 7 7-7 7',out:'M5 19 19 5M6 5h13v13',demo:'M8 3h8M10 3v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',clock:'M12 6v6l4 2 M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',back:'M20 12H4m7 7-7-7 7-7',menu:'M3 9h18M3 15h18',close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6',bell:'M5 10a7 7 0 1 1 14 0v4l2 3H3l2-3zM10 20h4',down:'M12 3v18M5 14l7 7 7-7',plus:'M5 12h14M12 5v14',lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3',screen:'M2 4h20v13H2zM8 21h8M12 17v4',mobile:'M6 2H18V22H6zM11 19h2',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20'}
const platforms={apple:'<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.7c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.8-1-2.8-4.1zM13.9 5.2c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.9-1.3z"/></svg>',chrome:'<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8.4h8.6M8.9 13.8 4.6 6.4M15.1 13.8l-4.3 7.4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'}
const ic=k=>platforms[k]||`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const logo=()=>`<a href="#top" class="logo"><i>${mark}</i>Ecrin</a>`
const notice=()=>T('Public beta · Code not audited','Bêta publique · Code non audité')
const get=()=>T('Get Ecrin','Obtenir Ecrin')
const media=window.previewMedia
const shot=n=> media?.shots[(fr?'fr':'en')+n] || '../../store/screenshots/ios-6.9/'+(fr?'fr':'en')+'/'+n+'.png'
const frame=(n,size='hi')=>media?.[size][n] || '../../app/preview/seat4/'+size+'/f-'+String(n).padStart(3,'0')+'.webp'
const safe=(n=0)=>'<img class="safe" alt="" src="'+frame(n)+'">'
const still=matchMedia('(prefers-reduced-motion: reduce)')
const stops=[0,50,86,100]
let target=0, position=0, raf=0, last=0
// All frames are native 960px. Keep a short decoded window around the playhead.
const cache=new Map()
function loadFrame(i){
 if(cache.has(i))return cache.get(i)
 const img=new Image()
 cache.set(i,img)
 img.src=frame(i)
 img.decode().then(()=>{if(Math.round(position)===i)requestPaint()}).catch(()=>{})
 return img
}
function warmFilm(){
 if(still.matches)return
 const n=Math.round(position), direction=target>=position?1:-1
 for(let offset=0;offset<=14;offset++) {
  const i=n+direction*offset
  if(i>=0&&i<=100)loadFrame(i)
 }
 for(const i of cache.keys())if(Math.abs(i-n)>17)cache.delete(i)
}
let drawn=-1,previousCanvas
function paint(now){
 raf=0
 const delta=Math.min(25,now-last)
 last=now
 const gap=target-position
 // Limit the speed of fast wheel gestures and ease into each resting frame.
 const step=Math.min(delta*.085,Math.abs(gap)*(1-Math.exp(-delta/105)))
 position=still.matches||Math.abs(gap)<.04?target:position+Math.sign(gap)*step
 const n=Math.round(position), canvas=$('reel')
 if(canvas&&(n!==drawn||canvas!==previousCanvas)){
  const img=loadFrame(n)
  if(img.complete&&img.naturalWidth){
   const ctx=canvas.getContext('2d')
   ctx.clearRect(0,0,960,960)
   ctx.drawImage(img,0,0)
   drawn=n
   previousCanvas=canvas
   warmFilm()
  }
 }
 if(position!==target)requestPaint()
}
function requestPaint(){if(!raf)raf=requestAnimationFrame(paint)}
function seek(n){
 if(target!==n&&Math.sign(n-position)!==Math.sign(target-position)){
  target=n
  warmFilm()
 }
 target=n
 requestPaint()
}
const coin=k=>`<i class="coin" aria-hidden="true">${coins[k]}</i>`
const ticker=()=>`<span class="timer"></span>`
const addr='<span class="address"><b>0x7A</b>92…<b>8F21</b></span>'
const site='https://ecrinprotocol.app'
const tabs=()=>[T('Wallet','Portefeuille'),'Safe',T('Activity','Activité')]
const chapters=()=>[
 [T('Set the delay','Fixez le délai'),T('Give yourself time.','Donnez-vous du temps.'),T('You choose how long a withdrawal to a new address waits. In this example, it’s 24 hours.','Vous choisissez le délai de retrait vers une nouvelle adresse. Ici, il est de 24 heures.')],
 [T('Get an alert','Recevez une alerte'),T('See what’s leaving.','Voyez ce qui va sortir.'),T('Turn on alerts to see a withdrawal request on your phone. Check the amount, network and destination.','Activez les alertes pour voir les demandes de retrait sur votre téléphone. Vérifiez le montant, le réseau et la destination.')],
 [T('Cancel','Annulez'),T('Changed your mind?','Vous avez changé d’avis?'),T('Cancel the withdrawal while it waits. Once confirmed, the funds stay in your Safe.','Annulez le retrait pendant le délai. Une fois l’annulation confirmée, les fonds restent dans votre Safe.')],
 [T('Your rules','Vos règles'),T('Your rules hold.','Vos règles s’appliquent.'),T('Tighten a rule and it applies right away. Loosen it and the change has to wait. Even Ecrin can’t skip the delay.','Une règle plus stricte s’applique immédiatement. Pour l’assouplir, il faut attendre. Même Ecrin ne peut pas sauter le délai.')]
]
function accordion(rows){
 return rows.map(([q,a])=>`<details><summary>${q}${ic('plus')}</summary><p>${a}</p></details>`).join('')
}
function render(){
 document.documentElement.lang=fr?'fr-CA':'en'
 const nav=[['story',T('How it works','Fonctionnement')],['wallet',T('The wallet','Portefeuille')],['security',T('Security','Sécurité')],['faq','FAQ']]
 const networks={eth:'Ethereum',base:'Base',arb:'Arbitrum',op:'Optimism',pol:'Polygon',bnb:'BNB Chain',avax:'Avalanche',hype:'HyperEVM',sol:'Solana',sui:'Sui',tron:'Tron',btc:'Bitcoin',xrp:'XRP'}
 $('page').innerHTML=`
 <header><div class="wrap bar">${logo()}<nav id="nav">${nav.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
 <div class="tools"><button id="lang" lang="${fr?'en':'fr'}">${fr?'EN':'FR'}</button><button class="pill small" data-get>${get()}${ic('out')}</button>
 <button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${ic('menu')}</button></div></div></header>
 <main>
 <section id="top"><div class="wrap hero">
 <div class="intro">
 <div class="over"><i></i>${T('Wallet + Safe','Portefeuille + Safe')}</div>
 <h1>${T('Crypto has no<br>undo button.<br><em>Ecrin adds one.</em>','La crypto n’a pas<br>de bouton Annuler.<br><em>Ecrin en ajoute un.</em>')}</h1>
 <p>${T('A wallet for everyday use. A Safe for the rest. Choose how long withdrawals wait and cancel them before they leave.','Un portefeuille pour le quotidien. Un Safe pour le reste. Choisissez le délai de retrait et annulez un retrait avant son départ.')}</p>
 <div class="buttons"><button class="pill blue" data-get>${get()}${ic('arrow')}</button><a href="#try" class="pill ghost">${T('Try the Safe','Essayer le Safe')}</a></div>
 <small>${notice()}</small></div>
 <div class="sculpture" aria-hidden="true"><div class="floater"><img class="safe" alt="" src="${frame(86,'xl')}"></div></div>
 </div><div class="wrap below"><a href="#story">${ic('down')}${T('Discover the Safe','Découvrir le Safe')}</a><span>${T('You hold the keys','Vous gardez vos clés')}</span></div></section>
 <section class="night" id="story"><div class="cinema"><div class="wrap story">
 <div class="storycopy"><div class="over">Ecrin Safe <span id="count"></span></div><div id="script"></div>
 </div>
 <div id="stage"><canvas id="reel" width="960" height="960" aria-hidden="true"></canvas><div id="caption"></div></div><div id="chapters">${chapters().map(([label],i)=>`<button data-ch="${i}"><span>0${i+1}</span>${label}</button>`).join('')}</div></div></div></section>
 <section id="wallet" class="wrap duo block"><div class="copy"><div class="over">01　 /　 ${T('The app','L’application')}</div><h2>${T('One Wallet.<br>One Safe.','Un portefeuille.<br>Un Safe.')}</h2><div class="switch">${tabs().map((v,i)=>`<button data-tab="${i}">${v}</button>`).join('')}</div><p id="tabnote"></p>
 <a class="link" href="${site}/wallet-demo/" target="_blank" rel="noopener">${T('Try the full wallet demo','Essayer la démo complète')}${ic('out')}</a></div>
 <div class="phones"><button class="storeShot" id="phone" aria-label="${T('Enlarge screenshot','Agrandir la capture')}"></button>
 <button id="enlarge">${ic('plus')}${T('View larger','Agrandir')}</button></div></section>
 <dialog id="viewer" aria-label="${T('App screenshots','Captures de l’application')}">
 <div class="viewTools"><button id="less" aria-label="${T('Previous','Précédent')}">${ic('back')}</button>
 <strong id="viewTitle"></strong><button id="more" aria-label="${T('Next','Suivant')}">${ic('arrow')}</button>
 <button id="dismiss" aria-label="${T('Close','Fermer')}">${ic('close')}</button></div>
 <div class="largeScreen"></div></dialog>
 <section id="try"><div class="wrap duo block"><div class="copy"><div class="over"><i></i>${T('Interactive demo','Démo interactive')}</div>
 <h2>${T('Try the<br><em>undo button.</em>','Essayez le<br><em>bouton Annuler.</em>')}</h2>
 <p>${T('A withdrawal to a new address is waiting. Stop it before it leaves your Safe.','Un retrait vers une nouvelle adresse est en attente. Arrêtez-le avant que les fonds ne quittent votre Safe.')}</p>
 <small>${T('Simulated funds · No wallet needed','Fonds fictifs · Aucun portefeuille requis')}</small></div>
 <div id="receipt"></div></div></section>
 <section id="time" class="night"><div class="wrap block duo">
 <div class="copy"><div class="over">02　 /　 ${T('A moment to pause','Un temps de réflexion')}</div><h2>${T('An urge can pass.<br><em>Give it time.</em>','Une envie peut passer.<br><em>Donnez-vous du temps.</em>')}</h2>
 <p>${T('Decide on a calm day how much time you want. If you feel the urge to spend later, you’ll have room to reconsider a waiting withdrawal.','Dans un moment calme, choisissez le temps qu’il vous faut. Si l’envie de dépenser revient, vous aurez le temps de reconsidérer un retrait en attente.')}</p>
 <div class="switch">${[24,72,168].map((v,i)=>`<button data-hours="${v}">${[T('24 hours','24 heures'),T('3 days','3 jours'),T('7 days','7 jours')][i]}</button>`).join('')}</div></div>
 <div id="clock" aria-live="polite"></div></div></section>
 <section class="wrap block duo rules"><div class="copy"><div class="over">03　 /　 ${T('Protection','Protection')}</div><h2>${T('Make the Safe<br>your own.','Votre Safe,<br>vos règles.')}</h2>
 <p>${T('Choose the rules that fit your life. You can make them stricter right away.','Choisissez les règles qui vous conviennent. Vous pouvez les renforcer immédiatement.')}</p></div>
 <div>${accordion([
 [T('Daily limit','Limite quotidienne'),T('Set how much can leave each day. Lower the limit immediately. Raising it takes time.','Fixez le montant qui peut sortir chaque jour. Vous pouvez le réduire immédiatement. Pour l’augmenter, il faut attendre.')],
 [T('Trusted addresses','Adresses de confiance'),T('Send instantly to addresses you approved in advance, within your daily limit. Adding a trusted address takes time.','Envoyez des fonds sans délai à une adresse déjà approuvée, dans la limite quotidienne. Ajouter une adresse de confiance prend du temps.')],
 [T('Freeze','Gel'),T('Pause withdrawals until the date you choose. Review the freeze terms in your Safe before you confirm.','Suspendez les retraits jusqu’à la date choisie. Vérifiez les conditions du gel dans votre Safe avant de confirmer.')],
 [T('Guardian','Gardien'),T('Choose someone you trust to help release or block withdrawal requests. They cannot start a withdrawal for you.','Choisissez une personne de confiance pour vous aider à libérer ou à bloquer vos demandes de retrait. Elle ne peut pas demander un retrait à votre place.')],
 [T('Withdrawal alerts','Alertes de retrait'),T('Turn on phone or Telegram alerts to check a request while there’s still time to cancel.','Activez les alertes sur votre téléphone ou sur Telegram pour vérifier une demande pendant le délai.')]])}</div></section>
 <section class="wrap research"><div class="keyart" aria-hidden="true">${safe(100)}</div>
 <div class="copy"><div class="over"><i></i>${T('In development · Testnet only','En développement · Réseau de test')}</div>
 <h2>${T('A rescue key<br>for your Safe.','Une clé de secours<br>pour votre Safe.')}</h2>
 <p>${T('We’re testing a rescue key designed to resist quantum attacks. If your wallet is stolen, the key starts a seven-day transfer of your Safe to a new wallet.','Nous testons une clé de secours conçue pour résister aux attaques quantiques. Si votre portefeuille est volé, la clé lance le transfert de votre Safe vers un nouveau portefeuille après un délai de sept jours.')}</p>
 <p>${T('Twelve words, kept on paper. They can’t open a wallet or send money.','Douze mots à garder sur papier. Ils ne permettent ni d’ouvrir un portefeuille ni d’envoyer des fonds.')}</p></div></section>
 <section class="wrap block networks"><div class="over">04　 /　 ${T('Networks','Réseaux')}</div><h2>${T('13 networks. One wallet.','13 réseaux. Un portefeuille.')}</h2><p>${T('Safe availability varies by network. Check in Ecrin before moving funds.','La disponibilité du Safe varie selon le réseau. Vérifiez dans Ecrin avant de transférer des fonds.')}</p>
 <div class="coins">${Object.entries(networks).map(([id,v])=>`<div>${coin(id)}${v}</div>`).join('')}</div></section>
 <section id="security" class="night"><div class="wrap block duo"><div class="copy"><div class="over">05　 /　 ${T('Security','Sécurité')}</div>
 <h2>${T('Your keys.<br>Your rules.','Vos clés.<br>Vos règles.')}</h2>
 <p>${T('Ecrin never holds your funds or your keys. The Safe’s rules are enforced on the blockchain.','Ecrin ne détient ni vos fonds ni vos clés. La chaîne de blocs applique les règles du Safe.')}</p>
 <a class="link" href="${site}/security">${T('Read about security','En savoir plus sur la sécurité')}${ic('out')}</a></div>
 <div class="trust"><h3>${T('Open source','Code source ouvert')}</h3><p>${T('You can read the code and see how the rules work.','Vous pouvez consulter le code et voir comment les règles fonctionnent.')}</p><a class="link" href="https://github.com/lecrabe5000-droid/Ecrin">GitHub ${ic('out')}</a>
 <h3>${notice()}</h3><p>${T('The Safe has not had an independent audit. Start with test coins or keep amounts small.','Le Safe n’a pas fait l’objet d’un audit indépendant. Commencez avec des jetons de test ou de petits montants.')}</p></div></div></section>
 <section id="faq" class="wrap block duo"><div class="copy"><h2>${T('Questions?','Des questions?')}</h2><a class="link" href="${site}/support">${T('Visit support','Obtenir de l’aide')}${ic('out')}</a></div>
 <div>${accordion([
 [T('Can I undo any transfer?','Puis-je annuler tous les transferts?'),T('No. You can cancel a Safe withdrawal while it waits. Wallet sends and instant transfers to trusted addresses don’t have that waiting period. Ecrin cannot reverse a completed transfer.','Non. Vous pouvez annuler un retrait du Safe pendant le délai. Les envois du portefeuille et les transferts instantanés aux adresses de confiance ne passent pas par cette attente. Ecrin ne peut pas inverser un transfert terminé.')],
 [T('What happens when the timer ends?','Que se passe-t-il à la fin du délai?'),T('Open Ecrin to review the withdrawal and release it when it’s eligible. The countdown itself does not send funds.','Ouvrez Ecrin pour vérifier le retrait et le libérer si les conditions sont remplies. Le décompte seul ne déclenche pas l’envoi.')],
 [T('What if someone gets my keys?','Et si quelqu’un obtient mes clés?'),T('Funds in the Wallet are at risk. A Safe withdrawal to a new address still has to wait. If you have access, check pending requests, cancel suspicious ones and review your freeze options.','Les fonds du portefeuille sont à risque. Un retrait du Safe vers une nouvelle adresse doit toujours attendre. Si vous avez accès au Safe, vérifiez les demandes, annulez les retraits suspects et consultez les options de gel.')],
 [T('Can I try Ecrin without funds?','Puis-je essayer Ecrin sans argent?'),T('Yes. Try the simulation here or open the full wallet demo. Both use pretend money. Testnet mode in the app uses test coins.','Oui. Essayez la simulation ici ou la démo du portefeuille. Les deux utilisent des fonds fictifs. Dans l’application, le mode Testnet utilise des jetons de test.')],
 [T('Is the rescue key available today?','La clé de secours est-elle disponible?'),T('Only on test networks. It is still in development and separate from the recovery phrase that opens your Wallet.','Uniquement sur les réseaux de test. Elle est en développement et reste distincte de la phrase de récupération qui ouvre votre portefeuille.')]])}</div></section>
 <section class="end"><div class="wrap block"><i>${mark}</i><h2>${T('Time to think twice.','Le temps de réfléchir.')}</h2><button class="pill white" data-get>${get()}${ic('arrow')}</button><small>${notice()}</small></div></section></main>
 <footer class="wrap"><div>${logo()}<small>© 2026 Technologies Ecrin Inc. · Canada</small></div><div>${[['security',T('Security','Sécurité')],['support',T('Support','Aide')],['terms',T('Terms','Conditions')],['privacy',T('Privacy','Confidentialité')]].map(([k,v])=>`<a href="${site}/${k}">${v}</a>`).join('')}<button id="lang2">${fr?'English':'Français'}</button></div></footer>
 <dialog aria-labelledby="getheading" id="downloads"><div><button class="x" aria-label="${T('Close','Fermer')}">${ic('close')}</button><h3 id="getheading">${get()}</h3><small>${notice()}</small>
 ${[['apple',T('iPhone · TestFlight beta','iPhone · Bêta TestFlight'),'https://testflight.apple.com/join/mX13B43e'],['chrome',T('Chrome extension','Extension Chrome'),'https://chromewebstore.google.com/detail/ecrin-wallet/nmehcocofmbhkjgjhbhbnfmhcbjpcpbd'],['globe',T('Open the web wallet','Ouvrir le portefeuille web'),site+'/app'],['demo',T('Explore with demo funds','Essayer avec des fonds fictifs'),site+'/wallet-demo/']].map(([k,v,u])=>`<a href="${u}" target="_blank" rel="noopener">${ic(k)}${v}${ic('out')}</a>`).join('')}
 </div></dialog>`
 $('lang').onclick=$('lang2').onclick=()=>{
  const here=[...document.querySelectorAll('main>section,footer')].findIndex(s=>s.getBoundingClientRect().bottom>100)
  const before=document.querySelectorAll('main>section,footer')[here]?.getBoundingClientRect().top
  fr=!fr;render()
  if(here>0)window.scrollBy({top:document.querySelectorAll('main>section,footer')[here].getBoundingClientRect().top-before,behavior:'instant'})
 }
 $('menu').onclick=()=>menu(!$('nav').classList.contains('on'))
 $('nav').onclick=()=>menu(false)
 document.querySelectorAll('[data-get]').forEach(b=>b.onclick=()=>{menu(false);$('downloads').showModal()})
 document.querySelector('#downloads .x').onclick=()=>$('downloads').close()
 const viewer=$('viewer')
 $('phone').onclick=$('enlarge').onclick=()=>{viewer.showModal();showPhone()}
 $('dismiss').onclick=()=>viewer.close()
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 function changeShot(delta){tab=(tab+delta+3)%3;showPhone();viewer.scrollTop=0}
 $('less').onclick=()=>changeShot(-1)
 $('more').onclick=()=>changeShot(1)
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft')changeShot(-1);if(e.key==='ArrowRight')changeShot(1)}
 $('downloads').onclick=e=>{if(e.target===$('downloads'))$('downloads').close()}
 document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>jump(+b.dataset.ch))
 document.querySelectorAll('[data-hours]').forEach(b=>b.onclick=()=>{hours=+b.dataset.hours;showTime()})
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;showPhone()})
 showFilm();showPhone();showTime();showDemo();tick()
}
function menu(on){
 $('nav').classList.toggle('on',on);$('menu').setAttribute('aria-expanded',String(on));$('menu').innerHTML=ic(on?'close':'menu')
}
function jump(i){chapter=i;showFilm();alignFilm()}
function alignFilm(){
 const track=$('story'), screen=track.firstElementChild
 const distance=track.offsetHeight-screen.offsetHeight
 if(distance>0)window.scrollBy({top:track.getBoundingClientRect().top-document.querySelector('header').offsetHeight+distance*(chapter+.5)/4,behavior:'instant'})
}
let scheduled=false
function scrollFilm(){
 scheduled=false
 const track=$('story'), screen=track.firstElementChild
 const distance=track.offsetHeight-screen.offsetHeight
 if(!distance)return
 const top=track.getBoundingClientRect().top
 if(top>innerHeight || top+track.offsetHeight<0){
  return
 }
 const progress=Math.min(1,Math.max(0,(document.querySelector('header').offsetHeight-top)/distance))
 const current=Math.min(3,Math.floor(progress*4))
 if(current!==chapter){chapter=current;showFilm()}
 {
  const p=Math.max(0,Math.min(3,progress*4-.5)), i=Math.min(2,Math.floor(p))
  const t=Math.min(1,Math.max(0,(p-i-.16)/.68))
  seek(stops[i]+(stops[i+1]-stops[i])*t*t*(3-2*t))
 }
 $('stage').style.setProperty('--zoom',1+.09*Math.sin(progress*Math.PI))
}
function queueFilm(){if(!scheduled){scheduled=true;requestAnimationFrame(scrollFilm)}}
addEventListener('scroll',queueFilm,{passive:true})
addEventListener('resize',queueFilm)
function swapScene(el,markup){
 if(el.dataset.scene===String(chapter))return
 el.dataset.scene=chapter
 const old=el.firstElementChild
 const layer=document.createElement('div')
 layer.innerHTML=markup
 el.prepend(layer)
 if(!old)return
 if(still.matches){old.remove();return}
 old.setAttribute('aria-hidden','true')
 const ease='cubic-bezier(.22,1,.36,1)'
 old.animate([{opacity:getComputedStyle(old).opacity},{opacity:0,transform:'translateY(-6px)'}],{duration:185,easing:ease,fill:'forwards'}).onfinish=()=>old.remove()
 layer.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:390,delay:75,easing:ease,fill:'backwards'})
}
function showFilm(){
 const [,title,copy]=chapters()[chapter]
 $('count').textContent='0'+(chapter+1)+' / 04'
 swapScene($('script'),`<h2>${title}</h2><p>${copy}</p>`)
 document.querySelectorAll('[data-ch]').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===chapter))})
 const subtitles=[
 [ic('clock'),T('Withdrawal delay','Délai de retrait'),T('24 hours','24 heures')],
 [ic('bell'),T('Withdrawal requested','Demande de retrait'),'850 USDC · Ethereum'],
 [ic('check'),T('Withdrawal cancelled','Retrait annulé'),T('850 USDC stayed in your Safe','850 USDC restent dans votre Safe')],
 [ic('lock'),T('Shorter delay requested','Réduction du délai demandée'),T('Change pending','Modification en attente')]][chapter]
 seek(stops[chapter])
 swapScene($('caption'),`<div class="scene s${chapter}">
 <div class="toast">${subtitles[0]}<div><strong>${subtitles[1]}</strong><small>${subtitles[2]}</small></div></div></div>`)
}
function selectButtons(name,n){
 document.querySelectorAll('[data-'+name+']').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset[name]===n)))
}
function showPhone(){
 selectButtons('tab',tab)
 $('tabnote').textContent=[T('Send, receive, swap and bridge across networks. Wallet transfers have no Safe delay.','Envoyez, recevez et échangez des cryptos sur plusieurs réseaux. Le délai du Safe ne s’applique pas aux envois du portefeuille.'),T('Choose your withdrawal delay when you open your Safe. You can make it longer right away. A shorter delay has to wait.','Choisissez votre délai de retrait à l’ouverture du Safe. Vous pouvez l’allonger immédiatement. Pour le raccourcir, il faut attendre.'),T('Spot a withdrawal you didn’t request? Cancel it from Activity while it’s still waiting.','Un retrait que vous n’avez pas demandé? Annulez-le dans Activité pendant le délai.')][tab]
 const host=$('phone')
 if(!host.children.length){
  host.innerHTML='<span class="glass"><span class="island"></span><span class="viewport"></span></span>'
  const viewport=host.querySelector('.viewport')
  for(const [i,file] of ['1-home2','3-protect','2-activity'].entries()){
   const img=new Image()
   img.alt='Ecrin · '+tabs()[i]
   img.className='capture'
   img.src=shot(file)
   viewport.append(img)
  }
 }
 host.querySelectorAll('img').forEach((img,i)=>img.setAttribute('aria-hidden',String(i!==tab)))
 const selected=document.querySelector('[data-tab][aria-pressed=true]')
 selected.parentElement.style.setProperty('--active',tab)
 if($('viewer').open){
  $('viewTitle').textContent=tabs()[tab]
  $('viewer').querySelector('.largeScreen').replaceChildren(host.querySelectorAll('img')[tab].cloneNode())
 }
}
function showTime(){
 selectButtons('hours',hours)
 const day=hours===24?T('Tuesday','Mardi'):hours===72?T('Thursday','Jeudi'):T('Next Monday','Lundi suivant')
 $('clock').innerHTML=`<div class="dusk">${safe(220)}
 <div class="dates"><span>${T('Monday · 3 am','Lundi · 3 h')}</span>${ic('arrow')}<span>${day} · ${T('3 am','3 h')}</span></div>
 <small>${T('Example · Earliest release','Exemple · Première libération possible')}</small></div>`
}
function showDemo(){
 $('receipt').innerHTML=`<div class="paper ${cancelled?'ok':''}">
 <div class="row"><b>${mark} Safe</b><span>${T('Simulation','Simulation')}</span></div>
 ${cancelled?`<div role="status" class="success"><i>${ic('check')}</i><h3>${T('Withdrawal cancelled','Retrait annulé')}</h3><p>${T('850 USDC stayed in your Safe.','850 USDC restent dans votre Safe.')}</p></div><button class="pill ghost" id="again">${T('Try again','Recommencer')}</button>`:`
 <div class="amount">${coin('usdc')}850 USDC</div>
 <div class="row">${T('Network','Réseau')}<b>${coin('eth')} Ethereum</b></div>
 <div class="row">${T('To','Vers')}${addr}</div>
 ${confirming?`<h3>${T('Cancel this withdrawal?','Annuler ce retrait?')}</h3><p>${T('The funds will stay in your Safe.','Les fonds resteront dans votre Safe.')}</p>
 <button id="confirm" class="pill blue">${T('Confirm cancellation','Confirmer l’annulation')}</button><button id="back">${T('Go back','Retour')}</button>`:`
 <div class="row left">${T('Time left','Temps restant')}<b>${ticker()}</b></div><div class="meter"><i></i></div>
 <button id="cancel" class="pill blue">${T('Cancel withdrawal','Annuler le retrait')}</button>`}`}</div>`
 function step(next,done,id){confirming=next;cancelled=done;showDemo();tick();$(id)?.focus({preventScroll:true})}
 if($('cancel'))$('cancel').onclick=()=>step(true,false,'confirm')
 if($('confirm'))$('confirm').onclick=()=>step(false,true,'again')
 if($('back'))$('back').onclick=()=>step(false,false,'cancel')
 if($('again'))$('again').onclick=()=>{until=Date.now()+66240000;step(false,false,'cancel')}
}
function tick(){
 const seconds=Math.max(0,Math.ceil((until-Date.now())/1000))
 document.querySelectorAll('.timer').forEach(el=>el.textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':'))
 const meter=document.querySelector('.meter i');if(meter)meter.style.width=(100-seconds/864)+'%'
}
render()
setTimeout(warmFilm,350)
setInterval(tick,1000)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
