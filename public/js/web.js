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
  box.innerHTML=`<div class="stagev"></div><span class="hw"><span class="nmw">${n.map((v,i)=>`<img src="/img/n${i}.webp" alt="" style="left:${v[0]}%;top:${v[1]}%;width:${v[2]}%;z-index:${i>6?9:5-Math.abs(i-3)}">`).join('')}</span></span><p class="tag">Where greatness happens</p><div class="orbs">${['wr','tmm','tpc','fsh'].map(k=>$(`.menu .c-${k}`).outerHTML).join('')}</div>`;
  document.body.append(box);end=()=>{H.classList.remove('op');box.animate([{transform:'none'},{transform:'translateY(-101%)'}],{duration:720,delay:120,easing:'cubic-bezier(.7,0,.15,1)',fill:'forwards'}).onfinish=()=>box.remove()}}
 const skip=()=>Opening.stop();
 Promise.race([Promise.all($$('.nmw img,.orb img',box).map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,1800))]).then(()=>{if(scrollY>40){H.classList.remove('op');$('.ov')?.remove();return}
  Opening.play(box,!seen,()=>{removeEventListener('pointerdown',skip);removeEventListener('wheel',skip);removeEventListener('keydown',skip);end()});['pointerdown','wheel','keydown'].forEach(e=>addEventListener(e,skip,{passive:true}))})}

/* ---------- Scroll scenes ---------- */
/* You fly through the four rings. Each world is a window inside a metal ring; the ring grows until you are inside it, and the next one is already waiting there.
   Nothing here moves unless the page is scrolled, so every place you stop is a finished picture. */
