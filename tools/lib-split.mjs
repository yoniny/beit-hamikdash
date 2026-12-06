// tools/lib-split.mjs - LIB_SHARED_486 (the user, 6.12.2026: "4. לא יזיק לתוסף? אם לא תאחד"): ONE COPY OF THREE.JS FOR BOTH HOUSES.
// Until 4.8.5 each house's bundle.js held its own copy of three.js 187 and its addons (shared/00-lib.js from "plugin/lib/three.module.js"
// on: about 780 KB of the 2.7 / 3.6 MB of each minified bundle), so the plugin's package and the one-file HTML carried it twice. Now:
//
//   lib.js       var __TM_LIB_187 = function (performance, __export) { <three.js and its addons, as in 00-lib.js> return { <every
//                top-level name> }; };  - the same file for both houses (byte for byte: build-unified.mjs checks it and keeps one,
//                at the plugin's root; the one-file HTML holds it once and puts it into each house's page when the page is made)
//   bundle.js    00-lib.js's first part as it was (the IIFE's opening, the plugin's clock tm_clock and its `performance`, tm_yield,
//                esbuild's two helpers), then  var { <the library's names this house's code mentions> } = __TM_LIB_187(performance,
//                __export);  then the house's modules as before
//
// Each house still runs in its own frame, so each frame runs lib.js for itself: nothing is shared between the houses' objects (a class
// of one frame is not the other's - three.js's instanceof checks stay inside one frame). three.js gets the plugin's `performance` (the
// clock of the demonstrations' bar: DEMO_CLOCK_N1) as a parameter, as it got it before from the IIFE around it.
//
// The checks (each fails the build): the library's code names nothing outside itself but the browser's globals, `performance` and
// `__export`; no top-level name of a house is a name of the library (inside one IIFE the house's would have replaced the library's own);
// a house never assigns to a name of the library it does not declare itself (it would change its own copy, no longer the library's);
// and a variable of the library a house reads is never assigned in the library (the house holds the value it had when it was taken).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as acorn from 'acorn';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const LIB_FN = '__TM_LIB_187';
const MARK = '  // plugin/lib/three.module.js';
const LICENSE = '/**\n * @license\n * Copyright 2010-2023 Three.js Authors\n * SPDX-License-Identifier: MIT\n */\n';
// the browser's globals three.js and its addons read (tools/lib-split.mjs fails on any other free name: a name of the plugin's own)
const GLOBALS = new Set(('AbortController AbortSignal Array ArrayBuffer Boolean CustomEvent DOMParser DataView Error FinalizationRegistry Float16Array ' +
  'Float32Array Float64Array HTMLCanvasElement HTMLImageElement HTMLVideoElement Headers ImageBitmap ImageData Infinity Int16Array Int32Array ' +
  'Int8Array JSON Map Math Number Object OffscreenCanvas ProgressEvent Promise ReadableStream RegExp Request Response Set String Symbol ' +
  'TextDecoder TypeError URL Uint16Array Uint32Array Uint8Array Uint8ClampedArray VideoFrame WeakMap WeakRef WebGLRenderingContext ' +
  'XRWebGLBinding XRWebGLLayer __THREE_DEVTOOLS__ arguments console createImageBitmap document fetch isFinite isNaN navigator parseFloat ' +
  'parseInt self setTimeout window undefined NaN globalThis').split(' '));
const PARAMS = ['performance', '__export'];

const parseFn = (body, what) => {
  try { return acorn.parse('(async function () {\n' + body + '\n})', { ecmaVersion: 'latest' }).body[0].expression; }
  catch (e) { throw new Error('lib-split: ' + what + ' does not parse: ' + e.message); }
};
const kids = (n, f) => { for (const k in n) { const v = n[k]; if (Array.isArray(v)) { for (const x of v) if (x && typeof x.type === 'string') f(x, n, k); } else if (v && typeof v.type === 'string') f(v, n, k); } };
const isRef = (parent, key) => !(parent && (
  (parent.type === 'MemberExpression' && key === 'property' && !parent.computed) ||
  ((parent.type === 'Property' || parent.type === 'MethodDefinition' || parent.type === 'PropertyDefinition') && key === 'key' && !parent.computed && !parent.shorthand) ||
  parent.type === 'LabeledStatement' || parent.type === 'BreakStatement' || parent.type === 'ContinueStatement'));
const patNames = (p, out) => {
  if (!p) return out;
  if (p.type === 'Identifier') out.push(p.name);
  else if (p.type === 'AssignmentPattern') patNames(p.left, out);
  else if (p.type === 'RestElement') patNames(p.argument, out);
  else if (p.type === 'ArrayPattern') p.elements.forEach((e) => patNames(e, out));
  else if (p.type === 'ObjectPattern') p.properties.forEach((q) => patNames(q.value || q.argument, out));
  return out;
};
const FN = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);
// the names a function declares in itself (its parameters, its own name for an expression, every var / let / const / function / class /
// catch parameter in its body, not in the functions inside it): a little more than the true scopes - a name declared in one block of a
// function counts for all of it - which can only hide a finding, never make a false one; the findings are checked by hand anyway
function declaredIn(fn) {
  const s = new Set();
  for (const p of fn.params || []) patNames(p, []).forEach((x) => s.add(x));
  if (fn.type === 'FunctionExpression' && fn.id) s.add(fn.id.name);
  const w = (n) => {
    if (n.type === 'FunctionDeclaration' || n.type === 'ClassDeclaration' || n.type === 'ClassExpression') { if (n.id) s.add(n.id.name); }
    if (n.type === 'VariableDeclarator') patNames(n.id, []).forEach((x) => s.add(x));
    if (n.type === 'CatchClause' && n.param) patNames(n.param, []).forEach((x) => s.add(x));
    if (FN.has(n.type)) return;
    kids(n, w);
  };
  if (fn.body) (fn.body.type === 'BlockStatement' ? fn.body.body : [fn.body]).forEach(w);
  return s;
}
// every identifier the code reads or writes, with the function scopes it sits in: f(name, node, parent, stack of Sets, the top function)
function walkRefs(fn, f) {
  const stack = [];
  const w = (n, parent, key) => {
    if (FN.has(n.type)) { stack.push(declaredIn(n)); kids(n, w); stack.pop(); return; }
    if (n.type === 'Identifier' && isRef(parent, key)) f(n.name, n, parent, stack);
    kids(n, w);
  };
  w(fn, null, null);
}
const topNames = (fn) => {
  const s = new Map();
  for (const st of fn.body.body) {
    if ((st.type === 'FunctionDeclaration' || st.type === 'ClassDeclaration') && st.id) s.set(st.id.name, 'function');
    else if (st.type === 'VariableDeclaration') for (const d of st.declarations) patNames(d.id, []).forEach((x) => s.set(x, st.kind));
  }
  return s;
};

