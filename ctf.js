import {card,field,button,output,notice} from './ui.js';
export function renderCtf(root){
 const c=card('تحدي CTF — مبتدئ','ابحث عن الكلمة المخفية داخل النص التدريبي. هذا لغز تعليمي محلي.');
 const clue=document.createElement('p');clue.textContent='النص: L E E N K X - FLAG{SAFE_LAB}';c.append(clue);
 const inp=field(c,'اكتب العلم كما ظهر','input','FLAG{...}');
 const out=output(c);
 button(c,'تحقق',()=>out.textContent=inp.value.trim()==='FLAG{SAFE_LAB}'?'إجابة صحيحة! أحسنت.':'ليست مطابقة، راجع النص التدريبي.');
 notice(c,'التحديات هنا مصممة للتعلم ولا تتصل بأنظمة حقيقية.');
 root.append(c);
}
