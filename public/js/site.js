/* Parts the app shares with the website, and installing. The website itself is in lib/web.ts. */
const nameImg=c=>`<img class="nm ${c||''}" src="/img/name.webp" width="1544" height="540" alt="" draggable="false">`;
const coinBig=id=>`<span class="orb" style="--ring:url(/img/ring-${id}.webp);--dish:url(/img/dish-${id}.webp)"><span class="rim"></span><span class="disc o-${id}"><span class="lg">${LOGO[id]}</span></span></span>`;
const HOW={
 android:['Android',['Tap <b>Get the app</b>.','Tap <b>Install</b> when your phone asks.','Open Olújùmí from your home screen.']],
 iphone:['iPhone',['Open this page in <b>Safari</b> and tap <b>Share</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.','Open Olújùmí from your home screen.']],
 computer:['Computer',['Click <b>Get the app</b> in Chrome or Edge.','Click <b>Install</b>.','Open Olújùmí from your desktop or taskbar.']]};
let dev=/iphone|ipad/i.test(navigator.userAgent)?'iphone':/android/i.test(navigator.userAgent)?'android':'computer';
const how=()=>`<div class="dev" role="group" aria-label="Your device">${Object.entries(HOW).map(([k,v])=>`<button ${act('dev',k)} aria-pressed="${dev===k}" class="${dev===k?'on':''}">${v[0]}</button>`).join('')}</div><ol class="hows">${HOW[dev][1].map((x,i)=>`<li><b class="no">${i+1}</b><span>${x}</span></li>`).join('')}</ol>`;
/* Installing. Android and computers give us a real install button; iPhone does not allow one, so we show the steps.
   Pages opened inside Instagram, Facebook or LinkedIn cannot install anything, so we ask people to open the browser first. */
let installer=null;
const inSocial=/Instagram|FBAN|FBAV|LinkedInApp/i.test(navigator.userAgent);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;if($('#how2'))A.getApp()});
addEventListener('appinstalled',()=>{installer=null;shutIf();toast('Installed. Open Olújùmí from your home screen.')});
Object.assign(A,{
 getApp(){modal(`<div class="inst"><img src="/img/icon.webp" alt=""><div><h2>Olújùmí</h2><p class="mu">Where greatness happens</p></div></div>${inSocial?`<p class="lead">Open this page in ${dev==='iphone'?'Safari':'Chrome'} first.</p><p class="note">You are inside another app, and it cannot install anything. Tap the three dots at the top, then choose to open in your browser.</p>`:installer?`<p class="note">It opens full screen like any other app and takes very little space.</p>${btn('Install',act('install'),'big')}`:`<div id="how2">${how()}</div>${dev==='iphone'?'':'<p class="note">If you do not see an install button, open your browser menu and choose Install app or Add to Home screen.</p>'}`}`)},
 dev(k){dev=k;const a=$('#how'),b=$('#modal').open&&$('#how2');if(a)a.innerHTML=how();if(b)A.getApp();$(`${b?'#how2':'#how'} [aria-pressed=true]`)?.focus({preventScroll:true})},
 async install(){if(!installer)return A.getApp();const p=installer;installer=null;p.prompt();const{outcome}=await p.userChoice;if(outcome==='accepted')shutIf();else A.getApp()},
 web(){intro='quick';go('home')}});
/* The coins lean towards the pointer, like something you can pick up */
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{const o=e.target.closest?.('.orbb:not(.mv),.band')?.querySelector('.orb'),p=addEventListener.o;if(p&&p!==o){p.style.setProperty('--ty','0deg');p.style.setProperty('--tx','0deg')}addEventListener.o=o;if(!o||calm())return;const r=o.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));o.style.setProperty('--ty',c((e.clientX-r.left-r.width/2)/r.width)*20+'deg');o.style.setProperty('--tx',-c((e.clientY-r.top-r.height/2)/r.height)*20+'deg')},{passive:true});
