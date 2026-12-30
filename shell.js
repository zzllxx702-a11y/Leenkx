export function initShell(apps,logActivity){
 const $=s=>document.querySelector(s),layer=$('#windowLayer'),running=$('#runningApps'),launcher=$('#launcher'),startItems=$('#startItems');
 const windows=new Map();let z=20;
 launcher.innerHTML=apps.map(a=>`<button class="app-card" data-open="${a.id}"><span class="app-icon">${a.icon}</span><b>${a.name}</b><small>${a.desc}</small></button>`).join('');
 startItems.innerHTML=apps.map(a=>`<button data-open="${a.id}">${a.icon}　${a.name}</button>`).join('');
 function updateRunning(){running.innerHTML='';for(const [id,w] of windows){const a=apps.find(x=>x.id===id);const b=document.createElement('button');b.textContent=a.name;b.onclick=()=>{w.style.display='flex';w.style.zIndex=++z};running.append(b)}}
 function drag(win,bar){let sx=0,sy=0,left=0,top=0,on=false;bar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;on=true;sx=e.clientX;sy=e.clientY;const r=win.getBoundingClientRect();left=r.left;top=r.top;bar.setPointerCapture(e.pointerId)});bar.addEventListener('pointermove',e=>{if(!on)return;win.style.left=Math.max(3,Math.min(innerWidth-win.offsetWidth-4,left+e.clientX-sx))+'px';win.style.top=Math.max(3,Math.min(innerHeight-win.offsetHeight-55,top+e.clientY-sy))+'px'});bar.addEventListener('pointerup',()=>on=false);bar.addEventListener('pointercancel',()=>on=false)}
 function open(id){const a=apps.find(x=>x.id===id);if(!a)return;$('#startMenu').classList.remove('open');if(windows.has(id)){const old=windows.get(id);old.style.display='flex';old.style.zIndex=++z;return}
 const w=document.createElement('section');w.className='app-window';w.style.zIndex=++z;w.innerHTML=`<div class="window-bar"><b>${a.name}</b><div class="window-controls"><button aria-label="إغلاق"></button><button aria-label="تصغير"></button><button aria-label="إظهار"></button></div></div><div class="window-body"></div>`;
 const body=w.querySelector('.window-body');body.append(document.getElementById(a.tpl).content.cloneNode(true));layer.append(w);windows.set(id,w);drag(w,w.querySelector('.window-bar'));
 const controls=w.querySelectorAll('.window-controls button');controls[0].onclick=()=>{w.remove();windows.delete(id);updateRunning()};controls[1].onclick=()=>{w.style.display='none';updateRunning()};controls[2].onclick=()=>{w.style.display='flex';w.style.zIndex=++z};
 w.addEventListener('pointerdown',()=>w.style.zIndex=++z);if(a.mount)a.mount(body,logActivity);logActivity('فتح '+a.name);updateRunning();document.querySelectorAll('.rail-btn[data-app]').forEach(b=>b.classList.toggle('active',b.dataset.app===id));
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-open],[data-app]');if(b)open(b.dataset.open||b.dataset.app);if(!e.target.closest('#startMenu')&&!e.target.closest('#startBtn')&&!e.target.closest('#taskStart'))$('#startMenu').classList.remove('open')});
 $('#startBtn').onclick=$('#taskStart').onclick=()=>$('#startMenu').classList.toggle('open');$('#homeBtn').onclick=()=>open('dashboard');$('#profileBtn').onclick=()=>open('integrations');$('#themeBtn').onclick=()=>document.body.classList.toggle('light');$('#languageBtn').onclick=()=>alert('دعم الإنجليزية الكامل قيد التطوير؛ الواجهة الحالية عربية.');
 const tick=()=>$('#clock').textContent=new Date().toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,30000);
 renderActivity();function renderActivity(){const arr=JSON.parse(localStorage.getItem('leenkx-activity')||'[]');$('#activityList').innerHTML=arr.length?arr.slice(0,5).map(x=>`<p class="muted">• ${escapeHtml(x)}</p>`).join(''):'<p class="muted">لا توجد نشاطات بعد.</p>'}
 window.leenkxRefreshActivity=renderActivity;open('dashboard');
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
