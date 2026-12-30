import { renderLogAnalyzer } from './modules/log-analyzer.js';
import { renderFileTools } from './modules/file-tools.js';
import { renderPacketDemo } from './modules/packet-demo.js';
import { renderOsintWorkspace } from './modules/osint-workspace.js';
import { renderWebLab } from './modules/web-lab.js';
import { renderCtf } from './modules/ctf.js';
import { renderReports } from './modules/reports.js';
import { renderCodePad } from './modules/code-pad.js';
import { renderWorkspace } from './modules/workspace.js';
import { renderIntegrations } from './modules/integrations.js';

const modules = [
  ['logs','محلل السجلات',renderLogAnalyzer],
  ['files','أدوات الملفات',renderFileTools],
  ['packets','محلل حزم تجريبي',renderPacketDemo],
  ['osint','مساحة OSINT عامة',renderOsintWorkspace],
  ['web','مختبر الويب',renderWebLab],
  ['ctf','تحديات CTF',renderCtf],
  ['reports','التقارير',renderReports],
  ['code','محرر الأكواد',renderCodePad],
  ['workspace','مساحة العمل',renderWorkspace],
  ['integrations','الخدمات المستقبلية',renderIntegrations]
];
const tabs = document.querySelector('#tabs');
const workspace = document.querySelector('#workspace');
document.querySelector('#tool-count').textContent = modules.length;
function open(id){
  const item = modules.find(x=>x[0]===id) || modules[0];
  tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.id===item[0]));
  workspace.replaceChildren();
  item[2](workspace);
}
for(const [id,label] of modules){
  const b=document.createElement('button'); b.textContent=label; b.dataset.id=id;
  b.addEventListener('click',()=>open(id)); tabs.append(b);
}
open('logs');
