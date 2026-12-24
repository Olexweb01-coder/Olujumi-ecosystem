/* The opening. Four circles rush in, collide, and the name springs out; then the circles bounce into their places.
   It moves the real name and the real circles, so there is no video to download and nothing to swap at the end. */
const Opening=(()=>{let run=[],fin=null;
 const out=p=>1-(1-p)**3,spring=p=>p>=1?1:1-Math.exp(-6.2*p)*Math.cos(10*p),io=p=>p<.5?4*p**3:1-(-2*p+2)**3/2,cl=p=>Math.max(0,Math.min(1,p));
 /* turn a function of time into smooth keyframes the phone can play by itself */
 const move=(el,D,fn)=>{const n=Math.round(D/22),k=[];for(let i=0;i<=n;i++){const[x,y,s,r,o]=fn(i/n*D);k.push({transform:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${Math.max(.001,s).toFixed(3)})`,opacity:o})}const a=el.animate(k,{duration:D,fill:'both'});run.push(a);return a};
 function play(h,first,done){
  const W=innerWidth,H=innerHeight,cx=W/2,cy=H*.45,HIT=520,HOLD=first?1050:260,UP=HIT+430+HOLD,D=UP+820,stage=h.querySelector('.stagev');
  const word=h.querySelector('.nmw'),b=word.getBoundingClientRect(),letters=[...word.children],TR=h.querySelector('.tag').getBoundingClientRect(),LR=letters.map(e=>e.getBoundingClientRect()),OR=[...h.querySelectorAll('.orb')].map(e=>e.getBoundingClientRect()),orbs=[...h.querySelectorAll('.orb')],K=Math.max(1,Math.min(W*.84,980,H*1.15)/(b.width/1.163));
  fin=()=>{fin=null;run.forEach(a=>a.cancel());run=[];stage.textContent='';done()};
  /* burst: rings of the four brand colours, then white */
  const R=Math.min(W,H)*.62;['#8d1531','#e02231','#ff9628','#2cb256','#fff'].forEach((c,i)=>{const d=document.createElement('i');d.className='bst';d.style.cssText=`left:${cx-R}px;top:${cy-R}px;width:${2*R}px;height:${2*R}px;background:${c}`;stage.append(d);move(d,D,t=>{const p=cl((t-HIT-i*62)/460);return[0,0,out(p)*(i===4?1.03:1),0,p>0&&p<1?1:i===4&&p>=1&&t<HIT+900?1:0]})});
  const cols=['#8d1531','#e02231','#ff9628','#2cb256'];for(let i=0;i<20;i++){const d=document.createElement('i'),z=9+i*7%13,a=i/20*6.283+.2,v=Math.max(W,H)*(.32+i*37%10/34);d.className='chp';d.style.cssText=`left:${cx-z/2}px;top:${cy-z/2}px;width:${z}px;height:${i%3?z:z*2.2}px;background:${cols[i%4]}`;stage.append(d);move(d,D,t=>{const p=cl((t-HIT)/900);return[Math.cos(a)*v*out(p),Math.sin(a)*v*.8*out(p)+H*.22*p*p,1-p*.5,p*(i%2?520:-520),p>0&&p<1?1-p**3:0]})}
  orbs.forEach((el,i)=>{const r=OR[i],x=cx-r.left-r.width/2,y=cy-r.top-r.height/2,a0=[-2.45,-.7,2.45,.7][i],fx=W/2+r.width*.1,fy=H*.46+r.width*.1,u=UP+40+i*70;
   move(el,D,t=>{if(t<=HIT){const p=t/HIT,q=1-p**2,a=a0+2.7*p;return[x+Math.cos(a)*fx*q,y+Math.sin(a)*fy*q,.95-.25*p,p*300,p<1?cl(p*7):0]}
    if(t<u)return[x,y,.1,-160,0];const p=cl((t-u)/540),s=spring(p),m=out(p);return[x*(1-m),y*(1-m),.15+.85*s,-160*(1-m),cl(p*8)]})});
  const mid=b.left+b.width/2,my=b.top+b.height/2;
  move(word,D,t=>{const p=io(cl((t-UP)/560)),hit=Math.exp(-cl((t-HIT)/300)*5)*(t>HIT?1:0),k=K+(1-K)*p;return[(cx-mid)*(1-p),(cy-my)*(1-p),k*(1+hit*.08),0,1]});
  letters.forEach((el,i)=>{const r=LR[i],dx=mid-r.left-r.width/2,dy=my-r.top-r.height/2,sign=i>6,d=HIT+(sign?250+(i-7)*70:Math.abs(i-3)*26);
   move(el,D,t=>{const p=cl((t-d)/(sign?430:520)),s=spring(p);return sign?[0,-H*.3*(1-s),1,(1-s)*70,cl(p*9)]:[dx*(1-s),dy*(1-s),.1+.9*s,(1-s)*(i%2?-75:75),cl(p*9)]})});
  /* the tagline stays: the first time it shows large under the name and travels up with it, later it fades in place */
  const g=h.querySelector('.tag'),gr=TR,gy=cy+b.height*K*.36+20-gr.top;
  move(g,D,t=>{if(!first)return[0,14*(1-out(cl((t-UP-300)/320))),1,0,cl((t-UP-300)/260)];const p=cl((t-HIT-420)/420),q=io(cl((t-UP)/560));return[0,(gy+26*(1-spring(p)))*(1-q),1.25-.25*q,0,cl(p*3)]});
  run[run.length-1].onfinish=()=>fin&&fin()}
 return{play,stop(){if(fin)fin()}}})();
