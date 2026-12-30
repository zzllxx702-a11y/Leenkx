import { mountSocial } from './social.js';
import { mountTools } from './tools.js';
import { mountTerminal } from './terminal.js';
import { mountMissions } from './missions.js';
import { mountReports } from './reports.js';
import { mountWorkspace } from './workspace.js';
import { mountAcademy } from './academy.js';
import { mountLab } from './lab.js';
const appData=[
 ['dashboard','لوحة القيادة','نظرة عامة','⌂','tpl-dashboard',null],
 ['missions','مركز المهام','تتبع تقدمك','✧','tpl-missions',mountMissions],
 ['social','Social Discovery','روابط عامة','◎','tpl-social',mountSocial],
 ['tools','Cyber Tools','أدوات محلية','⌘','tpl-tools',mountTools],
 ['terminal','Linux Shell','محاكي آمن','›_','tpl-terminal',mountTerminal],
 ['academy','Cyber Academy','مسارات تعلم','▤','tpl-academy',mountAcademy],
 ['lab','Security Lab','مختبر دفاعي','⬡','tpl-lab',mountLab],
 ['reports','Reports','تقارير محلية','▧','tpl-reports',mountReports],
 ['workspace','Workspaces','ملاحظات محلية','▣','tpl-workspace',mountWorkspace],
 ['integrations','Integrations','ميزات مستقبلية','⎔','tpl-integrations',null]
];
export function registerApps(){return appData.map(([id,name,desc,icon,tpl,mount])=>({id,name,desc,icon,tpl,mount}));}
