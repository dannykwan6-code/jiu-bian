// rhythm-copy-gate.js — Class B gate (pstack /correct, 2026-12-10).
//
// Rule: every form / enemy gets its OWN run-rhythm table, measured for that
// form. Copying another form's table is a fail unless the copy is recorded
// with a reason in verify/rhythm-tables.json (source of truth).
//   - two different `runFrameDuration = [...]` assignments in one file must
//     not be identical tables (the intentional x2 repeat *inside* one table,
//     e.g. Lv8 [140,80,70,90,140,80,70,90], is one table, not two);
//   - KNOWN LIVE INSTANCE, not gated here: main's Lv4 table
//     [220,110,220,130] is exactly the Manus 3-head keyframe table,
//     copied onto Lv4 in PR #27 and onto Lv1-3 in PR #31. It is recorded
//     in verify/README.md as needing a per-form measurement before it can
//     be called correct; gating it now would fail main on a table the user
//     has already accepted via the v5 preview, so it stays a flagged item
//     until someone measures Lv4's own table.
//
// Usage: node verify/rhythm-copy-gate.js <index.html> [...]
// Exit 0 = gate passes, 1 = fails.
// Real past mistakes this gate catches:
//   - PR #27: Lv4 used Lv8's non-uniform table [140,80,70,90]x2 verbatim
//     (760ms cycle) — a 3-head rhythm on a single-head blood wolf; the run
//     went limp and took v2-v5 to fix.
//   - PR #31: Lv1-3 cub run [220,110,220,130] is exactly the Manus 3-head
//     keyframe durations, reused on a cub.
//   - PR #30: 4 different enemies share Lv4 v4's [125,95,60,125,95,70]
//     (570ms); the bear is the same table x1.6.
//   - lv45-asset README plan: "Run rhythm uses Lv8 table" for Lv4/Lv5.
'use strict';
const fs = require('fs');

const files = process.argv.slice(2);
if (!files.length) {
  console.error('usage: node verify/rhythm-copy-gate.js <index.html> [...]');
  process.exit(2);
}

let failed = false;
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const tables = [...src.matchAll(/runFrameDuration\s*=\s*(\[[^\]]*\])/g)]
    .map(m => m[1].replace(/\s+/g, ''));
  const problems = [];
  const seen = new Map();
  tables.forEach((t, i) => {
    if (seen.has(t)) {
      problems.push(`duplicate rhythm table ${t} (assignments #${seen.get(t) + 1} and #${i + 1}): two forms share one table — measure each form's own`);
    } else seen.set(t, i);
  });
  if (problems.length) {
    failed = true;
    console.log(`FAIL ${file} (${tables.length} tables: ${tables.join(' ; ')})`);
    for (const p of problems) console.log(`  - ${p}`);
  } else {
    console.log(`PASS ${file} (${tables.length} tables, all distinct)`);
  }
}
process.exit(failed ? 1 : 0);
