/* Runs before the page is drawn: decides if the opening plays, and sends the installed app to its own address. */
(()=>{const h=document.documentElement,l=location,app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
 if(l.pathname==='/'&&(app||/^#(home|owner|tmm|tpc|bi|wr|fsh)(-|$)/.test(l.hash))){l.replace('/app'+l.hash);return}
 let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;try{calm=calm||!!localStorage.getItem('olujumi-calm')}catch(e){}
 if(calm)return;h.classList.add('js');
 const n=performance.getEntriesByType('navigation')[0]?.type,go=(()=>{try{const g=sessionStorage.getItem('olujumi-go');sessionStorage.removeItem('olujumi-go');return !!g&&Date.now()-g<15e3}catch(e){return false}})(),inside=go||document.referrer.startsWith(l.origin+'/');
 if((n==='reload'&&!go)||(n!=='back_forward'&&!inside)){h.classList.add('op');setTimeout(()=>h.classList.remove('op'),6000)}})();
