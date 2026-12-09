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
