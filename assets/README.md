# Lv8 三首妖狼素材（Nano Banana 3，A/B 整合測試）

- `lv8-three-head-wolf-original.jpg`：用戶指定三首妖狼素材原檔，原樣保留（1024×1024，SHA-256 `1bdd54171bf432e4358fd62bfd36b04d0945c7fdb9c2fcc0ab3f461805861141`）。
- `lv8-three-head-wolf-with-shadow-original.jpg`：同圖連地面陰影版本原檔。
- `lv8-shadow-only-original.jpg`：陰影單獨圖原檔。
- `lv8-three-head-wolf-transparent.png`：摳白底後透明圖（790×670，本地保留）。

## 透明度檢查與摳圖（2026-12-09，工具量測）

原檔真格式 JPEG、RGB、無 alpha 通道，四角純白 (255,255,255)，白底焗死。用戶批准摳走白底後：以 border flood-fill 標記連通近白背景（min 通道 >238、低飽和），邊緣 3px alpha matting（按白度漸變）＋去白暈 decontaminate（unmultiply 白底）＋0.7px 羽化，裁至角色 bbox (132,240)–(902,890) 加 10px padding。結果四角 alpha=0、半透明像素約 1.9%，角色設計／顏色／耳爪尾三首完整，唔重繪唔改色。

## 整合方式

GitHub push 工具只支援 UTF-8 文字檔，binary 原檔／透明 PNG 未能經工具入 repo（原檔保留本地 `assets/`）。遊戲內用摳圖縮至 640×543 WebP（66,994 bytes）base64 內嵌 `index.html`，`JB.LV8_ASSET.present=true`，Lv8 預設素材版；`?lv8asset=0` 即時回退程序化版本，載入失敗或 alpha 閘門（四角 alpha 量測）唔過亦自動回退。日後有真正透明 PNG 原檔，可經 GitHub 網頁上載入 `assets/` 再改 `JB.LV8_ASSET.src`。

## 逐幀動畫素材（2026-12-09，PR #21 更新）

來源：已生成並逐張目視驗收嘅 sprite sheets——待機 4 幀（2x2，尾巴位置變化做呼吸感）、奔跑 6 幀（3x2 gallop cycle）、攻擊 4 幀（2x2，蓄力→撲擊張口→峰值→收勢）；全部幀三個頭齊全、毛色體型一致、耳爪尾完整、白底、無文字。原 sheet 本地保留（`workspace/jiu-bian-lv8-asset/frames/`，binary 未能經 push 工具入 repo）。

摳圖方法：整張 sheet border flood-fill 標記連通近白背景（min 通道 >238、低飽和）＋大面積封閉白洞（腿間，>600px）一併去除，邊緣 3px alpha matting（按白度漸變）＋去白暈 decontaminate（unmultiply 白底）＋0.7px 羽化；連通域抽取每幀最大主體（4／6／4 個），避免均分格線切爛越格頭尾或帶入鄰幀碎片。每幀 trim 後按中心＋腳底（bbox 底）對齊統一畫布 464×403，各 sheet 以最大 bbox 闊度縮放至 448px 為基準（idle ×0.6038、run ×0.6819、attack ×0.5803，幀間比例一致、唔逐幀拉伸變形），四角 alpha=0（逐幀量測）。

整合：14 幀 WebP q82，逐幀 25,898–37,462 bytes，總 443,834 bytes，base64 內嵌 `index.html`（`JB.LV8_FRAMES`，`totalBytes=443834`）；播放真實時間計（idle 約 5fps ping-pong、run 9–12fps、attack 一次 0.42 秒節流），逐幀失敗回退單張素材，`?lv8frames=0` 單張、`?lv8asset=0` 程序版。Contact sheet（14 幀深色底）本地 `workspace/jiu-bian-lv8-asset/frames/contact-sheet.png`。

## 逐幀 Sprite v2（2026-12-09，待機 6／奔跑 8／攻擊 8）

以同一張原始三首妖狼作基準生成三組 sheet（idle 3x2、run 4x2、attack 4x2），逐幀目視驗收 22/22：三頭齊全、身份大小位置毛色、比例、3/4 視角、光源輪廓一致，無文字背景展示台黑矩形。摳白底方法同上（flood-fill＋alpha matting＋去白暈＋連通域最大主體）。

- 獨立 PNG：`assets/lv8-sprite/idle_01.png`–`idle_06.png`、`run_01.png`–`run_08.png`、`attack_01.png`–`attack_08.png`，每幀 1024×1024、真透明（四角 alpha=0、半透明邊緣約 1.0–1.3%）。
- Sprite Sheet：`assets/lv8-sprite/lv8-sprite-sheet.png`（4096×1536，8 列 x 3 行、每格 512px，行序 idle／run／attack）。
- 對齊：各 sheet 中位 trim 闊度正規化至 820px（idle ×1.2833、run ×1.5074、attack ×1.4488；sheet 內單一縮放唔拉伸），中心 x 511–512、腳底基線 y=940 全幀一致，唔左右跳位、唔忽大忽小。
- Binary PNG 未能經 GitHub push 工具入 repo（只支援 UTF-8），本地保留；遊戲內用 448×448 WebP 總 565,754 bytes base64 內嵌 index.html，逐幀失敗回退單張素材／程序版。

## 奔跑幀重做 v2（2026-12-09，對角小跑）

用戶指出奔跑步態怪，只重做 run 8 幀：對角小跑逐幀腿位寫明（對角支撐→收回中立→另一對角→收回，兩輪循環），起伏收細唔騰空。`assets/lv8-sprite/run_01.png`–`run_08.png` 已更新（1024×1024 真透明、四角 alpha=0），Sprite Sheet 已重建；遊戲內奔跑 WebP 210,744 bytes，幀率 8–10fps。原 sheet 本地 `workspace/jiu-bian-lv8-runfix/`。

## Lv6–Lv7 雙首妖狼逐幀（2026-12-09）

- 唯一基準：Nano Banana 3 雙首圖（本地 `lv6-two-head-nano-original.jpg`，白底 JPEG 無 alpha）；九宮格做形態設計基準。
- 待機／奔跑直接切用戶 sheet（`lv6-idle6-sheet-original.jpg`、`lv6-run8-sheet-original.jpg`）；攻擊以同一基準生成。
- 獨立 PNG 22 張（1024×1024 真透明）+ `lv6-sprite-sheet.png` 本地保留 `assets/lv6-sprite/`，binary 未能經 push 工具入 repo，要入 repo 經 GitHub 網頁上載。
- 自家生成雙首圖基準嘅舊逐幀已棄用，檔案保留喺本地 old-ref-abandoned，唔刪。

---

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
