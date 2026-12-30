import { registerApps } from './modules/apps.js';
import { logActivity } from './modules/activity.js';
import { initShell } from './modules/shell.js';
import { initPwa } from './modules/pwa.js';
const apps=registerApps();
initShell(apps,logActivity);
initPwa();
