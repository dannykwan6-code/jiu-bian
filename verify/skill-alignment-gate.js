// skill-alignment-gate.js — Class C gate (pstack /correct, 2026-12-10).
//
// Rule: the verify-jiu-bian feature map must agree with the code it
// describes. A check that asserts something the code does not do is a
// check error, not a game defect — and it must be caught here, not by a
// human re-reading the file after a false FAIL.
//   - 05-settlement.md must NOT claim victory shows #endScreen: victory is
//     canvas-drawn only (_triggerVictory never calls ui.onEnd).
//   - 02-devour-levelup.md must instruct the driver to READ the choices
//     array before pressing 1/2/3 (card order is not fixed; pressing 1 and
//     then checking the attack stat assumes card 1 is the attack card).
//   - 04-human-form-dual-gate.md must NOT prescribe 40ms in-page polling
//     at 4x for gait sampling (0/250 run frames — sampling artefact); it
//     must prescribe 1x, Node-side ~20ms sampling.
//
// Usage: node verify/skill-alignment-gate.js <skill-dir>
//   (default skill dir: ../custom-skills/verify-jiu-bian — pass the dir
//   explicitly in CI; the gate reads features/02, 04, 05.)
// Exit 0 = gate passes, 1 = fails.
// Real past mistakes this gate catches:
//   - 05-settlement.md line 7 (2026-12-10): "#endScreen shown with
//     #endStats" for victory — false on main; round 2 of the settlement
//     verification false-FAILED on it, round 3 corrected it.
//   - 02-devour-levelup.md Driving step 3: press 1 then check the attack
//     stat, without reading choices first — round 1 assumed card 1 was
//     the attack card; round 2 had to reset autoPickTimer and check each
//     stat against the picked id.
//   - 04-human-form-dual-gate.md Gotchas: "contact frames dwell ~4 samples
//     at 40ms polling" — the 40ms/4x combination sampled 0/250 run frames
//     in round 3; round 4 (1x, Node 20ms) passed.
'use strict';
const fs = require('fs');
const path = require('path');

const dir = process.argv[2] || path.join(__dirname, '..', '..', 'custom-skills', 'verify-jiu-bian');
const read = f => fs.readFileSync(path.join(dir, 'features', f), 'utf8');
const problems = [];

const f05 = read('05-settlement.md');
const victoryLine = f05.split('\n').find(l => l.startsWith('- Victory:')) || '';
if (/#endScreen[^.]*shown|shown[^.]*#endScreen/i.test(victoryLine)) {
  problems.push('05-settlement.md: Victory line still claims #endScreen is shown on victory — victory is canvas-drawn only, #endScreen is defeat-only');
}
if (/Victory path:.*#endStats/.test(f05)) {
  problems.push('05-settlement.md: Victory driving step still tells the driver to screenshot #endStats — screenshot the canvas overlay and compare stats from __JB_STATS__()');
}

const f02 = read('02-devour-levelup.md');
if (!/read.*choices|choices.*before|confirm.*choices/i.test(f02)) {
  problems.push('02-devour-levelup.md: driving step must tell the driver to READ the choices array before pressing 1/2/3 (card order is not fixed)');
}

const f04 = read('04-human-form-dual-gate.md');
if (/40ms polling/.test(f04) && !/1x.*20ms|20ms.*1x/i.test(f04)) {
  problems.push('04-human-form-dual-gate.md: still prescribes 40ms polling for gait sampling — use 1x, Node-side ~20ms sampling (40ms at 4x sampled 0/250 run frames)');
}

if (problems.length) {
  console.log(`FAIL ${dir}`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log(`PASS ${dir} (05 victory canvas-only, 02 reads choices first, 04 samples gait at 1x/20ms)`);