// 00-lib.js -> { prelude: its first part (stays in each bundle), body: three.js and its addons, names: the body's top-level names }
let cache = null;
export function libParts() {
  const file = path.join(root, 'shared', '00-lib.js');
  const src = fs.readFileSync(file, 'utf8');
  if (cache && cache.src === src) return cache;
  const k = src.indexOf('\n' + MARK + '\n');
  if (k < 0) throw new Error('lib-split: shared/00-lib.js has no line "' + MARK.trim() + '"');
  const prelude = src.slice(0, k + 1), body = src.slice(k + 1);
  const fn = parseFn(body, 'the library (shared/00-lib.js from "' + MARK.trim() + '")');
  const top = topNames(fn);
  const free = new Set();
  walkRefs(fn, (name, n, parent, stack) => { if (!stack.some((s) => s.has(name))) free.add(name); });
  const bad = [...free].filter((x) => !GLOBALS.has(x) && !PARAMS.includes(x));
  if (bad.length) throw new Error('lib-split: the library names what it does not declare (a name of the plugin\'s own?): ' + bad.join(', '));
  // the library's assigned top-level variables (a house that reads one would hold a stale value)
  const assigned = new Set();
  walkRefs(fn, (name, n, parent, stack) => {
    const w = (parent && parent.type === 'AssignmentExpression' && parent.left === n) || (parent && parent.type === 'UpdateExpression');
    if (w && top.has(name) && top.get(name) !== 'function' && top.get(name) !== 'const' && !stack.slice(1).some((s) => s.has(name))) assigned.add(name);
  });
  cache = { src, prelude, body, names: [...top.keys()], top, assigned };
  return cache;
}

// lib.js, readable (build.mjs and build-sheni.mjs minify it with the bundle's own options)
export function libText() {
  const { body, names } = libParts();
  return '// lib.js - three.js 187 and its addons for both houses of "בית המקדש" (LIB_SHARED_486, tools/lib-split.mjs): each house\'s page\n' +
    '// runs it before its bundle.js, which takes from it the names it uses\n' +
    'var ' + LIB_FN + ' = function (' + PARAMS.join(', ') + ') {\n' + body + (body.endsWith('\n') ? '' : '\n') +
    '  return { ' + names.map((x) => x + ': ' + x).join(', ') + ' };\n};\n' + LICENSE;
}

// the house's text in place of 00-lib.js: the prelude, and the library's names its code (`code`: all its other parts, joined) mentions
export function houseLibPart(code, house) {
  const { prelude, top, assigned } = libParts();
  const fn = parseFn(code.split('__PLUGIN_VERSION__').join('0.0.0'), house + ': the house\'s code');
  const own = topNames(fn);
  const clash = [...own.keys()].filter((x) => top.has(x));
  if (clash.length) throw new Error('lib-split: ' + house + ' declares at its top level a name of the library: ' + clash.join(', ') + ' - rename it');
  const used = new Set(), writes = [];
  walkRefs(fn, (name, n, parent, stack) => {
    if (!top.has(name) || stack.some((s) => s.has(name))) return;   // a name the house declares itself (in any function round it) is its own
    used.add(name);
    if ((parent && parent.type === 'AssignmentExpression' && parent.left === n) || (parent && parent.type === 'UpdateExpression')) writes.push(name);
  });
  if (writes.length) throw new Error('lib-split: ' + house + ' assigns to the library\'s ' + [...new Set(writes)].join(', ') + ' (it would change its own copy only)');
  const stale = [...used].filter((x) => assigned.has(x));
  if (stale.length) throw new Error('lib-split: ' + house + ' reads the library\'s variable(s) ' + stale.join(', ') + ', which the library changes (the house would keep the first value)');
  const names = [...used].sort();
  return prelude +
    '  // LIB_SHARED_486 (tools/lib-split.mjs): three.js and its addons come from lib.js, loaded by the page before this file\n' +
    '  if (typeof ' + LIB_FN + ' !== "function") throw new Error("lib.js (three.js) was not loaded before bundle.js");\n' +
    '  var { ' + names.join(', ') + ' } = ' + LIB_FN + '(' + PARAMS.join(', ') + ');\n';
}

// node tools/lib-split.mjs: the library's numbers (no files written)
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const p = libParts();
  console.log('library: ' + p.names.length + ' top-level names; assigned variables: ' + p.assigned.size + '; lib.js readable ' + libText().length + ' chars');
}
