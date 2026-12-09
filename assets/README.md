# Lv8 三首妖狼素材（Nano Banana 3，A/B 整合測試）

- `lv8-three-head-wolf-original.jpg`：用戶指定三首妖狼素材原檔，原樣保留（1024×1024）。
- `lv8-three-head-wolf-with-shadow-original.jpg`：同圖連地面陰影版本原檔。
- `lv8-shadow-only-original.jpg`：陰影單獨圖原檔。

## 透明度檢查（2026-12-09，工具量測）

三張檔案真格式均為 JPEG、RGB、無 alpha 通道，四角像素均為純白 (255,255,255)，即白底焗死、並非透明 PNG。按任務卡要求唔自行摳圖／改圖，程序化 Lv8 保持預設同 fallback，素材原檔保留喺本地 `assets/`。註：現有 GitHub push 工具只支援 UTF-8 文字檔，binary JPEG 原檔未能經工具入 repo（push 實測報 `is not UTF-8`，SSH 亦無存取權）；原檔 SHA-256：指定素材 `1bdd54171bf432e4358fd62bfd36b04d0945c7fdb9c2fcc0ab3f461805861141`。有真正透明 PNG 時請一併以 GitHub 網頁上載入 `assets/`。

## 啟用資產路徑

提供真正透明 PNG 放到 `assets/lv8-three-head-wolf.png` 後，用 `?lv8asset=1` 開遊戲即啟用 A/B 資產繪製；載入器會先量四角 alpha，唔透明或載入失敗自動回退程序化版本。唔加參數永遠行程序化版本。
