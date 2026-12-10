# Lv4–Lv5 噬月血狼素材（Manus，2026-12-09）

- `source/lv45_idle_6frames.png`：Manus 噬月血狼待機 sheet 原檔（2376×1344，3×2，6 幀，白底）。
- `source/lv45_run_8frames.png`：奔跑 sheet 原檔（3168×1344，4×2，8 幀，白底）。
- `source/lv45_attack_8frames.png`：攻擊 sheet 原檔（3168×1344，4×2，8 幀，白底）。
- `assets/lv45-sprite/idle_01.png`–`idle_06.png`、`run_01.png`–`run_08.png`、`attack_01.png`–`attack_08.png`：每幀 1024×1024、真透明（四角 alpha=0）；`lv45-sprite-sheet.png`（4096×1536，8 列 x 3 行、每格 512px，行序 idle／run／attack）。

## 摳圖與對齊（2026-12-10，工具量測）

整張 sheet border flood-fill 標記連通近白背景（min 通道 >238、低飽和）＋大面積封閉白洞（腿間，>600px）一併去除，邊緣 3px alpha matting（按白度漸變）＋去白暈 decontaminate（unmultiply 白底）＋0.7px 羽化；連通域抽取每幀最大主體（6／8／8 個），避免均分格線切爛越格頭尾或帶入鄰幀碎片。Idle 右列頭部近 sheet 邊緣但像素量測證實鼻尖止於 x=2319（邊緣前 57px 白邊），並無裁切。

- 獨立 PNG：每幀 1024×1024、真透明（四角 alpha=0、半透明邊緣約 0.7–0.9%）。
- 對齊：各 sheet 中位 trim 闊度正規化至 820px（idle ×1.0567、run ×1.0663、attack ×1.1126；sheet 內單一縮放唔拉伸），中心 x 511–512、腳底基線 y=940 全幀一致，唔左右跳位、唔忽大忽小。

## 整合方式

GitHub push 工具只支援 UTF-8 文字檔，binary 原檔／透明 PNG 未能經工具入 repo（原檔保留本地 `assets/`）。遊戲內用 448×448 WebP（每幀約 19–25KB，總 469,352 bytes）base64 內嵌 `index.html`（`JB.LV45_FRAMES`，`totalBytes=469352`）；播放真實時間計（idle 約 6fps ping-pong、run 六格循環［run_04、run_05、run_07、run_03、run_06-fixed、run_01］、[172,74,86,172,74,102]ms、680ms 一圈、attack 一次 0.56 秒節流；2026-12-10 跛腳修正 v5 最終版：用戶批咗 4 格預覽（220／110／220／130ms）後加返兩個中間幀，INT-B 幀拉返關鍵幀身體線（頂部 310、高度 629），六格最大跳 53px，run_02／run_08 唔再喺跑步出現），逐幀失敗回退程序化 rig，`?lv45frames=0` 單張 idle 幀、`?lv45asset=0` 程序版。Contact sheet（22 幀深色底）本地 `workspace/jiu-bian-lv45-asset/contact-sheet-45.png`。切圖腳本 `workspace/jiu-bian-lv45-asset/cut45.py`，整合腳本 `integrate.py`，驗證腳本 `verify/lv45-verify.js`。
