# 服務介紹頁驗收紀錄

- 工作單：Gitea `hurricanesoft/resume#13`。
- 工作分支：`feat/enterprise-services-13`，基準 `origin/develop`（`f3ba009`）。
- 本機網址：`http://localhost:8767/services/`。
- 狀態：本機來源及閱讀驗證，不代表 GitHub Pages 已發布。

## 已實測

- `python3 -m unittest discover -s services/tests -v`：6 項通過。
- Chrome 真實 HTTP 載入，1920、1366px 寬度實際顯示橫式圖。
- 899、430、390、320px 寬度實際顯示直式圖，無水平溢出或右側裁切。
- 1366px 手動切「手機」、390px 手動切「桌機」皆實際改變可見圖版；同時只有一張總覽可見。
- 不只量容器：另驗可見圖的 class、naturalWidth、naturalHeight、complete 與左右邊界。
- 對人類可讀文案使用 OpenCC `s2t` 檢查，保留台灣合法「台」字寫法，無簡體候選；隨頁附帶的台灣字型涵蓋全部可見文字字元。
- `git diff --exit-code origin/develop -- namecard.html index.html design`：無差異，原名片與既有設計頁未動。

## 限制

- 手機尺寸使用 Chrome 行動裝置模式，未聲稱已在實體 iPhone、Safari 或 Telegram 原生附件預覽器驗收。
- 圖片與字型改以相對檔案路徑載入，公開部署仍須另行核對 Pages 分支與網站資源回應。
- 不宣稱產品正式環境、付款或整套 SaaS 功能已完成驗收。
