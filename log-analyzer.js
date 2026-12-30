import {card,field,button,output,notice} from './ui.js';
export function renderLogAnalyzer(root){
 const c=card('محلل السجلات','الصق سجلات تملكها أو عينة تدريبية. التحليل محلي ولا يرسل البيانات إلى أي خادم.');
 const input=field(c,'محتوى السجل');input.value='INFO login success\\nWARN repeated failed login\\nERROR database timeout\\nINFO backup complete';
 const out=output(c);button(c,'حلّل السجل',()=>{
  const lines=input.value.split(/\\r?\\n/);const counts={INFO:0,WARN:0,ERROR:0,OTHER:0};
  for(const line of lines){const k=Object.keys(counts).find(x=>line.toUpperCase().includes(x));counts[k||'OTHER']++}
  out.textContent=`إجمالي الأسطر: ${lines.length}\\nINFO: ${counts.INFO}\\nWARN: ${counts.WARN}\\nERROR: ${counts.ERROR}\\nOTHER: ${counts.OTHER}\\n\\nتنبيه: هذا فرز نصي أولي وليس حكماً أمنياً.`;
 });
 notice(c,'لا تلصق كلمات مرور أو رموز دخول أو سجلات تحتوي بيانات أشخاص لا تملك صلاحية معالجتها.');
 root.append(c);
}
