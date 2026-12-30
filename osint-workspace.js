import {card,field,button,output,notice} from './ui.js';
export function renderOsintWorkspace(root){
 const c=card('مساحة OSINT للمعلومات العامة','نظّم روابط وصفحات عامة تعرفها مسبقاً. لا يوجد بحث تلقائي عن أشخاص أو كشف حسابات خاصة.');
 const name=field(c,'اسم الخدمة أو الحساب','input','مثال: حسابي العام');
 const url=field(c,'رابط عام','input','https://example.com/');
 const notes=field(c,'ملاحظات','textarea','معلومة عامة ومصدرها');
 const out=output(c,'ستظهر العناصر التي تضيفها هنا.');
 const items=[];
 button(c,'أضف إلى القائمة',()=>{
  try{const u=new URL(url.value);if(!['https:'].includes(u.protocol))throw Error();
   items.push({name:name.value||'عنصر عام',url:u.href,notes:notes.value});
   out.textContent=items.map((x,i)=>`${i+1}. ${x.name}\\n${x.url}\\n${x.notes}`).join('\\n\\n');
  }catch{out.textContent='أدخل رابط HTTPS صحيحاً.'}
 });
 notice(c,'استخدم المصادر العامة واحترم شروط المنصات والخصوصية. لا تستنتج هوية شخص من تشابه أسماء المستخدمين.');
 root.append(c);
}
