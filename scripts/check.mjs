import {readFileSync} from 'node:fs';import {spawnSync} from 'node:child_process';
for(const path of ['engine/core.mjs','app.mjs','cli.mjs','examples/data.mjs']){if(spawnSync(process.execPath,['--check',path],{stdio:'inherit'}).status!==0)throw Error('Syntax check failed');}
for(const path of ['engine/core.mjs','app.mjs']){const s=readFileSync(path,'utf8');if(/\beval\s*\(|\bnew\s+Function\s*\(|\bfetch\s*\(|\binnerHTML\b|\bnode:child_process\b/.test(s))throw Error('Unexpected capability: '+path)}
console.log('Source checks passed (heuristic, not a security certification).');
