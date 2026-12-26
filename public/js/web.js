/* The website: the opening, the scroll scenes, the menu, installing and signing in.
   One loop drives every scene, only while something on screen is moving, and only with position, size and fade. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],H=document.documentElement,on=H.classList.contains('js');
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),out=p=>1-(1-p)**3,io=p=>p<.5?4*p**3:1-(-2*p+2)**3/2,mix=(a,b,p)=>a+(b-a)*p;
const say=t=>{const e=$('#say');e.textContent=t;e.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>e.classList.remove('on'),3600)};

/* ---------- The opening: every time the website is opened, on any page ---------- */
let seen=0;try{seen=localStorage.getItem('olujumi-seen');localStorage.setItem('olujumi-seen','1')}catch(e){}
if(H.classList.contains('op')){
 let box=$('.hero0'),end=()=>{H.classList.remove('op')};
 if(!box){box=document.createElement('div');box.className='ov';box.setAttribute('aria-hidden','true');
  const n=[[7.383,32.037,17.034],[23.769,32.037,11.334],[35.492,32.037,11.658],[48.64,32.037,8.679],[58.42,32.037,12.176],[70.466,26.852,15.738],[84.585,32.037,6.995],[38.342,17.407,6.218],[61.01,17.407,6.801],[84.003,17.407,9.132]];
  box.innerHTML=`<div class="stagev"></div><span class="hw"><span class="nmw">${n.map((v,i)=>`<img src="/img/n${i}.webp" alt="" style="left:${v[0]}%;top:${v[1]}%;width:${v[2]}%;z-index:${i>6?9:5-Math.abs(i-3)}">`).join('')}</span></span><p class="tag">Where greatness happens</p><div class="orbs">${['tmm','tpc','wr','fsh'].map(k=>$(`.menu .c-${k}`).outerHTML).join('')}</div>`;
  document.body.append(box);end=()=>{H.classList.remove('op');box.animate([{transform:'none'},{transform:'translateY(-101%)'}],{duration:720,delay:120,easing:'cubic-bezier(.7,0,.15,1)',fill:'forwards'}).onfinish=()=>box.remove()}}
 const skip=()=>Opening.stop();
 Promise.race([Promise.all($$('.nmw img,.orb img',box).map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,1800))]).then(()=>{if(scrollY>40){H.classList.remove('op');$('.ov')?.remove();return}
  Opening.play(box,!seen,()=>{removeEventListener('pointerdown',skip);removeEventListener('wheel',skip);removeEventListener('keydown',skip);end()});['pointerdown','wheel','keydown'].forEach(e=>addEventListener(e,skip,{passive:true}))})}

/* ---------- Scroll scenes ---------- */
const why=el=>{const C=$$('.wc',el),F=$$('.fl',el),L=$$('.wl',el),orb=C.map(c=>c.firstElementChild);let was=-1;return p=>{const W=innerWidth,Hh=el.firstElementChild.clientHeight,big=W>820,S=big?Math.min(W*.36,Hh*.62):Math.min(W*.68,Hh*.4),cx=big?W*.72:W*.5,cy=big?Hh*.52:Hh*.69,u=p*5+.18,R=Math.hypot(W,Hh);
  C.forEach((c,i)=>{const q=out(cl((u-i)/.42)),e=io(cl((u-i-.86)/.34)),f=io(cl((u-3.98)/.5)),side=i%2?-1:1,sx=W/2+(i-1.5)*(big?88:62),sy=Hh-(big?64:52),k=big?.13*640/S:.13*400/S;
   let x=mix(side>0?W+S*.7:-S*.7,cx,q),y=mix(cy+(i%2?-1:1)*Hh*.12,cy,q),s=1,r=(1-q)*side*420;x=mix(x,sx,e);y=mix(y,sy,e);s=mix(s,k,e);r+=e*-side*200*(1-e);
   if(f>0){const g=big?Math.min(W*.2,250):W*.225;x=mix(sx,W/2+(i-1.5)*g,f);y=mix(sy,Hh*(big?.72:.68),f);s=mix(k,(big?Math.min(W*.17,210):W*.2)/S,f);r=(1-f)*-300}
   c.style.cssText=`width:${S}px;height:${S}px;transform:translate(${(x-S/2).toFixed(1)}px,${(y-S/2).toFixed(1)}px) scale(${s.toFixed(3)});opacity:${u<i?0:1};z-index:${10+(e>0?0:5)}`;orb[i].style.rotate=r.toFixed(1)+'deg'});
  F.forEach((d,i)=>{const q=io(cl((u-i+(i===4?.14:-.02))/.5));d.style.cssText=`left:${(i===4?W/2:cx)-R}px;top:${(i===4?Hh*.7:cy)-R}px;width:${2*R}px;height:${2*R}px;transform:scale(${q.toFixed(4)})`});
  L.forEach((l,i)=>{const a=out(cl((u-i-(i===4?.1:.16))/.24)),b=i===4?0:cl((u-i-.86)/.14);l.style.opacity=a*(1-b);l.style.transform=`translateY(${((1-a)*46-b*46).toFixed(1)}px)`;l.style.visibility=a*(1-b)>.01?'visible':'hidden'});
  const k=Math.floor(u);if(k!==was){was=k;el.dataset.k=cl(k,0,4)}}};
