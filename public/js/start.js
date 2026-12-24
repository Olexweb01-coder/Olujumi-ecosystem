/* Runs last: preview tools, and the offline copy that makes the installed app open quickly */
if(!SETTINGS.previewTools)document.documentElement.classList.add('live');
if('serviceWorker' in navigator&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
