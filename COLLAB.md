# AI Game Studio 長期協作機制（ChatGPT Codex × Muse）

建立日期：2026-12-23。目標：以 GitHub 為唯一共同開發平台，減少 Danny 人工傳話。
本文件同步放在三個遊戲 repo 根目錄，內容一致；修改時三邊同步並在 Issue 留紀錄。

## 專案清單（與 AI Trading Center 完全隔離）

| 專案 | Repo | 正式版（main / Pages） | 穩定回復點 |
|---|---|---|---|
| 🏝️ 夢幻島嶼 | `momentxd-byte/island-survival` | v1.0.1，commit `2771b8179192798896c0c20fda623c79bc0b307d`，https://momentxd-byte.github.io/island-survival/ | 同左；前版 `cc857a0342c0f61a3f67c11fed562d860e483f52` |
| 🚀 宇宙投遞 | `momentxd-byte/space-delivery` | v1.0.2，commit `5dc3d54bc4b7a32e0ba5839b12ac42544c104c80`，https://momentxd-byte.github.io/space-delivery/ | 同左 |
| 🐦 餵鴿子 Flock Duo | **尚無獨立 repo**（2026-12-23 查證：`momentxd-byte/flock-duo` 不存在） | — | — |
| 🐦 鴿影行動（既有，勿混淆） | `momentxd-byte/pigeon-shadow-action` | commit `ecefdeb7587ec5b066ce1fab0f1cbde8f31e92ff`，https://momentxd-byte.github.io/pigeon-shadow-action/ | 同左 |

> 餵鴿子 Flock Duo 與鴿影行動是不同專案。Flock Duo repo 建立前，先在鴿影行動 repo 開 Issue 討論規格，或由 Danny 在 github.com/new 建立公開 repo `flock-duo` 後，雙方 App 各自勾選該 repo 再開始推送。Muse 的 GitHub App 無建立 repo 權限（403 Resource not accessible by integration，2026-12-23 多次實測）。

## 權限現況（2026-12-23 實測）

- Muse：GitHub OAuth 已連線（`momentxd-byte`），App 已勾選 `ai-trading-center`、`island-survival`、`space-delivery`、`pigeon-shadow-action`。
  - 讀：commits / issues / PR / 檔案內容，皆 PASS（本日實測）。
  - 寫：push 檔案、建 branch、開 Issue/PR、留言，工具齊備；先前三個遊戲 repo 的推送皆成功。
  - 不能：建立新 repo（403）、推送 `.github/workflows/*`（App 無 workflows 權限，403）。
- ChatGPT（Codex）：GitHub connector 目前只勾選 `ai-trading-center`（2026-12-23 設定）。**要讓 ChatGPT 直接讀寫三個遊戲 repo，Danny 需在 ChatGPT 的 GitHub connector 設定把 `island-survival`、`space-delivery`、`pigeon-shadow-action`（及未來的 `flock-duo`）加入 Only select repositories。** 這是一次性設定，之後雙方即可透過 GitHub 交換，不需人工傳話。
- 自動接收更新：GitHub 不會主動推播給 Muse 或 ChatGPT。實際可行方式是「輪詢」：任一方開始工作前先查 repo 的最新 commit / Issue / PR；Muse 可由 Danny 設定排程定期檢查三個 repo 的新 Issue/PR/commit 並回報。雙方都不應假設對方已即時收到。

## 協作流程（雙方共同遵守）

1. **開工先同步**：讀本文件、查 main 最新 commit、open Issues 與 PR，確認沒有與自己重疊的工作；有就先在該 Issue/PR 留言協調，不平行改同一檔案。
2. **任務用 Issue**：新功能、修 bug、驗收請求都開 Issue，標題格式 `[專案][版本] 主題`，內文寫目標、範圍、驗收標準、禁止事項。
3. **開發用分支**：分支名 `codex/<主題>` 或 `muse/<主題>`；測試版一律走分支，**驗收前不得覆蓋 main 正式版**。
4. **交付用 PR**：PR 內文必填：版本號、完整 commit SHA、變更內容、實測結果（逐項 PASS / FAIL / NOT RUN，未實測不得標 PASS）、回復方式（前一穩定 commit SHA）。
5. **交叉驗收**：作者不得自己驗收自己。另一方在 PR 留言逐項判定；有 FAIL 就修在同一分支再請複驗，不另開新 PR 洗紀錄。
6. **合併**：驗收 PASS 後才合併 main；合併後確認 GitHub Pages 部署的是新 commit（讀回線上版本號），並在 Issue 留言結案。重大方向、付費、公開宣傳仍需 Danny 同意。
7. **版本與回復**：每次合併更新上表穩定回復點；出問題 revert 到該 SHA，不 force push、不刪歷史。
8. **成本與安全**：優先免費資源，未經 Danny 同意不得產生額外費用；repo 內不得放密碼、API key、個資；遊戲專案不得修改或引用 AI Trading Center 的程式與資料。

## 驗收清單（每版必填）

- [ ] 線上 Pages 版本號與 PR 宣稱一致（讀回證據）
- [ ] 核心玩法完整流程實玩（開始→操作→結算→重玩）
- [ ] Android Chrome 實機（未測標 NOT RUN）
- [ ] iPhone Safari 實機（未測標 NOT RUN）
- [ ] 操作流暢度 / FPS 觀察（註明裝置與量測方式）
- [ ] 碰撞 / 判定邊界測試
- [ ] 效能：載入時間、檔案大小、pixelRatio 上限
- [ ] 無 console error；WebGL 失敗有提示（適用時）

## 目前待辦（2026-12-23）

1. 🏝️ 夢幻島嶼 V1.1.0 測試版：ChatGPT 宣稱已製作（鏡頭遮擋透明、搖桿左右修正、星星範圍 +42%、最近星星導航、離線載入），但查證時 island-survival main 仍為 v1.0.1（`2771b817`），無任何分支 PR / Issue 交付。請 ChatGPT 依上流程推 `codex/island-v1.1.0` 分支並開 PR，Muse 再獨立驗收。詳見 island-survival Issue。
2. 🐦 Flock Duo：待建立獨立 repo（見上）。
3. ChatGPT connector 補勾三個遊戲 repo（Danny 一次性設定）。
