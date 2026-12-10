# 《九變》/correct 規則對執行表（2026-12-10）

來源：pstack `/correct` 原版。每條規則配一個執行佢嘅檢查；冇執行器嘅規則只係希望，唔算修好。

| 規則 | 執行器 | 層級 | 點解更高層唔得 |
|---|---|---|---|
| 動畫驗收要 loop 播放＋量 dwell 比例，唔可以淨睇靜止圖／數夠 5 格唔同幀 | `verify/gait-loop-gate.js`（審 verify 腳本：要有 dwell 斷言＋接觸>通過比例＋1x／~20ms 採樣） | lint／測試 | 架構層做唔到：遊戲本身係 canvas＋逐幀圖，冇類型系統可以令「淨睇靜止圖」寫唔出；只能喺驗收腳本層攔 |
| 每個形態／敵人用自己量度嘅跑步節奏表，唔可以照抄另一形態嘅表 | `verify/rhythm-copy-gate.js`（審 `index.html`：兩個 `runFrameDuration` 賦值唔可以係同一張表） | lint | 架構層做唔到：節奏表係逐形態手寫常數，冇共用類型可以禁抄；只能喺提交前掃重複表 |
| 驗證技能特徵地圖要同 code 一致：勝利係 canvas 畫、揀卡前先讀 `choices`、步態用 1x／~20ms 採樣 | `verify/skill-alignment-gate.js`（審 `features/02、04、05`） | lint（maintain 對齊檢查） | 文件層本身就係錯嘅來源；要一個會 fail 嘅檢查先攔到，唔係多寫一段文字 |

## 已知而未入閘嘅實例

- main 嘅 Lv4 表 `[220,110,220,130]` 同 Manus 三首 keyframes 表完全相同（PR #27 由 Lv8 抄去 Lv4，PR #31 再用喺 Lv1–3 幼崽）。用戶已接受 v5 預覽，呢張表留待按形態重新量度，唔喺今次閘住 main。
- `verify/gait-loop-gate.js` 唔審遊戲 code，只審驗收腳本；真正嘅 loop 播放證據（GIF／video）仍然要人眼喺 PR 驗收嗰陣睇——閘門攔「冇 dwell 斷言」，唔攔「dwell 數字係咪靚」。

## 點跑

```bash
node verify/gait-loop-gate.js <verify-script.js> [...]
node verify/rhythm-copy-gate.js <index.html> [...]
node verify/skill-alignment-gate.js <path-to-verify-jiu-bian-skill-dir>
```

全部 exit 0 先可以話通過；任何一項 exit 1 就要修，唔可以放寬門檻嚟過。

## 證明（2026-12-10，全部留低喺本 PR 嘅 commit 訊息／docs）

- `gait-loop-gate.js` 喺三份舊 Lv8 verify 腳本（lv8-rhythm／lv8-runfix／pr21-fix）上面 FAIL（無 dwell、40ms 採樣、≥5 格＋一張靜止圖）；喺 `lv45-verify.js`（10ms `pollRunDwell`＋dwell 比例斷言）上面 PASS。
- `rhythm-copy-gate.js` 喺重建嘅 PR #27 狀態（Lv4 用 Lv8 表）上面 FAIL；喺 main `index.html`（兩張表唔同）上面 PASS。
- `skill-alignment-gate.js` 喺修復前嘅技能檔上面 FAIL（4 項問題）；修復後 PASS；喺重建嘅舊版 05 檔上面仍然 FAIL。
