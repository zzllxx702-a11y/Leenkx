const $=s=>document.querySelector(s), area=$('#windowArea'), running=$('#taskRunning');
const apps={dashboard:['لوحة القيادة','dashboardTpl'],social:['الاكتشاف الاجتماعي','socialTpl'],tools:['الأدوات السيبرانية','toolsTpl'],terminal:['مرجع Linux','terminalTpl'],academy:['الأكاديمية','academyTpl'],security:['مركز الحماية','securityTpl']};
const openWindows=new Map();let z=5;
function openApp(id){if(!apps[id])return;$('#startMenu').classList.remove('open');if(openWindows.has(id)){const w=openWindows.get(id);w.style.display='flex';w.style.zIndex=++z;return}
const w=document.createElement('section');w.className='app-window';w.style.zIndex=++z;w.dataset.app=id;
const title=document.createElement('div');title.className='window-title';title.innerHTML=`<b>${apps[id][0]}</b><div class="window-controls"><button aria-label="إغلاق"></button><button aria-label="تصغير"></button><button aria-label="إظهار"></button></div>`;
const content=document.createElement('div');content.className='window-content';content.append($('#'+apps[id][1]).content.cloneNode(true));
w.append(title,content);area.append(w);openWindows.set(id,w);
title.querySelectorAll('button')[0].onclick=()=>{w.remove();openWindows.delete(id);renderRunning()};
title.querySelectorAll('button')[1].onclick=()=>{w.style.display='none';renderRunning()};
title.querySelectorAll('button')[2].onclick=()=>{w.style.display='flex';w.style.zIndex=++z};
makeDraggable(w,title);w.addEventListener('pointerdown',()=>w.style.zIndex=++z);wireApp(id,w);renderRunning();document.querySelectorAll('.dock-btn').forEach(b=>b.classList.toggle('selected',b.dataset.open===id));
}
function makeDraggable(win,bar){let sx=0,sy=0,ox=0,oy=0,drag=false;bar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;sx=e.clientX;sy=e.clientY;const r=win.getBoundingClientRect();ox=r.left;oy=r.top;bar.setPointerCapture(e.pointerId)});bar.addEventListener('pointermove',e=>{if(!drag)return;let x=ox+e.clientX-sx,y=oy+e.clientY-sy;const maxX=innerWidth-win.offsetWidth-8,maxY=innerHeight-win.offsetHeight-58;win.style.left=Math.max(4,Math.min(maxX,x))+'px';win.style.top=Math.max(4,Math.min(maxY,y))+'px'});bar.addEventListener('pointerup',()=>drag=false);bar.addEventListener('pointercancel',()=>drag=false)}
function renderRunning(){running.innerHTML='';for(const [id,w] of openWindows){const b=document.createElement('button');b.textContent=apps[id][0];b.onclick=()=>{w.style.display='flex';w.style.zIndex=++z};running.append(b)}}
function wireApp(id,w){if(id==='social'){const add=w.querySelector('#addProfile');add.onclick=()=>{try{const u=new URL(w.querySelector('#profile').value);if(!['http:','https:'].includes(u.protocol))throw 0;const list=JSON.parse(localStorage.getItem('leenkx-profiles')||'[]');list.push({platform:w.querySelector('#platform').value,url:u.href});localStorage.setItem('leenkx-profiles',JSON.stringify(list));w.querySelector('#profile').value='';renderProfiles(w)}catch(e){alert('أدخل رابطاً صحيحاً يبدأ بـ https://')}};renderProfiles(w)}
if(id==='tools'){w.querySelector('#hashBtn').onclick=async()=>{try{const data=new TextEncoder().encode(w.querySelector('#hashInput').value);const digest=await crypto.subtle.digest('SHA-256',data);w.querySelector('#hashOutput').textContent=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){w.querySelector('#hashOutput').textContent='يتطلب إنشاء البصمة اتصالاً آمناً عبر HTTPS'}};w.querySelector('#textInput').oninput=e=>{const t=e.target.value.trim();w.querySelector('#textStats').textContent='عدد الأحرف: '+e.target.value.length+' | عدد الكلمات: '+(t?t.split(/\\s+/).length:0)}}}
function renderProfiles(w){const list=JSON.parse(localStorage.getItem('leenkx-profiles')||'[]');w.querySelector('#profiles').innerHTML=list.length?list.map(x=>`<div class="saved-item"><b>${escapeHtml(x.platform)}</b> — <a href="${escapeAttr(x.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(x.url)}</a></div>`).join(''):'<p class="muted">لا توجد روابط محفوظة بعد.</p>'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function escapeAttr(s){return escapeHtml(s)}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openApp(b.dataset.open)));
$('#startBtn').onclick=$('#taskStart').onclick=()=>$('#startMenu').classList.toggle('open');
$('#homeBtn').onclick=()=>openApp('dashboard');$('#aboutBtn').onclick=()=>openApp('security');
document.addEventListener('click',e=>{if(!e.target.closest('#startMenu')&&!e.target.closest('#startBtn')&&!e.target.closest('#taskStart'))$('#startMenu').classList.remove('open')});
$('#themeBtn').onclick=()=>document.body.classList.toggle('light');
function tick(){const d=new Date();$('#clock').textContent=d.toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'})}tick();setInterval(tick,30000);
openApp('dashboard');
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