const at=el=>{const l=$$('[data-at]',el).map(e=>[+e.dataset.at,e,0]),d=$('[data-day]',el);return p=>{let n=0;l.forEach(x=>{const v=p>=x[0]?1:0;n+=v;if(v!==x[2]){x[2]=v;x[1].classList.toggle('on',!!v)}});if(d)d.textContent=Math.max(1,n)}};
const reel=el=>{const l=$$('.rl li',el),s=$$('.glass img',el),k=$$('.sky i',el),n=l.length;let was=0;s.forEach(i=>i.loading='eager');return p=>{const i=Math.min(n-1,Math.floor(p*n));el.style.setProperty('--q',(p*n-i).toFixed(3));if(i===was)return;[l,s,k].forEach(a=>a.forEach((e,j)=>{e.classList.toggle('on',j===i);e.classList.toggle('gone',j<i)}));el.dataset.k=i;was=i}};
const MAKE={why,at,reel,var:el=>p=>el.style.setProperty('--v',p.toFixed(4))};
if(on){
 const live=new Set,sc=$$('.sc').map(el=>({el,go:MAKE[el.dataset.sc](el),p:-1})),pans=$$('.pan').map(el=>({el,in:el.firstElementChild,im:$('.ph img',el),fo:$('.phone',el)}));
 $$('.sky i').forEach((e,i)=>e.classList.toggle('on',!i));
 const eye=new IntersectionObserver(l=>{l.forEach(e=>{const s=sc.find(x=>x.el===e.target);e.isIntersecting?live.add(s):live.delete(s)});kick()},{rootMargin:'20% 0px'});sc.forEach(s=>eye.observe(s.el));
 const tall=()=>pans.forEach(s=>s.el.style.top=Math.min(0,innerHeight-s.in.offsetHeight)+'px');tall();addEventListener('resize',tall);document.fonts?.ready.then(tall);
 let raf=0;const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 function tick(){raf=0;let more=false;const h=innerHeight;live.forEach(s=>{const r=s.el.getBoundingClientRect(),t=s.el.dataset.sc==='var'?cl((h-r.top)/(h+r.height)):cl(-r.top/Math.max(1,r.height-h)),d=t-s.p;if(s.p<0||Math.abs(d)<.0004)s.p=t;else{s.p+=d*.17;more=true}s.go(s.p)});
  pans.forEach((s,i)=>{const r=s.el.getBoundingClientRect();if(r.top>h||r.bottom<-h)return;const nx=pans[i+1],t=nx?cl(1-nx.el.getBoundingClientRect().top/h):0,v=cl(r.top/h);s.in.style.transform=t?`scale(${(1-t*.07).toFixed(4)})`:'';s.in.style.borderRadius=t?'34px':'';s.im.style.transform=`translateY(${((v-.0)*-9-2).toFixed(2)}%) scale(${(1.14+v*.12).toFixed(3)})`;s.fo.style.transform=`translateY(${(v*46).toFixed(1)}px) rotate(${(4+v*9).toFixed(2)}deg)`});
  if(more)kick()}
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);kick();
 const rv=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('r1');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('[data-r],.doors li').forEach(e=>rv.observe(e));
 /* coins lean towards the pointer */
 if(matchMedia('(hover:hover)').matches){let o;addEventListener('pointermove',e=>{const n=e.target.closest?.('.orbb,.cc,.doors a,.menu nav a,.nxt')?.querySelector('.orb');if(o&&o!==n){o.style.removeProperty('--tx');o.style.removeProperty('--ty')}o=n;if(!n)return;const r=n.getBoundingClientRect();n.style.setProperty('--ty',cl((e.clientX-r.left-r.width/2)/r.width,-1,1)*22+'deg');n.style.setProperty('--tx',-cl((e.clientY-r.top-r.height/2)/r.height,-1,1)*22+'deg')},{passive:true})}
}
/* the coin you press travels with you to the next page */
addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]'),o=a?.querySelector('.orb');if(!o)return;$$('.orb').forEach(x=>x.style.viewTransitionName='none');o.style.viewTransitionName='coin'},true);
addEventListener('pageshow',e=>{if(e.persisted)$$('.orb').forEach(x=>x.style.viewTransitionName='')});

/* ---------- Header and menu ---------- */
let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<8)return;H.classList.toggle('dn',y>y0&&y>180);H.classList.toggle('sd',y>30);y0=y},{passive:true});
const mn=$('.mn'),menu=$('#menu'),open=v=>{mn.setAttribute('aria-expanded',v);mn.setAttribute('aria-label',v?'Close the menu':'Open the menu');H.classList.toggle('mo',v);if(v)menu.hidden=false;else setTimeout(()=>{if(!H.classList.contains('mo'))menu.hidden=true},on?420:0);$('main').inert=v;$('.ft').inert=v};
mn.onclick=()=>open(mn.getAttribute('aria-expanded')!=='true');addEventListener('keydown',e=>{if(e.key==='Escape'&&H.classList.contains('mo')){open(false);mn.focus()}});menu.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});

