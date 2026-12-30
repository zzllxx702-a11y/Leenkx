import {card,field,button,output,notice} from './ui.js';
export function renderPacketDemo(root){
 const c=card('محلل حزم — وضع تجريبي','يعرض حقولاً تعليمية من نص عينة فقط. لا يلتقط حركة الشبكة ولا يفحص أي جهاز.');
 const inp=field(c,'عينة تدريبية بصيغة مبسطة','textarea','PROTO=TCP SRC=192.0.2.10 DST=198.51.100.20 PORT=443');
 const out=output(c);
 button(c,'حلّل العينة',()=>{
  const s=inp.value;const keys=['PROTO','SRC','DST','PORT'];
  out.textContent=keys.map(k=>`${k}: ${(s.match(new RegExp(k+'=([^\\s]+)','i'))||[])[1]||'غير موجود'}`).join('\\n')+'\\n\\nهذه بيانات توضيحية وليست التقاطاً حقيقياً.';
 });
 notice(c,'العناوين في العينة من نطاقات توثيقية مخصصة للأمثلة.');
 root.append(c);
}
