// Fast bulk IBAN validator (ISO 13616 mod-97), pure Node.
// Grader protocol: /input/<id>.in -> /output/<id>.out, one IBAN per line.
// Fallback: stdin -> stdout (public sample check).
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';

const buf = new Int32Array(64);

function solve(data) {
  const out = [];
  let codes = buf;
  let n = 0;          // chars stored (capped)
  let len = 0;        // true stripped length
  let c0 = -1, c1 = -1; // first two stripped chars
  let lineHas = false;

  const flush = () => {
    if (!lineHas && len === 0) { out.push('XX INVALID'); return; }
    const leadLetters = c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90;
    if (!leadLetters) { out.push('XX INVALID'); return; }
    const cc = String.fromCharCode(c0, c1);
    if (len < 15 || len > 34) { out.push(cc + ' INVALID'); return; }
    // format: CC + 2 digits + alnum
    if (codes[2] < 48 || codes[2] > 57 || codes[3] < 48 || codes[3] > 57) {
      out.push(cc + ' INVALID'); return;
    }
    for (let i = 4; i < len; i++) {
      const c = codes[i];
      if (!((c >= 48 && c <= 57) || (c >= 65 && c <= 90))) {
        out.push(cc + ' INVALID'); return;
      }
    }
    // mod-97 over rearranged: chars 4..len-1 then 0..3
    let rem = 0;
    for (let k = 0; k < len; k++) {
      const c = codes[k < len - 4 ? k + 4 : k - (len - 4)];
      if (c >= 65) rem = (rem * 100 + (c - 55)) % 97;
      else rem = (rem * 10 + (c - 48)) % 97;
    }
    out.push(cc + (rem === 1 ? ' VALID' : ' INVALID'));
  };

  for (let i = 0; i < data.length; i++) {
    let c = data[i];
    if (c === 10) { // \n
      flush();
      n = 0; len = 0; c0 = -1; c1 = -1; lineHas = false;
      continue;
    }
    if (c === 32 || c === 13) continue; // space, CR (spec: strip spaces only)
    lineHas = true;
    if (c >= 97 && c <= 122) c -= 32; // uppercase
    if (len === 0) c0 = c; else if (len === 1) c1 = c;
    if (n < 64) codes[n++] = c;
    len++;
  }
  // trailing line without newline (ignore a single trailing empty)
  if (lineHas || len > 0) flush();
  return out.join('\n') + (out.length ? '\n' : '');
}

let usedFiles = false;
try {
  if (existsSync('/input')) {
    const files = readdirSync('/input').filter(f => f.endsWith('.in'));
    if (files.length) {
      usedFiles = true;
      mkdirSync('/output', { recursive: true });
      for (const f of files) {
        const data = readFileSync('/input/' + f);
        writeFileSync('/output/' + f.slice(0, -3) + '.out', solve(data));
      }
    }
  }
} catch { usedFiles = false; }

if (!usedFiles) {
  const data = readFileSync(0);
  process.stdout.write(solve(data));
}
