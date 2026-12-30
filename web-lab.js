import {card,field,button,output,notice} from './ui.js';
export function renderWebLab(root){
 const c=card('مختبر أمن الويب التعليمي','تدريب محلي على ممارسات التحقق من المدخلات. لا يرسل طلبات إلى مواقع خارجية.');
 const inp=field(c,'نص تجريبي','input','اكتب نصاً للاختبار');
 const out=output(c);
 button(c,'اعرض النص كنص آمن',()=>{
  const p=document.createElement('p');p.textContent=inp.value;
  out.replaceChildren(p);
  const meta=document.createElement('small');meta.textContent='تم عرضه عبر textContent كنص، وليس تفسيره كـ HTML.';out.append(meta);
 });
 notice(c,'اختبر فقط تطبيقاتك أو بيئات تدريب مصرحاً بها. هذه ليست أداة فحص ثغرات.');
 root.append(c);
}
