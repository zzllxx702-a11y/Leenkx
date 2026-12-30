import {card,button,output,notice} from './ui.js';
export function renderFileTools(root){
 const c=card('تحليل ملف محلي','اختر ملفاً من جهازك لحساب SHA-256 وعرض بياناته الأساسية. لا يتم رفع الملف.');
 const inp=document.createElement('input');inp.type='file';inp.className='field';c.append(inp);
 const out=output(c,'لم يتم اختيار ملف بعد.');
 button(c,'احسب SHA-256',async()=>{
  const f=inp.files?.[0];if(!f){out.textContent='اختر ملفاً أولاً.';return}
  const hash=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
  const hex=[...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('');
  out.textContent=`الاسم: ${f.name}\\nالحجم: ${f.size} bytes\\nالنوع: ${f.type||'غير محدد'}\\nSHA-256: ${hex}`;
 });
 notice(c,'الهاش يساعد على التحقق من سلامة الملف، لكنه لا يثبت أن الملف آمن.');
 root.append(c);
}
