import {card,field,button,output,notice} from './ui.js';
export function renderCodePad(root){
 const c=card('محرر أكواد محلي','مساحة كتابة بسيطة. لا ينفّذ الكود ولا يرسله إلى خادم.');
 const code=field(c,'الكود أو الملاحظات البرمجية');code.value='// اكتب ملاحظاتك أو كودك هنا\\nconsole.log("Leenkx Lab");';
 const out=output(c,'المعاينة النصية تظهر هنا.');
 button(c,'معاينة كنص',()=>out.textContent=code.value);
 button(c,'نزّل الملف',()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code.value],{type:'text/plain'}));a.download='leenkx-code.txt';a.click();URL.revokeObjectURL(a.href);
 });
 notice(c,'لأمانك، لا يشغّل هذا المحرر JavaScript المدخل. شغّل الأكواد فقط في بيئة تملكها وتفهمها.');
 root.append(c);
}