/* ---------- Get the app ---------- */
const ua=navigator.userAgent,ios=/iphone|ipad/i.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1),social=/Instagram|FBAN|FBAV|LinkedInApp/i.test(ua);let dev=ios?'iphone':/android/i.test(ua)?'android':'computer',ready=null;
const HOW={android:['Android',['Open this page in <b>Chrome</b>.','Tap <b>Install</b> when your phone asks, or open the menu and choose <b>Install app</b>.','Open Olújùmí from your home screen.']],iphone:['iPhone',['Open this page in <b>Safari</b> and tap <b>Share</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.','Open Olújùmí from your home screen.']],computer:['Computer',['Open this page in <b>Chrome</b> or <b>Edge</b>.','Click <b>Install</b>, or open the browser menu and choose <b>Install Olújùmí</b>.','Open it from your desktop or taskbar.']]};
const draw=()=>{$$('[data-how]').forEach(b=>b.innerHTML=social?`<p class="soc"><b>Open this page in ${ios?'Safari':'Chrome'} first.</b> You are inside another app, and it cannot install anything. Tap the three dots at the top and choose to open in your browser.</p>`:`<div class="dev" role="group" aria-label="Your device">${Object.entries(HOW).map(([k,v])=>`<button type="button" data-dev="${k}" aria-pressed="${dev===k}">${v[0]}</button>`).join('')}</div><ol class="hows">${HOW[dev][1].map(x=>`<li><span>${x}</span></li>`).join('')}</ol>`);$$('[data-install]').forEach(b=>b.hidden=!ready)};
draw();const get=$('#get');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ready=e;draw()});addEventListener('appinstalled',()=>{ready=null;draw();if(get.open)get.close();say('Installed. Open Olújùmí from your home screen.')});
const install=async()=>{if(!ready)return get.showModal();const r=ready;ready=null;r.prompt();const{outcome}=await r.userChoice;if(outcome==='accepted'&&get.open)get.close();draw()};
document.addEventListener('click',e=>{const t=e.target;const g=t.closest('[data-get]');if(g&&location.pathname!=='/download'){e.preventDefault();return ready?install():get.showModal()}if(t.closest('[data-install]'))return install();if(t.closest('[data-shut]')||t===get)return get.close();const d=t.closest('[data-dev]');if(d){dev=d.dataset.dev;const b=d.closest('[data-how]');draw();$('[aria-pressed=true]',b).focus({preventScroll:true})}
 const p=t.closest('[data-pick]');if(p){$$('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',b===p));$$('.ans').forEach(a=>a.toggleAttribute('data-off',a.id!=='a-'+p.dataset.pick))}});

/* ---------- Sign in. Preview: nothing is sent. The live app checks this on the server ---------- */
const f=$('#login');if(f)f.addEventListener('submit',e=>{e.preventDefault();const who=f.who.value.trim(),er=$('.er',f),bad=(m,i)=>{er.textContent=m;er.hidden=false;i.setAttribute('aria-invalid','true');i.focus()};[f.who,f.pw].forEach(i=>i.removeAttribute('aria-invalid'));er.hidden=true;
 let mine=[];try{const s=JSON.parse(localStorage.getItem('olujumi-preview')||'{}');mine=[s.tpc?.myId,s.bi?.id].filter(Boolean)}catch(x){}
 if(!who)return bad('Type your member ID or email.',f.who);const id=who.toUpperCase();if(!/^\S+@\S+\.\S+$/.test(who)&&!['TPC-0417-ADA','BLD-2290-ADA',...mine].includes(id))return bad('We do not know that ID. Check it, or collect your ID below.',f.who);if(!f.pw.value)return bad('Type your password.',f.pw);
 try{sessionStorage.setItem('olujumi-in',who)}catch(x){}f.reset();location.href='/app#home'});

/* ---------- Countdown to 9pm in Lagos ---------- */
const c=$('[data-count]');if(c){const go=()=>{const n=new Date,t=new Date(n);t.setUTCHours(20,0,0,0);let d=t-n;if(d<=0&&d>-27e5){c.innerHTML='<b>Now</b>';return}if(d<0)d+=864e5;const s=Math.floor(d/1e3),v=[[s/3600,'hours'],[s/60%60,'minutes'],[s%60,'seconds']];c.innerHTML=v.map(([x,u])=>`<b>${String(Math.floor(x)).padStart(2,'0')}<small>${u}</small></b>`).join('')};go();setInterval(()=>document.hidden||go(),1e3)}
/* the phone on the download page turns through every community */
const tp=$$('.turn img');if(tp.length&&on){let i=0;setInterval(()=>{if(document.hidden)return;tp[i].classList.replace('on','gone')||tp[i].classList.remove('on');i=(i+1)%tp.length;tp.forEach((e,j)=>{if(j!==i&&!e.classList.contains('gone'))return;if(j===i){e.classList.remove('gone');e.classList.add('on')}});setTimeout(()=>tp.forEach((e,j)=>j!==i&&e.classList.remove('gone')),700)},2800)}
if('serviceWorker' in navigator&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
})();
