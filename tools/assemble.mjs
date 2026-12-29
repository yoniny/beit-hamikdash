// Assemble bundle.js for the First Temple plugin: header + three.js lib prefix (from the Second Temple bundle) + our modules + entry.
// Usage: node tools/assemble.mjs [outFile]  (run from the bayit1 folder; default plugin/bundle.js). Then: node --check plugin/bundle.js
import fs from 'node:fs';
import path from 'node:path';
import { houseText, verifyHouse } from './house-slots.mjs';
import { houseLibPart } from './lib-split.mjs';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const src = path.join(root, 'src');
const order = ['00-lib.js', '10-core.js', '20-mount.js', '30-courts.js', '40-altar.js', '45-vessels.js', '50-heichal.js', '55-interior.js', '57-kelim.js', '58-ark.js', '59-parallels.js', '60-palace.js', '61-hakhel.js', '70-ui.js', '72-words.js', '75-tour.js', '85-hq.js', '90-entry.js'];
// 21.11.2026 (stage 2 of the split): a module is read through tools/house-slots.mjs - from src/, or from shared/ with this house's
// slots (src/slots/) and the figures' kits (shared/frag/) put in; the text that comes out is the same as before, byte for byte
const header = houseText('rishon', 'header.txt');
// LIB_SHARED_486 (tools/lib-split.mjs): three.js is lib.js, one file for both houses; in place of 00-lib.js the bundle holds its
// first part (the IIFE's opening, the plugin's clock) and takes from lib.js the library's names its modules mention
const texts = order.map((f) => { let t = houseText('rishon', f); if (!t.endsWith('\n')) t += '\n'; return t; });
texts[order.indexOf('00-lib.js')] = houseLibPart(texts.filter((t, i) => order[i] !== '00-lib.js').join(''), 'rishon');
let out = header;
order.forEach((f, i) => {
  if (f !== '00-lib.js') out += '\n  // plugin/js/' + f + '\n';
  out += texts[i];
});
verifyHouse('rishon');   // every file of shared/ and src/slots/ was read
out += '})();\n/**\n * @license\n * Copyright 2010-2023 Three.js Authors\n * SPDX-License-Identifier: MIT\n */\n';
{ const { addSlices } = await import('./slices.mjs'); const r = addSlices(out); out = r.code; console.log('slices: ' + r.fns + ' builders, ' + r.yields + ' stops'); }   // PERF_800 (tools/slices.mjs)
// optional argument: another output file (parallel work must not overwrite each other's plugin/bundle.js)
const outFile = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'plugin', 'bundle.js');
fs.writeFileSync(outFile, out, 'utf8');
console.log(path.basename(outFile) + ' written:', out.length, 'chars');
