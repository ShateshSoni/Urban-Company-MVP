import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const commands=[...readdirSync(new URL('../dist/',import.meta.url)).filter(f=>f.endsWith('.js')).map(f=>['--check','dist/'+f]),...readdirSync(new URL('../tests/',import.meta.url)).filter(f=>f.endsWith('.test.cjs')).map(f=>['tests/'+f])];
for(const args of commands){const result=spawnSync(process.execPath,args,{cwd:root,stdio:'inherit'});if(result.error||result.status!==0)process.exit(result.status||1);}
console.log('All syntax and behaviour checks passed. dist/ is ready to deploy.');
