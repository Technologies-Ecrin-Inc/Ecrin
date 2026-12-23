
const paths={send:'M5 19 19 5M6 5h13v13',receive:'M19 5 5 19m13 0H5V6',swap:'M3 8h17l-4-4m5 12H4l4 4',protect:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M9 12l2 2 4-5',eye:'M2 12Q12 -2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',closed:'M3 3l18 18M3 12q5 8 12 6M3 12l4-5M11 5q7 0 11 7l-3 4',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',wallet:'M19 6V4L5 6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h15V7H5M21 11h-6v5h6z',safe:'M12 2 21 12 12 22 3 12z M12 8 15 12 12 16 9 12Z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',drop:'M6 9l6 6 6-6',copy:'M8 8h12v13H8zM4 16H3V3h12v1',find:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',tune:'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0M13 17a2 2 0 1 1 4 0 2 2 0 1 1-4 0',check:'M4 12l5 5L20 6',plus:'M12 4v16M4 12h16',alert:'M12 3 2 21h20zM12 10v4m0 3v.1',site:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3q8 9 0 18-8-9 0-18',bell:'M4 17h16q-2-2-2-7a6 6 0 0 0-12 0q0 5-2 7M10 20q2 3 4 0',gear:'M9 4l1-2h4l1 2 2 1 2-.1 2 3.5-1.5 2v3l1.5 2-2 3.5-2-.1-2 1-1 2h-4l-1-2-2-1-2 .1-2-3.5 1.5-2v-3l-1.5-2L5 5l2 .1zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',x:'M6 6l12 12M18 6 6 18',list:'M4 6h16M4 12h16M4 18h10',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7',bars:'M4 19v-7M10 19V5m6 14V9m5 10H2'}
const ico=(key,n=21)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`
const GFX={"eth": "<svg viewBox=\"0 0 32 32\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#627EEA\"></circle><path d=\"M16 4.5v8.6l7.3 3.3z\" fill=\"#fff\" fill-opacity=\".6\"></path><path d=\"M16 4.5L8.7 16.4l7.3-3.3z\" fill=\"#fff\"></path><path d=\"M16 21.9v5.6l7.3-10.1z\" fill=\"#fff\" fill-opacity=\".6\"></path><path d=\"M16 27.5v-5.6l-7.3-4.5z\" fill=\"#fff\"></path><path d=\"M16 20.6l7.3-4.2-7.3-3.3z\" fill=\"#fff\" fill-opacity=\".2\"></path><path d=\"M8.7 16.4l7.3 4.2v-7.5z\" fill=\"#fff\" fill-opacity=\".6\"></path></svg>", "usdc": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#2775CA\"></circle><g fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\"><path stroke-width=\"1.7\" d=\"M12.6 7.4a9.4 9.4 0 0 0 0 17.2M19.4 7.4a9.4 9.4 0 0 1 0 17.2\"></path><path stroke-width=\"1.9\" d=\"M16 8.6v14.8M19.3 12.6c-.4-1.3-1.6-2.1-3.3-2.1-1.9 0-3.3 1-3.3 2.5 0 3.6 6.8 2 6.8 5.9 0 1.6-1.5 2.7-3.5 2.7-1.9 0-3.3-.9-3.7-2.4\"></path></g></svg>", "sol": "<svg viewBox=\"0 0 32 32\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"ecrin-solg\" x1=\"30\" y1=\"300\" x2=\"370\" y2=\"10\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#9945FF\"></stop><stop offset=\".5\" stop-color=\"#5497D5\"></stop><stop offset=\"1\" stop-color=\"#19FB9B\"></stop></linearGradient></defs><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#000\"></circle><g transform=\"translate(7 8.9) scale(.04526 .04556)\"><path fill=\"url(#ecrin-solg)\" d=\"M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1zM64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1zM333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1z\"></path></g></svg>", "sui": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\"><g clip-path=\"url(#SUI__a)\"><path fill=\"#4BA2FF\" d=\"M24 0H0v24h24z\"></path><path fill=\"#fff\" d=\"M15.67 10.674a4.84 4.84 0 0 1 1.021 2.983 4.86 4.86 0 0 1-1.05 3.021l-.056.07-.014-.094a5 5 0 0 0-.047-.23c-.33-1.473-1.393-2.739-3.152-3.764-1.186-.687-1.868-1.515-2.047-2.457a3.6 3.6 0 0 1 .14-1.75c.135-.44.343-.854.617-1.223l.687-.857a.295.295 0 0 1 .461 0zm1.082-.856L12.17 4.082a.215.215 0 0 0-.263-.06.2.2 0 0 0-.075.06l-4.584 5.74-.014.014a6.3 6.3 0 0 0-1.35 3.915C5.883 17.201 8.62 20 12 20s6.117-2.8 6.117-6.249a6.3 6.3 0 0 0-1.35-3.915zm-8.408.837.41-.513.013.094.033.226c.268 1.426 1.214 2.612 2.8 3.53 1.379.804 2.178 1.726 2.409 2.738.094.423.113.837.07 1.2v.023l-.018.01c-.64.32-1.346.485-2.061.484-2.588 0-4.691-2.145-4.691-4.79a4.83 4.83 0 0 1 1.035-3.002\"></path></g><defs><clipPath id=\"SUI__a\"><path fill=\"#fff\" d=\"M0 0h24v24H0z\"></path></clipPath></defs></svg>", "btc": "<svg viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#F7931A\"></circle><path d=\"M46.11 27.441c.636-4.258-2.606-6.547-7.039-8.074l1.438-5.768-3.512-.875-1.4 5.616c-.922-.23-1.87-.447-2.812-.662l1.41-5.653-3.509-.875-1.439 5.766c-.764-.174-1.514-.346-2.242-.527l.004-.018-4.842-1.209-.934 3.75s2.605.597 2.55.634c1.422.355 1.68 1.296 1.636 2.042l-1.638 6.571c.098.025.225.061.365.117l-.37-.092-2.297 9.205c-.174.432-.615 1.08-1.609.834.035.051-2.552-.637-2.552-.637l-1.743 4.019 4.57 1.139c.85.213 1.683.436 2.502.646l-1.453 5.835 3.507.875 1.44-5.772c.957.26 1.887.5 2.797.726L27.504 50.8l3.511.875 1.453-5.823c5.987 1.133 10.49.676 12.384-4.739 1.527-4.36-.075-6.875-3.226-8.515 2.294-.531 4.022-2.04 4.483-5.157zM38.087 38.69c-1.086 4.36-8.426 2.004-10.807 1.412l1.928-7.729c2.38.594 10.011 1.77 8.88 6.317zm1.085-11.312c-.99 3.966-7.1 1.951-9.083 1.457l1.748-7.01c1.983.494 8.367 1.416 7.335 5.553z\" fill=\"#fff\"></path></svg>", "base": "<svg viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#1256fb\"/><path fill=\"white\" d=\"M6 15a10 10 0 1 1 0 2h12v-2z\"/></svg>"}
const logo=(k,b='')=>`<span class="coin">${GFX[k]}${b?`<span class="badge">${GFX[b]}</span>`:''}</span>`
const $=s=>document.querySelector(s),F=$('#frame'),ui=$('#ui'),pick=$('#pick'),sz=$('#size')
let fr=false,light=false,large=false,hidden=false,k='pending',historyStack=[],end=Date.now()+8052000
const T=(a,b)=>fr?b:a,mask=a=>hidden?'••••':a,format=(x,n=2)=>Number(x).toLocaleString(fr?'fr-CA':'en-US',{minimumFractionDigits:n,maximumFractionDigits:n}),money=(x,n=2)=>mask(fr?format(x,n)+' $':'$'+format(x,n)),amt=x=>mask((fr?String(x).replace('.',','):x)+' ETH')
const names={pending:['Withdrawal in progress','Retrait en cours'],reminder:['Home · Withdrawal','Accueil · Retrait'],home:['Home','Accueil'],safe:['Safe','Safe'],activity:['Activity','Activité'],coin:['Ethereum','Ethereum'],protect:['Protect','Protéger'],withdraw:['Withdraw','Retirer'],send:['Send','Envoyer'],receive:['Receive','Recevoir'],swap:['Swap','Échanger'],cancel:['Cancel withdrawal','Annuler le retrait']}
const name=i=>names[i]?.[+fr]||i
function btn(to,text=name(to),cls='',aria=''){return `<button data-to="${to}" class="${cls}" ${aria?'aria-label="'+aria+'"':''}>${text}</button>`}
// Short labels share an optical centre. Long decisions stay text only.
paths.protect='M12 2.4c2.6 1.8 5.35 2.7 8 3.2v5.45c0 4.65-3 8.1-8 10.55-5-2.45-8-5.9-8-10.55V5.6c2.65-.5 5.4-1.4 8-3.2Z M9 11.5l3-3.6 3 3.6-3 3.6Z'
paths.withdraw='M12 3v12m-4.5-4.5L12 15l4.5-4.5M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2'
paths.undo='M8.25 4.5 3.5 9.25 8.25 14M4 9.25h10.5a5.65 5.65 0 0 1 0 11.3H11'
const pill=(id,cls='',text=name(id))=>{
 const glyph=({protect:'protect',protected:'protect',withdraw:'withdraw',cancel:'undo'})[id.split(':')[0]]
 return btn(id,(glyph?ico(glyph,19):'')+'<span>'+text+'</span>','pill '+cls)
}
const icon=(id,key,a)=>btn(id,ico(key),'',a)
const row=(a,b,cls='')=>`<div class="pair ${cls}">${a}${b}</div>`
const audit=()=>`<div class="audit">${T('Early access · Not audited','Accès anticipé · Non audité')}</div>`
const delay=()=>btn('rules',ico('clock',18)+T('24 h withdrawal delay','Délai de retrait de 24 h'),'delay')
const gem=()=>`<div class="diamond center"><svg class="gem" viewBox="62 0 266 270" fill="none"><defs><radialGradient id="bloom"><stop stop-color="#5c8eff" stop-opacity=".28"/><stop offset="1" stop-color="#5c8eff" stop-opacity="0"/></radialGradient><linearGradient id="edge" x2=".9" y2=".7"><stop stop-color="#6384f0"/><stop offset=".44" stop-color="#bbd6ff"/><stop offset=".8" stop-color="#6384f0"/><stop offset="1" stop-color="#bbd6ff"/></linearGradient><path id="d" pathLength="100" d="M195 12Q202 12 210 21L302 120Q315 135 302 150L210 249Q195 267 180 249L88 150Q75 135 88 120L180 21Q188 12 195 12Z"/></defs><ellipse cx="195" cy="135" rx="180" ry="135" fill="url(#bloom)"/><g stroke="url(#edge)"><use href="#d" opacity=".15" transform="translate(-15.6 -10.8) scale(1.08)"/><use href="#d" opacity=".28" transform="translate(-7.8 -5.4) scale(1.04)"/><use href="#d" opacity=".12" stroke-width="6"/><use href="#d" stroke-width="1.15"/><use href="#d" opacity=".21" transform="translate(11.7 8.1) scale(.94)"/></g><use class="edgeTint" href="#d" stroke="#a4c5ff" stroke-width="1.4" stroke-dasharray="14 86" stroke-dashoffset="-43" opacity=".9"/><use class="spark" href="#d" stroke="#bbd6ff" stroke-linecap="round" stroke-width="2" stroke-dasharray="5 95"/><use opacity="0" href="#d" stroke-linecap="round"/></svg><small>${T('In your Safe','Dans le Safe')}</small><b>${money(safeUSD)}</b></div>`
const clock=()=>`<span class="timer" role="timer"></span>`
function assets(s){return [['eth','Ethereum',s?safeETH:1.8,'ETH',s?safeUSD-safeCash:6120],['usdc','USD Coin',s?safeCash:3260,'USDC',s?safeCash:3260],['btc','Bitcoin',.02,'BTC',1900],['sol','Solana',7,'SOL',1190],['sui','Sui',5,'SUI',10]].slice(0,s?2:5).map(([i,n,q,u,v])=>btn(i==='eth'?'coin':i,logo(i)+`<span><b>${n}</b><small>${mask((q===safeETH&&s?local(safeString):format(q,q<1?2:q<2?1:0))+' '+u)}</small></span><b>${money(v)}</b>`,'list')).join('')}
function actions(ids){return '<div class="actions">'+ids.map(i=>btn(i,'<i>'+ico(i==='withdraw'?'receive':i)+'</i>'+name(i),i==='protect'?'protectIcon':'')).join('')+'</div>'}
function home(){return `<div class="balance center"><div class="amount">${money(12480).replace(/([.,]00)/,'<em>$1</em>')}</div><small>${hidden?'••••':`<span class="mint">+${money(253.1)} &nbsp; +${format(2.07)}%</span> &nbsp; ${T('this week','cette semaine')}`}</small></div>
<div class="split row">${btn('wallet','<span class="muted">Wallet</span><b>'+money(12480-safeUSD,safeUSD%1?2:0)+'</b>')}<i></i>${btn('safe','<span class="muted">Safe</span><b>'+money(safeUSD,safeUSD%1?2:0)+'</b>')}</div>
${actions(['send','receive','swap','protect'])}
${live.length?btn('current',ico('clock',19)+'<span class="text"><b>'+T('Safe withdrawal','Retrait du Safe')+'</b><small>'+(live.length>1?T('Multiple requests','Plusieurs retraits'):quantity(live[0])+T(' to Wallet',' vers Wallet'))+'</small></span>'+(live[0].ready?'<b class="mint">'+T('Ready','Prêt')+'</b>':timer(live[0]))+ico('next',15),'remind'):''}
${row(T('Assets','Actifs'),btn('filter',T('All networks','Tous les réseaux')+ico('tune',16),'muted'),'title')}${assets(false)}`}
Object.assign(names,{
 ready:['Ready to release','Prêt à libérer'],kept:['Withdrawal cancelled','Retrait annulé'],many:['Three withdrawals','Trois retraits'],
 confirmProtect:['Review protection','Vérifier la protection'],protected:['Protection confirmed','Protection confirmée'],
 confirmWithdraw:['Review withdrawal','Vérifier le retrait'],requested:['Withdrawal requested','Retrait demandé'],
 empty:['Empty Wallet','Wallet vide'],emptySafe:['Empty Safe','Safe vide'],newSafe:['No Safe yet','Aucun Safe'],loading:['Loading','Chargement'],offline:['Offline','Hors ligne'],missing:['Balance unavailable','Solde indisponible'],private:['Hidden balances','Soldes masqués'],precise:['Long balances','Grands soldes'],release:['Release','Libérer'],released:['Withdrawal released','Retrait libéré'],rules:['Withdrawal delay','Délai de retrait'],wallet:['Wallet','Wallet']
})
const sequence='pending reminder ready kept many cancel release released home coin safe protect confirmProtect protected withdraw confirmWithdraw requested empty emptySafe newSafe loading offline missing private precise activity rules wallet send receive swap'.split(' ')
let safeCash=500,live=[],selected=0,raw='0.1',safeETH=1.2,safeUSD=4580,safeString='1.2',last=null,anim=null,beat=null
const local=s=>fr?s.replace('.',','):s
const sample=(v='0.1',secs=8052,coin='eth',to='Wallet')=>({v,until:Date.now()+secs*1000,ready:secs===0,coin,to})
const quantity=r=>mask(local(r.v)+' '+r.coin.toUpperCase())
const who=r=>r.to==='Wallet'?T('To your Wallet','Vers votre Wallet'):T('To ','Vers ')+r.to
const current=()=>live.length>1?'many':live[0]?.ready?'ready':live.length?'pending':'safe'
const timer=r=>`<span class="timer" data-until="${r.until}" role="timer"></span>`
const info=(t,v)=>row('<small>'+t+'</small>','<b>'+v+'</b>','info')
const msg=s=>'<p>'+s+'</p>'
const buttons=items=>'<div class="row double">'+items+'</div>'
const actionPair=()=>buttons(pill('protect','protect')+pill('withdraw'))
function tick(){
 let now=Date.now(),changed=false
 for(const r of live)if(!r.ready&&now>=r.until){r.ready=true;changed=true}
 if(changed){if(k==='pending')k='ready';if(['reminder','home','ready','many','activity'].includes(k)){let y=$('main').scrollTop,focus=document.activeElement?.dataset.to;render('event',y);if(focus)ui.querySelector('[data-to="'+focus+'"]')?.focus({preventScroll:true});return}}
 ui.querySelectorAll('.timer').forEach(el=>{
 let t=Math.max(0,Math.ceil((+el.dataset.until-now)/1000))
 el.textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(i=>String(i).padStart(2,'0')).join(':')})
 ui.querySelectorAll('.bar i').forEach(el=>el.style.width=Math.min(100,Math.max(0,100-(+el.dataset.until-now)/864000))+'%')
}
function request(r,i){
 const cancel=pill('cancel:'+i,'cancel',r.ready?T('Cancel','Annuler'):name('cancel'))
 return `<section class="request"><div class="asset">${logo(r.coin)}<div><b class="${quantity(r).length>17?'fine':''}">${exact(quantity(r))}</b><small>${who(r)} · Ethereum</small></div></div>
 ${r.ready?`<div class="time"><b class="mint">${name('ready')}</b>${msg(T('It stays in your Safe until you release it.','Les fonds restent dans le Safe.'))}</div>${buttons(cancel+pill('release:'+i,'solid',name('release')))}`:
 row('<small>'+T('Ready to release in','Libérable dans')+'</small>','<b>'+timer(r)+'</b>','time')+`<div class="bar"><i data-until="${r.until}"></i></div>`+cancel}</section>`
}
function safePage(){
 const create=k==='newSafe',empty=create||k==='emptySafe'
 if(create)return `<div class="center detail"><div class="diamond" style="height:164px;width:100%;display:grid;place-items:center"><svg class="gem" viewBox="62 0 266 270" fill="none"><defs><radialGradient id="bloom"><stop stop-color="#5c8eff" stop-opacity=".28"/><stop offset="1" stop-color="#5c8eff" stop-opacity="0"/></radialGradient><linearGradient id="edge" x2=".9" y2=".7"><stop stop-color="#6384f0"/><stop offset=".44" stop-color="#bbd6ff"/><stop offset=".8" stop-color="#6384f0"/><stop offset="1" stop-color="#bbd6ff"/></linearGradient><path id="d" pathLength="100" d="M195 12Q202 12 210 21L302 120Q315 135 302 150L210 249Q195 267 180 249L88 150Q75 135 88 120L180 21Q188 12 195 12Z"/></defs><ellipse cx="195" cy="135" rx="180" ry="135" fill="url(#bloom)"/><g stroke="url(#edge)"><use href="#d" opacity=".15" transform="translate(-15.6 -10.8) scale(1.08)"/><use href="#d" opacity=".28" transform="translate(-7.8 -5.4) scale(1.04)"/><use href="#d" opacity=".12" stroke-width="6"/><use href="#d" stroke-width="1.15"/><use href="#d" opacity=".21" transform="translate(11.7 8.1) scale(.94)"/></g><use class="edgeTint" href="#d" stroke="#a4c5ff" stroke-width="1.4" stroke-dasharray="14 86" stroke-dashoffset="-43" opacity=".9"/><use class="spark" href="#d" stroke="#bbd6ff" stroke-linecap="round" stroke-width="2" stroke-dasharray="5 95"/><use opacity="0" href="#d" stroke-linecap="round"/></svg>${ico('lock',32)}</div><h2>${T('Open your Safe','Ouvrez votre Safe')}</h2>${msg(T('Choose how long withdrawals wait. You can cancel before release.','Choisissez le délai de retrait. Vous pouvez annuler avant la libération.'))}</div>`+info(T('Example delay','Exemple de délai'),'24 h')
 return gem()+'<div class="safeBody">'+delay()+live.map(request).join('')+(empty?`<div class="center copy"><h2>${T('Your Safe is empty','Votre Safe est vide')}</h2>${msg(T('Move funds here from your Wallet to add a withdrawal delay.','Déplacez des fonds du Wallet ici pour ajouter un délai de retrait.'))}</div>`:
 `<div class="pad">${actionPair()}</div><h3 class="title">${T('Protected assets','Actifs protégés')}</h3>${assets(true)}`+btn('rules',T('Withdrawal rules','Règles de retrait')+ico('next'),'full')+btn('activity',name('activity')+ico('next'),'full'))+'</div>'
}
const unit=10n**18n
const units=s=>{let [i,d='']=s.replace(',','.').split('.');return BigInt(i||'0')*unit+BigInt(d.padEnd(18,'0'))}
const decimal=n=>(n/unit)+'.'+String(n%unit).padStart(18,'0').replace(/0+$/,'')
const clean=n=>decimal(n).replace(/\.$/,'')
const available=()=>{let n=units(safeString);return k==='protect'?units('1.64')-n:live.filter(r=>r.coin==='eth').reduce((v,r)=>v-units(r.v),n)}
const count=v=>amt(clean(v))
const worth=v=>money(Number(v)*3400)
const exact=v=>v.length>17?v.replace(/ (ETH|USDC)$/,'<span class="symbol">$1</span>'):v
const hero=(v,sub='Ethereum',coin='eth')=>`<div class="center detail">${logo(coin)}<div class="amount number ${v.length>17?'fine':''}">${exact(v)}</div><small>${sub}</small></div>`
function ethereum(){
 const protectedN=units(safeString),spend=units('1.64')-protectedN
 const network=(n,i,a,b)=>`<div class="network"><div class="row">${logo(i)}${n}</div>${[['Wallet',a],['Safe',b]].map(([t,v])=>`<div class="pair info"><small>${t}</small><b>${count(v)}</b><b>${worth(clean(v))}</b></div>`).join('')}</div>`
 return hero(money(6120),amt(1.8)+' · '+T('All networks','Tous les réseaux'))+info(T('Available in Wallet','Dans le Wallet'),count(units('1.8')-protectedN))+info(T('In your Safe','Dans le Safe'),count(protectedN))+actions(['send','receive','swap'])+'<h3 class="title">'+T('By network','Par réseau')+'</h3>'+network('Ethereum','eth',spend,protectedN)+network('Base','base',units('.16'),0n)+info(T('Market price','Prix du marché'),money(3400))
}
function validate(){
 const s=$('input').value,ok=/^(?:\d+(?:[.,]\d{0,18})?|[.,]\d{1,18})$/.test(s),v=ok?units(s):0n
 let err=ok&&v>0n&&k==='protect'&&v+units('.0003')>available()?T('Leave 0.0003 ETH for the fee.','Gardez 0,0003 ETH pour les frais.'):!ok&&s?T('Use up to 18 decimal places.','Utilisez au plus 18 décimales.'):v>available()?T('Above the available balance.','Solde disponible insuffisant.'):''
 $('#error').textContent=err;$('.tray button').disabled=!!err||!v
 $('input').style.fontSize=s.length>14?'1em':s.length>8?'1.3em':'1.9em'
 if(!err&&v)raw=clean(v)
}
function flow(){
 const put=['protect','confirmProtect','protected'].includes(k),entry=['protect','withdraw'].includes(k),done=['protected','requested'].includes(k)
 const from=put?'Wallet':'Safe',to=put?'Safe':'Wallet'
 const details=info(T('From','De'),from)+info(T('To','Vers'),to)+info(T('Network','Réseau'),'Ethereum')
 const explanation=put?T('The 24 h delay applies when you withdraw from your Safe.','Le délai de 24 h s’applique aux retraits du Safe.'):T('After 24 h you can release the funds. Until then, they stay in your Safe.','Après 24 h, vous pouvez libérer les fonds. Ils restent dans le Safe jusque-là.')
 if(entry)return `<div class="range center"><label for="value">${T('Amount in ETH','Montant en ETH')}</label><input id="value" inputmode="decimal" autocomplete="off" maxlength="24" value="${local(raw)}"><p id="error" class="accent" role="status"></p>${btn('max',T('Available','Disponible')+' · '+count(available()),'muted')}</div>`+details+'<div class="copy">'+msg(explanation)+'</div>'
 if(done)return result(put?T('Added to your Safe','Ajout au Safe confirmé'):name('requested'),amt(raw),put?T('Your Safe now holds','Solde actuel du Safe')+' '+money(safeUSD)+'.':T('You can cancel before release.','Vous pouvez annuler avant la libération.'))+details+delay()
 return hero(amt(raw),worth(raw))+details+'<div class="receipt">'+info(T('Withdrawal delay','Délai de retrait'),'24 h')+info(T('Estimated network fee','Frais de réseau estimés'),amt(.0003))+'</div>'+msg(explanation)
}
function result(title,value,sub){return `<div class="center sent"><span class="result">${ico('check',28)}</span><h2>${title}</h2><div class="bigValue ${value.length>17?'fine':''}">${exact(value)}</div>${msg(sub)}</div><div class="receipt"></div>`}
function decision(){
 const cancel=['cancel','kept'].includes(k),r=last||live[selected]||sample()
 const facts=info(T('Destination','Destination'),r.to)+info(T('Network','Réseau'),'Ethereum')
 if(k==='kept'||k==='released')return result(name(k),quantity(r),cancel?T('The funds stayed in your Safe.','Les fonds sont restés dans votre Safe.'):T('Sent to ','Envoyé vers ')+r.to)+facts
 return hero(quantity(r),who(r),r.coin)+facts+'<div class="copy">'+msg(cancel?T('This stops the withdrawal. The funds stay in your Safe.','Le retrait sera annulé. Les fonds resteront dans le Safe.'):T('Release sends these funds now. You cannot undo it.','Les fonds seront envoyés maintenant. Cet envoi est définitif.'))+'</div>'
}
function other(){
 if(['send','receive','swap'].includes(k)){
 const from=units('1.64')-units(safeString),isSwap=k==='swap',isReceive=k==='receive'
 return hero(isReceive?'ETH':count(from),isReceive?T('Account 1 · Ethereum','Compte 1 · Ethereum'):T('Available on Ethereum','Disponible sur Ethereum'))+
 info(T('Network','Réseau'),'Ethereum')+(isReceive?info(T('Asset','Actif'),'ETH'):isSwap?info(T('You pay','Vous payez'),'ETH')+info(T('You receive','Vous recevez'),'USDC'):info(T('From','De'),'Wallet'))+'<div class="copy">'+msg(T('Preview only. No transfer or trade is made.','Aperçu seulement. Aucun envoi ou échange.'))+'</div>'
 }
 if(k==='empty')return `<div class="center copy"><div class="amount">${money(0)}</div><div class="iconCircle">${ico('wallet',30)}</div><h2>${T('Your Wallet is empty','Votre Wallet est vide')}</h2>${msg(T('Choose a coin and network to receive your first funds.','Choisissez un actif et un réseau pour recevoir vos premiers fonds.'))}</div>`
 if(k==='loading')return `<div class="center placeholder"><div class="skeleton"></div><p role="status">${T('Updating balances…','Mise à jour des soldes…')}</p></div>`+Array(4).fill('<div class="block"><div class="skeleton"></div></div>').join('')
 if(k==='offline'||k==='missing')return `<div class="center detail"><div class="iconCircle">${ico('clock',28)}</div><h2>${k==='offline'?T('You’re offline','Hors ligne'):name('missing')}</h2>${k==='offline'?'<div class="amount">'+money(12480)+'</div>'+msg(T('Saved at 09:32 · All networks','Enregistré à 9 h 32 · Tous les réseaux')):''}${msg(T('Reconnect to check your balance before moving funds.','Reconnectez-vous pour vérifier votre solde avant tout transfert.'))}</div>`
 if(k==='precise')return `<div class="center detail"><small>${T('Total value','Valeur totale')}</small><div class="bigValue number">${money(123456789.09)}</div></div><div class="block">${hero(amt('0.000000000000000123'),T('Less than one cent','Moins d’un cent'))}</div>`
 if(k==='activity')return (live.length?live.map(request).join(''):'')+info(T('Received · Base','Reçu · Base'),mask('500 USDC'))+info(T('Sent · Ethereum','Envoyé · Ethereum'),amt(.1))
 if(k==='rules')return hero('24 h')+msg(T('For this withdrawal, the wait starts when you request it. You can cancel any time before release.','Pour ce retrait, le délai commence à la demande. Vous pouvez annuler avant la libération.'))
 if(k==='wallet')return hero(money(12480-safeUSD),T('Available in Wallet','Dans le Wallet'),'eth')+'<h3 class="title">Ethereum</h3>'+info('Ethereum',count(units('1.64')-units(safeString)))+info('Base',amt(.16))
 return ''
}
function footer(){
 const reviews={protect:'confirmProtect',withdraw:'confirmWithdraw'}
 if(['swap','receive','send'].includes(k))return pill('back','solid',T('Back','Retour'))
 if(k==='coin')return units(safeString)>0n?actionPair():pill('protect','protect')
 if(reviews[k])return pill(reviews[k],k==='protect'?'protect':'solid',T('Review','Vérifier'))
 if(k==='confirmProtect')return pill('protected','protect',name('protect'))
 if(k==='confirmWithdraw')return pill('requested','solid',T('Request withdrawal','Demander le retrait'))
 if(k==='cancel')return pill('kept','solid',T('Confirm cancellation','Confirmer l’annulation'))
 if(k==='release')return pill('released','solid',T('Confirm release','Confirmer la libération'))
 if(['requested','protected','kept','released'].includes(k))return pill('current','solid',T('View Safe','Voir le Safe'))
 if(k==='emptySafe')return pill('protect','protect')
 if(k==='newSafe')return pill('emptySafe','solid',T('Open my Safe','Ouvrir mon Safe'))
 if(['send','receive','swap'].includes(k)){
 const from=units('1.64')-units(safeString),isSwap=k==='swap',isReceive=k==='receive'
 return hero(isReceive?'ETH':count(from),isReceive?T('Account 1 · Ethereum','Compte 1 · Ethereum'):T('Available on Ethereum','Disponible sur Ethereum'))+
 info(T('Network','Réseau'),'Ethereum')+(isReceive?info(T('Asset','Actif'),'ETH'):isSwap?info(T('You pay','Vous payez'),'ETH')+info(T('You receive','Vous recevez'),'USDC'):info(T('From','De'),'Wallet'))+'<div class="copy">'+msg(T('Preview only. No transfer or trade is made.','Aperçu seulement. Aucun envoi ou échange.'))+'</div>'
 }
 if(k==='empty')return pill('receive','solid')
 if(k==='missing'||k==='offline')return pill('retry','solid',T('Retry','Réessayer'))
 return ''
}
function render(dir='',scroll=0){
 const h=['home','reminder','private'].includes(k),s=['pending','safe','ready','many','newSafe','emptySafe'].includes(k)
 F.className=[light?'light':'',large?'large':'',sz.selectedIndex===1?'short':''].join(' ')
 const [w,y]=sz.value.split(' × ');F.style.setProperty('--w',w+'px');F.style.setProperty('--h',y+'px')
 const eye=icon('eye',hidden?'closed':'eye',T('Hide or show balances','Masquer ou afficher les soldes'))
 let head=h?btn('account','<svg viewBox="0 0 24 24" width="24" fill="currentColor"><path d="M12 1 21.4 12 12 23 2.6 12Z" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9" fill="none"/><path d="M12 7.4 16 12 12 16.6 8 12Z"/></svg>'+T('Account 1','Compte 1')+ico('drop',15),'acc')+'<div class="row">'+eye+icon('search','find',T('Search','Chercher'))+icon('settings','gear',T('Settings','Réglages'))+'</div>':icon('back','back',T('Back','Retour'))+'<b>'+(s?'Safe':name(k))+'</b>'+eye
 if(['kept','released','protected','requested'].includes(k))head=head.replace('<b>'+name(k)+'</b>','<b>Safe</b>')
 if(['protect','withdraw','confirmWithdraw','confirmProtect','cancel','release'].includes(k))head=head.slice(0,head.lastIndexOf('<button'))+icon('close','x',T('Close','Fermer'))
 const body=h?home():s?safePage():k==='coin'?ethereum():['withdraw','protect','confirmProtect','confirmWithdraw','protected','requested'].includes(k)?flow():['cancel','release','kept','released'].includes(k)?decision():other()
 const nav='<nav>'+['home','safe','activity'].map((n,i)=>btn(n,ico(['wallet','safe','clock'][i])+name(n),[h,s,k==='activity'][i]?'on':'')).join('')+'</nav>'
 const foot=footer()
 ui.innerHTML='<header>'+head+'</header><main tabindex="-1" class="'+(s&&live.length?'active':'')+'">'+body+'</main>'+(s?audit():'')+(foot?'<div class="tray">'+foot+'</div>':'')+((s||h||k==='activity')?nav:'')
 document.documentElement.lang=fr?'fr':'en'
 pick.innerHTML=sequence.map(i=>'<option value="'+i+'">'+name(i)+'</option>').join('')
 pick.value=k;$('#lang').textContent=fr?'EN':'FR';$('#theme').textContent=light?T('Dark','Sombre'):T('Light','Clair');$('#type').textContent=large?'Aa −':'Aa +'
 $('#caption').textContent=T('Design preview · Sample balances only · No transactions','Aperçu · Soldes fictifs · Aucune transaction')
 if($('input')){$('input').oninput=validate;validate()}
 $('main').scrollTop=scroll
 if(dir==='open'||dir==='back')$('main').focus({preventScroll:true})
 anim?.cancel();beat?.cancel()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const open=dir==='open'
 if(dir&&dir!=='event')anim=($('.safeBody')||$('main')).animate([{opacity:.45,transform:'translateY('+(open?6:-4)+'px)'},{opacity:1,transform:'none'}],{duration:open?240:200,easing:'cubic-bezier(.2,.75,.2,1)'})
 if(dir==='event'&&$('.gem'))beat=$('.gem').animate([{opacity:.6,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.75,.2,1)'})
 }
 tick()
}
function go(i){
 hidden=i==='private';historyStack=[];raw='0.1';last=null;selected=0;safeString=i==='protected'?'1.3':i==='released'?'1.1':['newSafe','emptySafe'].includes(i)?'0':'1.2';safeETH=Number(safeString);safeCash=safeETH?500:0;safeUSD=safeCash+safeETH*3400
 live=['ready','release'].includes(i)?[sample('0.1',0)]:['pending','reminder','requested','cancel','activity'].includes(i)?[sample('0.1',i==='requested'?86400:8052)]:i==='many'?[sample('0.1',0),sample('200',8052,'usdc'),sample('0.04',35130,'eth','0x62a4…D091')]:[]
 k=i;render()
}
function back(){
 const [a,y]=historyStack.pop()||[live.length?'reminder':'home',0]
 k=['safe','pending','ready','many'].includes(a)?current():a;render('back',y)
}
function change(v){safeString=clean(v);safeETH=Number(safeString);safeUSD=safeCash+safeETH*3400}
function route(id){
 let [i,n]=id.split(':')
 if(i==='eye'){hidden=!hidden;const y=$('main').scrollTop;render('',y);$('[data-to="eye"]').focus({preventScroll:true});return}
 if(i==='back')return back()
 if(i==='close'){k=historyStack.find(a=>['home','reminder','safe','pending','many','coin','ready','emptySafe'].includes(a[0]))?.[0]||current();historyStack=[];return render('back')}
 if(i==='max'){$('input').value=local(clean(k==='protect'&&available()>units('.0003')?available()-units('.0003'):available()));validate();return}
 if(i==='retry'){go('loading');setTimeout(()=>{if(k==='loading')go('home')},720);return}
 if(i==='current'||i==='safe')i=safeUSD===0?'emptySafe':current()
 if(i==='emptySafe')return go(i)
 if(i==='home')i=live.length?'reminder':'home'
 if(!sequence.includes(i)){const el=$('#caption');el.textContent=T('Preview ends here · No action taken','Fin de l’aperçu · Aucune action');el.scrollIntoView({block:'nearest'});return}
 if(['protect','withdraw'].includes(i)){if(hidden){$('#caption').textContent=T('Show balances first to review the amount.','Affichez les soldes pour vérifier le montant.');$('#caption').scrollIntoView({block:'nearest'});return}raw='0.1'}
 if(['release','cancel'].includes(i)){selected=Number(n);last=null}
 let event=false
 if(['kept','released'].includes(i)){
 last=live[selected];if(!last||i==='released'&&!last.ready)return
 if(i==='released'){if(last.coin==='eth')change(units(safeString)-units(last.v));else{safeCash-=Number(last.v);change(units(safeString))}}
 live.splice(selected,1)
 }
 if(i==='protected')change(units(safeString)+units(raw))
 if(i==='requested')live.push(sample(raw,86400))
 if(['protected','kept','released','requested'].includes(i)||['protected','kept','released','requested'].includes(k)){historyStack=[];event=['protected','kept','released','requested'].includes(k)}
 else historyStack.push([k,$('main').scrollTop])
 k=i;render(event?'event':'open')
}
ui.onclick=e=>{const b=e.target.closest('button');if(b)route(b.dataset.to)}
pick.onchange=()=>go(pick.value)
sz.onchange=()=>render()
$('#lang').onclick=()=>{fr=!fr;render()}
$('#theme').onclick=()=>{light=!light;render()}
$('#type').onclick=()=>{large=!large;render()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')back()})
go('pending')
setInterval(tick,1000)
