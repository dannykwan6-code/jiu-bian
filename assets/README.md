# Lv8 三首妖狼素材（Nano Banana 3，A/B 整合測試）

- `lv8-three-head-wolf-original.jpg`：用戶指定三首妖狼素材原檔，原樣保留（1024×1024，SHA-256 `1bdd54171bf432e4358fd62bfd36b04d0945c7fdb9c2fcc0ab3f461805861141`）。
- `lv8-three-head-wolf-with-shadow-original.jpg`：同圖連地面陰影版本原檔。
- `lv8-shadow-only-original.jpg`：陰影單獨圖原檔。
- `lv8-three-head-wolf-transparent.png`：摳白底後透明圖（790×670，本地保留）。

## 透明度檢查與摳圖（2026-12-09，工具量測）

原檔真格式 JPEG、RGB、無 alpha 通道，四角純白 (255,255,255)，白底焗死。用戶批准摳走白底後：以 border flood-fill 標記連通近白背景（min 通道 >238、低飽和），邊緣 3px alpha matting（按白度漸變）＋去白暈 decontaminate（unmultiply 白底）＋0.7px 羽化，裁至角色 bbox (132,240)–(902,890) 加 10px padding。結果四角 alpha=0、半透明像素約 1.9%，角色設計／顏色／耳爪尾三首完整，唔重繪唔改色。

## 整合方式

GitHub push 工具只支援 UTF-8 文字檔，binary 原檔／透明 PNG 未能經工具入 repo（原檔保留本地 `assets/`）。遊戲內用摳圖縮至 640×543 WebP（66,994 bytes）base64 內嵌 `index.html`，`JB.LV8_ASSET.present=true`，Lv8 預設素材版；`?lv8asset=0` 即時回退程序化版本，載入失敗或 alpha 閘門（四角 alpha 量測）唔過亦自動回退。日後有真正透明 PNG 原檔，可經 GitHub 網頁上載入 `assets/` 再改 `JB.LV8_ASSET.src`。
