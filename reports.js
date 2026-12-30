import {card,field,button,output,notice} from './ui.js';
export function renderReports(root){
 const c=card('منشئ تقرير','أنشئ تقريراً نصياً محلياً عن تمرين أو مراجعة دفاعية.');
 const title=field(c,'عنوان التقرير','input','مراجعة أمنية تعليمية');
 const body=field(c,'الملخص والنتائج');
 const out=output(c);
 button(c,'جهّز التقرير',()=>{
  const text=`LEENKX — تقرير تعليمي\\nالعنوان: ${title.value}\\nالتاريخ: ${new Date().toLocaleString()}\\n\\nالملخص:\\n${body.value}\\n\\nملاحظة: لا يمثل هذا التقرير تدقيقاً احترافياً أو شهادة أمنية.`;
  out.textContent=text;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='leenkx-report.txt';a.click();URL.revokeObjectURL(a.href);
 });
 notice(c,'لا تضع بيانات شخصية أو أسراراً أو مفاتيح وصول داخل التقرير.');
 root.append(c);
}