const fly=el=>{const pin=el.firstElementChild,h0=$('.h0',el),O=$$('.orbb',el),Wd=$$('.wd',el),Rg=$$('.rg',el),Tx=$$('.wl',el),C=$$('.wc',el),Im=Wd.map(w=>$('img',w)),Lg=Rg.map(r=>$('.lg',r)),HOLE=[.42,.42,.42,.42,.245],ease=p=>p<.5?2*p*p:1-(-2*p+2)**2/2,at0=k=>k?2.1+(k-1)*1.2:.98;
 return p=>{const W=pin.clientWidth,Hh=pin.clientHeight,big=W>820,t=p*7.3,D=Math.hypot(W,Hh)*.52,cs=O[0].offsetWidth,S0=big?Math.min(Hh*.6,W*.4):Math.min(W*.74,Hh*.46);
  h0.style.transform=`translateY(${(-t*Hh*.62).toFixed(1)}px)`;h0.style.opacity=cl(1-t/.62);h0.style.visibility=t<.62?'visible':'hidden';
  /* four coins on the horizon gather into one */
  const y0=Hh+cs*(big?-.04:-.1),gap=cs*(big?.93:.82),g=ease(cl(t/.8));
  O.forEach((o,i)=>{const q=ease(cl((t-i*.05)/.72)),x=mix(W/2+(i-1.5)*gap,W/2,q),y=mix(y0,Hh*.52,g),s=mix(1,S0/cs*(i?.93:1),q);o.style.transform=`translate(${(x-cs/2).toFixed(1)}px,${(y-cs/2).toFixed(1)}px) scale(${s.toFixed(4)}) rotate(${((i-1.5)*-34*q+(i===0?-51*q:0)).toFixed(1)}deg)`;o.style.zIndex=9-i;o.style.visibility=t<(i?.86:1.02)?'visible':'hidden'});
  Wd.forEach((w,k)=>{const T=at0(k),q=ease(cl((t-T)/(k?.7:.62))),r0=k===4?(big?Hh*.1:Hh*.075):k?(big?Hh*.17:Math.min(W*.25,Hh*.125)):S0*.42,x0=k?(big?W*.76:W*.5):W/2,y0=k?(big?Hh*.56:Hh*.7):Hh*.52,seen=k?t>T-.62:t>.8,
    near=k?cl((t-T+.62)/.36):1,r=r0*(D/r0)**q*(k?mix(.12,1,out(near)):1),m=cl(q*1.7),x=mix(x0,W/2,ease(m)),y=mix(y0,Hh/2,ease(m)),done=q>=1,past=k<4&&t>at0(k+1)+.72;
    w.style.visibility=Rg[k].style.visibility=seen&&!past?'visible':'hidden';if(!seen||past)return;
    const op=k?1:cl((t-.8)/.16);w.style.opacity=op;w.style.clipPath=done?'none':`circle(${(r*(k===4?1.035:1)).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
    if(Im[k]){const c=Math.max(.3,Math.min(1.08,2.1*r/Math.min(W,Hh)));Im[k].style.transform=`translate(${(x-W/2).toFixed(1)}px,${(y-Hh/2).toFixed(1)}px) scale(${(c+cl((t-T-.7)/1.2)*.09).toFixed(4)})`}
    const d=r/HOLE[k]/560;Rg[k].style.transform=`translate(${(x-280).toFixed(1)}px,${(y-280).toFixed(1)}px) scale(${d.toFixed(4)})`;Rg[k].style.opacity=op;if(done)Rg[k].style.visibility='hidden';if(Lg[k])Lg[k].style.opacity=cl(1-q*4)});
  Tx.forEach((l,k)=>{const T=at0(k),a=out(cl((t-T-(k?.48:.4))/.26)),gone=k<4&&t>at0(k+1)+.62;l.style.visibility=a>0&&!gone?'visible':'hidden';l.style.opacity=a;l.style.transform=`translateY(${((1-a)*56).toFixed(1)}px)`});
  const f=(t-6.22)/.5,sz=big?Math.min(W*.17,Hh*.3,230):W*.21,gp=big?Math.min(W*.2,270):W*.235;C.forEach((c,i)=>{const q=out(cl(f-i*.12));c.style.cssText=`width:${sz}px;height:${sz}px;visibility:${q>0?'visible':'hidden'};opacity:${cl(q*3)};transform:translate(${(W/2+(i-1.5)*gp*q-sz/2).toFixed(1)}px,${(Hh*(big?.7:.64)-sz/2).toFixed(1)}px) scale(${mix(.3,1,q).toFixed(3)}) rotate(${((1-q)*-200).toFixed(1)}deg)`})}};
const at=el=>{const l=$$('[data-at]',el).map(e=>[+e.dataset.at,e,0]),d=$('[data-day]',el);return p=>{let n=0;l.forEach(x=>{const v=p>=x[0]?1:0;n+=v;if(v!==x[2]){x[2]=v;x[1].classList.toggle('on',!!v)}});if(d)d.textContent=Math.max(1,n)}};
const reel=el=>{const l=$$('.rl li',el),s=$$('.glass img',el),k=$$('.sky i',el),n=l.length;let was=0;s.forEach(i=>i.loading='eager');return p=>{const i=Math.min(n-1,Math.floor(p*n));el.style.setProperty('--q',(p*n-i).toFixed(3));if(i===was)return;[l,s,k].forEach(a=>a.forEach((e,j)=>{e.classList.toggle('on',j===i);e.classList.toggle('gone',j<i)}));el.dataset.k=i;was=i}};
const MAKE={fly,at,reel,var:el=>p=>el.style.setProperty('--v',p.toFixed(4))};
if(on){
 const live=new Set,sc=$$('.sc').map(el=>({el,go:MAKE[el.dataset.sc](el),p:-1})),pans=$$('.pan').map(el=>({el,in:el.firstElementChild,im:$('.ph img',el),fo:$('.phone',el)}));
 $$('.sky i').forEach((e,i)=>e.classList.toggle('on',!i));
 const eye=new IntersectionObserver(l=>{l.forEach(e=>{const s=sc.find(x=>x.el===e.target);e.isIntersecting?live.add(s):live.delete(s)});kick()},{rootMargin:'20% 0px'});sc.forEach(s=>eye.observe(s.el));
 const tall=()=>pans.forEach(s=>s.el.style.top=Math.min(0,innerHeight-s.in.offsetHeight)+'px');tall();addEventListener('resize',tall);document.fonts?.ready.then(tall);
 let raf=0;const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 function tick(){raf=0;let more=false;const h=innerHeight;live.forEach(s=>{const r=s.el.getBoundingClientRect(),t=s.el.dataset.sc==='var'?cl((h-r.top)/(h+r.height)):cl(-r.top/Math.max(1,r.height-h)),d=t-s.p;if(s.p<0||Math.abs(d)<.0004)s.p=t;else{s.p+=d*.2;more=true}s.go(s.p)});
  pans.forEach((s,i)=>{const r=s.el.getBoundingClientRect();if(r.top>h||r.bottom<-h)return;const nx=s.el.nextElementSibling,t=nx?cl(1-nx.getBoundingClientRect().top/h):0,v=cl(r.top/h);s.in.style.transform=t?`scale(${(1-t*.07).toFixed(4)})`:'';s.in.style.borderRadius=t?'34px':'';s.im.style.transform=`translateY(${((v-.0)*-9-2).toFixed(2)}%) scale(${(1.14+v*.12).toFixed(3)})`;s.fo.style.transform=`translateY(${(v*46).toFixed(1)}px) rotate(${(4+v*9).toFixed(2)}deg)`});
  if(more)kick()}
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);kick();
 const rv=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('r1');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'});$$('[data-r],.doors li').forEach(e=>rv.observe(e));
 /* coins lean towards the pointer */
 if(matchMedia('(hover:hover)').matches){let o;addEventListener('pointermove',e=>{const n=e.target.closest?.('.orbb,.cc,.doors a,.menu nav a,.nxt')?.querySelector('.orb');if(o&&o!==n){o.style.removeProperty('--tx');o.style.removeProperty('--ty')}o=n;if(!n)return;const r=n.getBoundingClientRect();n.style.setProperty('--ty',cl((e.clientX-r.left-r.width/2)/r.width,-1,1)*22+'deg');n.style.setProperty('--tx',-cl((e.clientY-r.top-r.height/2)/r.height,-1,1)*22+'deg')},{passive:true})}
}
/* the coin you press travels with you to the next page */
addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]'),o=a?.querySelector('.orb');if(a)try{sessionStorage.setItem('olujumi-go',Date.now())}catch(x){}if(!o)return;$$('.orb').forEach(x=>x.style.viewTransitionName='none');o.style.viewTransitionName='coin'},true);
addEventListener('pageshow',e=>{if(e.persisted)$$('.orb').forEach(x=>x.style.viewTransitionName='')});

/* ---------- Header and menu ---------- */
let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<8)return;H.classList.toggle('dn',y>y0&&y>180);H.classList.toggle('sd',y>30);if(y>60)H.classList.add('scr');y0=y},{passive:true});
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
