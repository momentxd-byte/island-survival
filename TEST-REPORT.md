# 夢幻島嶼 測試報告（2026-12-23）

| 項目 | 結果 | 證據 |
|---|---|---|
| index.html 本地 HTTP 載入 | PASS | python http.server，curl 200 |
| JS module 語法 | PASS | node --check SYNTAX_OK（17,630 bytes） |
| Three.js CDN 可達 | PASS | unpkg three@0.160.0 HTTP 200 |
| 地形高度/星形邏輯 | PASS | node LOGIC_OK，groundH(0,4)=1.94 |
| GitHub repo 建立 | FAIL（權限） | create_repository 403 Resource not accessible by integration；GitHub App 無建 repo 權限，需使用者在 github.com/new 建立公開 repo `island-survival` 並在 App 勾選 |
| GitHub Pages 部署 | NOT RUN | repo 未建立，無法啟用 Pages |
| 真實遊戲截圖 | NOT RUN | 本機 headless Chromium 被 WebGL domain policy 擋（chrome_main_delegate error），無其他瀏覽器；需父代理 live browser 開試玩網址截圖 |
| Android Chrome 實機 | NOT RUN | 無實機 |
| iPhone Safari 實機 | NOT RUN | 無實機 |
| 搖桿/跳躍/收集星星實玩 | NOT RUN | 需瀏覽器實測；程式含 window.__game 唯讀狀態供自動驗證 |

## 已實作（程式碼層面，未實測不標 PASS）
- Three.js 真 3D：程序化島嶼地形、沙灘、動態海浪海洋
- 村莊：6 棟彩色房屋（發光窗、煙囪、花圃）、42 棵樹、9 棵椰子樹、岩石、花草、石板路
- 燈塔（點光源）、碼頭、帆船（浮動動畫）、雲、彩虹、蝴蝶
- 角色：原創低多邊形人物（草帽、背包、手腳擺動、跳躍展臂）
- 第三人稱跟隨相機、拖曳轉視角、遠/近景切換
- 觸控搖桿 + 跳躍按鈕；鍵盤 WASD/空白鍵
- 收集 12 顆旋轉星星、計數 HUD、完成提示
- 柔和光影：DirectionalLight 陰影 2048、HemisphereLight、ACES、霧效
- 免費、免登入、無課金、單人；未修改 AI Trading Center

## 下一步（需使用者/父代理）
1. github.com/new 建立公開 repo `island-survival`（不要勾 README）
2. GitHub App Select repositories 勾選 `island-survival`
3. Karina push index.html/README/TEST-REPORT（manifest 已備 /tmp/island-paths0）
4. Settings → Pages → main / root 啟用
5. 開 https://momentxd-byte.github.io/island-survival/ 截圖 + 實玩驗證，更新本報告

## v1.0.1 修復（2026-12-23 備妥，未推送）
實玩 v1.0.0（Pages）發現：鏡頭常被樹木/山丘遮擋、星星 0/12 未收集到。
根因：星星判定為 3D 距離 <1.7，星星高出玩家原點約 1.5，水平有效半徑只剩約 0.8。
修復：
- 鏡頭碰撞：房屋/樹/椰子樹/燈塔登記遮擋圓柱，視線被地形或遮擋物擋住時鏡頭快速拉近、離開後緩慢拉遠；出生點與起始鏡頭走廊淨空。
- 星星判定改水平半徑 2.4（面積約 9 倍）+ 垂直容忍 2.6，並加半透明光柱方便尋找，收集後光柱消失。
驗證：node --check 語法 PASS；遮擋/淨空/半徑邏輯模擬 PASS；瀏覽器實玩 NOT RUN（推送後再實測，不標 PASS）。

## v1.1.0 測試版（分支 dev/v1.1.0，未合併 main）

變更：鏡頭遮擋物自動透明（房屋/樹/椰子樹/燈塔）、修正搖桿與鍵盤左右鏡像、星星收集半徑 2.4→3.4（+42%）、最近星星方向箭頭＋距離導航、Service Worker 離線快取（首次需連線載入）、手機效能（pixelRatio 上限 1.5、陰影 1024、海浪隔幀更新、慢幀自動降解析度）。

| 項目 | 結果 |
|---|---|
| JS 語法（index 模組 + sw.js） | PASS（node --check OK，manifest JSON OK，本地 HTTP 四檔 200） |
| 搖桿左右方向邏輯模擬 | PASS（camYaw=π 右推→+x、前推→-z；舊公式右推→-x 鏡像已修正） |
| 星星半徑 3.4 / 導航方位邏輯 | PASS（半徑 +42%；東方星 rel=+90° 箭頭指右） |
| 瀏覽器實玩（遮擋透明/導航/收集） | NOT RUN（分支無 Pages，需合併或本機預覽後實測） |
| 離線載入實測 | NOT RUN（需 HTTPS 部署後斷網重載驗證） |
| Android Chrome 實機 | NOT RUN |
| iPhone Safari 實機 | NOT RUN |
| FPS / 效能實測 | NOT RUN（僅程式層優化，未量測） |

正式版 main 維持 v1.0.1（2771b817），本分支驗收 PASS 前不得覆蓋。
