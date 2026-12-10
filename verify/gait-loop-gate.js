// gait-loop-gate.js — Class A gate (pstack /correct, 2026-12-10).
//
// Rule: animation acceptance must be proved by LOOP playback with a measured
// dwell ratio, never by stills or by counting distinct frames.
//   - the verify script must sample the run frame index over time and assert
//     contact-frame dwell > passing-frame dwell (ratio, not absolute ms);
//   - sampling must be at 1x presentation speed from Node (~20ms cadence),
//     NOT 40ms in-page polling at 4x test speed (that misses the short run
//     windows between attack-clip restarts — 2026-12-10 human-form-dual-gate
//     round 3: 0/250 run frames at 4x, a sampling artefact);
//   - a single screenshot / a count of distinct frames (>=5) is NOT gait proof.
//
// Usage: node verify/gait-loop-gate.js <verify-script.js> [...]
// Exit 0 = gate passes, 1 = fails (lists every missing requirement).
// Real past mistakes this gate catches:
//   - jiu-bian-lv8-rhythm/verify/verify.js (also copied verbatim into
//     jiu-bian-lv8-runfix/verify/verify.js and jiu-bian-pr21-fix/verify-lv8.js):
//     run check only asserted >=5 distinct run frames + one still
//     (lv8-frames-run.png); no dwell assertion. Lv4's limp (run_01 front
//     paw off ground, longest dwell 140ms) is exactly the class of defect
//     that check cannot see — the user caught it watching a loop.
//   - PR #21 v1: a single still image, 12/12 PASS; PR #21 v2: 22/22
//     frame-by-frame still inspection; both missed the run gait the user
//     later flagged from video.
'use strict';
const fs = require('fs');

const files = process.argv.slice(2);
if (!files.length) {
  console.error('usage: node verify/gait-loop-gate.js <verify-script.js> [...]');
  process.exit(2);
}

let failed = false;
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const problems = [];
  // 1. Must assert a dwell ratio (contact > passing), not just frame variety.
  if (!/dwell/i.test(src) || !/contact/i.test(src) || !/passing/i.test(src)) {
    problems.push('no dwell assertion: script never measures contact-vs-passing dwell');
  }
  if (!/contact\s*>\s*passing|passing\s*\*\s*1\.[0-9]|dwell.*ratio|ratio.*dwell/i.test(src)) {
    problems.push('no dwell-ratio threshold: must assert contact dwell > passing dwell (e.g. >1.4x)');
  }
  // 2. 40ms in-page polling is only acceptable as a coarse mode scan, never
  // as the gait evidence: at 4x it sampled 0/250 run frames (round 3
  // artefact). A script whose ONLY sampling is 40ms polling fails; a
  // script that also measures dwell at <=20ms (e.g. lv45-verify.js
  // pollRunDwell at 10ms) passes this rule.
  const hasFineSampling = /setInterval\([^)]*,\s*(10|20)\s*\)/.test(src);
  if (/,\s*40\s*\)/.test(src) && !/dwell/i.test(src) && !hasFineSampling) {
    problems.push('gait evidence is 40ms in-page polling with no dwell measurement: misses run windows at 4x (0/250 artefact); sample at 1x, Node-side ~20ms');
  }
  // 3. A screenshot + distinct-frame count is not gait proof on its own.
  const countsFrames = /new Set\(.*\.size\s*>=\s*5|distinct.*>=\s*5/i.test(src);
  const hasScreenshot = /screenshot\(/.test(src);
  if (countsFrames && hasScreenshot && !/dwell/i.test(src)) {
    problems.push('gait "proof" is >=5 distinct frames + one still screenshot: stills cannot show a limp');
  }
  if (problems.length) {
    failed = true;
    console.log(`FAIL ${file}`);
    for (const p of problems) console.log(`  - ${p}`);
  } else {
    console.log(`PASS ${file}`);
  }
}
process.exit(failed ? 1 : 0);
