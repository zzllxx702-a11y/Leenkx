import {card,field,button,output,notice} from './ui.js';
const KEY='leenkx_addons_v04_notes';
export function renderWorkspace(root){
 const c=card('مساحة العمل والملاحظات','تحفظ الملاحظات في التخزين المحلي لهذا المتصفح فقط.');
 const inp=field(c,'ملاحظاتك');const out=output(c);
 try{inp.value=localStorage.getItem(KEY)||''}catch{}
 button(c,'احفظ محلياً',()=>{try{localStorage.setItem(KEY,inp.value);out.textContent='تم الحفظ على هذا المتصفح.'}catch{out.textContent='تعذر الحفظ في هذا المتصفح.'}});
 button(c,'امسح الملاحظات',()=>{try{localStorage.removeItem(KEY);inp.value='';out.textContent='تم مسح الملاحظات المحلية.'}catch{}});
 notice(c,'لا تعتبر هذه مزامنة سحابية أو خزنة كلمات مرور. قد تضيع البيانات عند مسح بيانات المتصفح.');
 root.append(c);
}
