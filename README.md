# 九變（Ninechange）

一隻幼狼喺血霧荒原獵殺、吞噬血肉晶核，逐步變大變強、化形為妖獸嘅 HTML5 Canvas 2D 動作小遊戲。

目前版本：`muse-visual-growth-v1`（2026-12-08）

## 點樣喺瀏覽器啟動

無 build step，唔使安裝任何嘢。

方法一（最簡單）：用桌面瀏覽器直接開啟 `index.html`。

方法二（本地 server）：喺 repo 根目錄執行：

```bash
python3 -m http.server
```

然後喺瀏覽器開 `http://localhost:8000/`。

遊戲係單檔 HTML：圖形用 Canvas 幾何繪製，音效用 WebAudio 即時合成，字體經 Google Fonts 載入（離線時會用後備 serif 字體）。repo 入面無獨立嘅 assets 或 audio 檔案。

## 操作方式

- 開始：按 `Enter` 或點擊「開始狩獵」。
- 移動：`WASD` 或方向鍵。
- 攻擊：自動攻擊，自動鎖定最近敵人，唔使按攻擊掣。升到 Lv6「二變」變成雙首妖狼，兩個頭各自獨立冷卻、分別鎖敵攻擊。
- 吞噬：走近敵人死亡後留下嘅血肉晶核，晶核會弧線吸入狼身。
- 升級三選一：按 `1` / `2` / `3` 或點擊揀卡（加攻擊／加移速／加吞噬範圍）。
- 手機：按住畫面拖動移動（無虛擬搖桿）。

## 目前已知 Bug

- 連食窗口闊，怪密時 combo 數字會好大。
- 早期難度偏易，企定都捱到。
- 音效要首次按鍵／點擊先解鎖（瀏覽器限制）。
- 手機無虛擬搖桿，要按住拖動移動。
- 離線時字體用後備 serif，唔係 Google Fonts 原字體。

## 版本

- `muse-visual-growth-v1`（2026-12-08）：Day 1–2 核心戰鬥場景＋吞噬視覺成長。詳見 [CHANGELOG.md](CHANGELOG.md)。
