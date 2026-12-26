/* Change community from the top, in one tap. Works in the menu and in the bar on phones. */
const swList=()=>[...ids().flatMap(id=>id==='tpc'?[D('tpc'),BI]:[D(id)])];
const swLine=d=>d.id==='bi'?(S.keys.bi&&B().start?`Day ${dayNo()} of ${B().len}`:S.owner?'Owner':B().over?'Your days are complete':winText(B())):can(d.id)?d.line:state(d);
const swShut=f=>{const m=$('.swm');if(!m)return;m.remove();$$('.swt').forEach(b=>b.setAttribute('aria-expanded','false'));if(f)[...$$('.swt')].find(b=>b.offsetParent)?.focus({preventScroll:true})};
Object.assign(A,{swap(b){if($('.swm'))return swShut(1);const r=b.getBoundingClientRect(),m=document.createElement('div'),cur=route[0];m.className='swm';m.setAttribute('role','group');m.setAttribute('aria-label','Change community');
  m.innerHTML=`<p>Change community</p>${swList().map((d,i)=>`<button style="--i:${i}" class="${d.id==='bi'?'sub':''} ${d.id===cur?'on':''}" ${d.id===cur?`aria-current="true" ${act('swStay')}`:act('nav',d.id,can(d.id)?'home':'')}>${coin(d.id)}<span><b>${d.name}</b><small>${swLine(d)}</small></span>${d.id===cur?ic('check',1):can(d.id)?'':ic('lock-simple')}</button>`).join('')}<button style="--i:5" class="hme" ${act('nav',S.owner?'owner':'home')}>${ic('house')}<span><b>${S.owner?'Owner dashboard':'Olújùmí home'}</b></span></button>`;
  const w=Math.min(330,innerWidth-24);m.style.cssText=`width:${w}px;left:${Math.max(12,Math.min(r.left,innerWidth-w-12))}px;top:${r.bottom+8}px;max-height:${innerHeight-r.bottom-22}px`;$('#app .w').append(m);b.setAttribute('aria-expanded','true');(m.querySelector('.on')||m.querySelector('button')).focus({preventScroll:true})},
 swStay(){swShut(1)}});
addEventListener('pointerdown',e=>{if($('.swm')&&!e.target.closest('.swm,.swt'))swShut()});
addEventListener('keydown',e=>{const m=$('.swm');if(!m)return;if(e.key==='Escape'){e.stopImmediatePropagation();return swShut(1)}if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();const l=$$('button',m),i=l.indexOf(document.activeElement);l[(i+(e.key==='ArrowDown'?1:-1)+l.length)%l.length].focus()},true);
addEventListener('hashchange',()=>swShut());{const o=go;go=(...x)=>{swShut();o(...x)}}

/* Big files leave the server after 7 days. Whoever needs one again asks, and the sender gets one button to send it again. */
{const t=S.tpc;if(!t.files){t.files=1;t.dm['Tomiwa Ade']=[...fileDemo(me()),...(t.dm['Tomiwa Ade']||[])]}}
Object.assign(A,{
 fAsk(n,i){const m=S.tpc.dm[n][i];m[4].st='ask';re();toast(`${first(n)} has been asked to send it again.`);setTimeout(()=>{if(m[4].st!=='ask')return;m[4].st='ok';save();if(route[0]==='tpc'&&base(route[1])==='messages')re();toast(`${first(n)} sent ${m[1]} again.`)},3200)},
 fSend(n,i){S.tpc.dm[n][i][4].st='ok';re();toast('Sent again. It stays for another 7 days.')},
 fGet:()=>toast('The live app saves it to your phone here.')});
