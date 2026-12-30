const fs = require('node:fs');
const path = require('node:path');
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inDir).find((f) => f.endsWith('.in'));
const data = fs.readFileSync(path.join(inDir, name));
// Byte-exact: only LF ends a line, every other byte stays with its line.
let lines = [];
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) { lines.push(data.subarray(start, i + 1)); start = i + 1; }
}
if (start < data.length) lines.push(Buffer.concat([data.subarray(start), Buffer.from([10])]));
lines.reverse();
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, '.out')), Buffer.concat(lines));
