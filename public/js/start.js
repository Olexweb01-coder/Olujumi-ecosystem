/* Runs last: preview tools, and the offline copy that makes the installed app open quickly */
if(!SETTINGS.previewTools)document.documentElement.classList.add('live');
if('serviceWorker' in navigator&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
/* Signed in on the website: open the right rooms. Preview only; the live app asks the server. */
{let k='';try{k=sessionStorage.getItem('olujumi-in')||'';sessionStorage.removeItem('olujumi-in')}catch(e){}
 if(/^BLD/i.test(k))addEventListener('DOMContentLoaded',()=>setTimeout(()=>A.as('builder'),0));
 else if(k){S.name=S.name||'Adaeze Obi';S.owner=0;if(/^TPC/i.test(k)){S.tpc.myId=k.toUpperCase();S.keys.tpc=1}else S.keys={...S.keys,tmm:1,wr:1,tpc:1};save()}}
