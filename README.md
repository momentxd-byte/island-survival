# 🏝️ 夢幻島嶼 Dream Island

真正 3D、療癒精緻、操作簡單的休閒冒險遊戲。原創低多邊形奇幻島嶼：村莊房屋、森林、海洋、燈塔、碼頭小船、彩虹與蝴蝶，收集 12 顆星星。

## 玩法
- **觸控搖桿**（左下）移動，**跳躍**按鈕跳，拖曳畫面轉第三人稱視角，**視角**按鈕切換遠/近景
- 鍵盤：WASD / 方向鍵移動，空白鍵跳躍
- 目標：收集島上 12 顆星星 ⭐

## 技術
- Three.js（CDN import map，無建置步驟，單一 `index.html`）
- 程序化地形、動態海浪、柔和陰影（PCFSoft）、ACES 色調映射
- 支援 Android Chrome / iPhone Safari（safe-area、touch-action、pixelRatio 上限 2）
- 免費、免登入、無課金、單人

## 本地執行
```bash
python3 -m http.server 8000
# 開 http://localhost:8000
```
（需 http 伺服器，ES module 不能用 file:// 直接開）

## 部署
GitHub Pages：Settings → Pages → Deploy from branch `main` / root。
試玩網址：https://momentxd-byte.github.io/island-survival/

## 驗證狀態
見 `TEST-REPORT.md`，未實測項目標 NOT RUN，不標 PASS。
