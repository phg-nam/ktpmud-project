import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cwd=fileURLToPath(new URL('../src/',import.meta.url));
function run(args) {
 const r=spawnSync(process.execPath,args,{cwd,stdio:'inherit'});
 if(r.error)throw r.error;
 if(r.status!==0)process.exit(r.status||1);
}
run(['--test','tests/pwa.test.mjs']);
run(['tests/api_contract.mjs']);
console.log('PASS: PWA and API contract (mocked transport).');

