import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = readdirSync(inputDir)[0];
const outName = (name.endsWith('.in') ? name.slice(0, -3) : name) + '.out';
const b = readFileSync(inputDir + '/' + name);
const view = new Uint8Array(b.buffer, b.byteOffset, b.length);
const U = view;
const N = U.length;

let i = 0;
let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;

while (i < N) {
  let c = U[i];
  while (c <= 32) c = U[++i];
  if (i >= N) break;

  let neg = false;
  if (c === 45) {
    neg = true;
    c = U[++i];
  }

  let val = 0;
  while (c >= 48 && c <= 57) {
    val = val * 10 + (c - 48);
    c = U[++i];
  }
  if (neg) val = -val;

  count++;
  sum += val;
  if (val < min) min = val;
  if (val > max) max = val;
}

if (count === 0) {
  min = 0;
  max = 0;
}

writeFileSync(
  outputDir + '/' + outName,
  String(count) + '\n' + String(sum) + '\n' + String(min) + '\n' + String(max) + '\n',
);
