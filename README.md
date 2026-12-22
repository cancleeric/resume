# 颶風軟體有限公司 · HurricaneSoft Ltd. — 接案工作室 Landing Page

AI 應用整合、企業系統開發、既有系統現代化與部署維運。交付範圍及合作條件依需求書面議定。

這個 repo 是**公司對外接案的主要入口頁**，同時也是「開發流程自動化」的實體證明——規格、實作、審查、測試與部署皆納入 AI 原生工程流程，實際優化紀錄可由 commit 與 CHANGELOG 查證。

---

## 線上網址

| 頁面 | URL |
|------|-----|
| 主入口／設計版 | https://cancleeric.github.io/resume/design/ |
| 案例牆 | https://cancleeric.github.io/resume/design/index-cases.html |
| 預約諮詢 | https://cancleeric.github.io/resume/design/index-book.html |

根入口直接導向 design；同頁圖示切換亮暗色與中英文，偏好保存在瀏覽器。舊亮色 URL 相容導向單一設計版；標準版僅保留歷史檔案，不在頁面導航或 sitemap 曝光。

---

## 檔案結構

```
resume/
├── index.html                  # 根入口，redirect → design/
├── resume.html                 # 直接維護的標準版 HTML（含內嵌英文 I18N）
├── resume-style.css            # 標準版樣式（螢幕 + 列印 A4）
├── CHANGELOG.md                # 版本紀錄（v<major>.<minor>，目前 v9.x）
├── sitemap.xml                 # SEO sitemap（五個公開頁面）
├── robots.txt                  # 爬蟲指引
│
├── design/                     # 主力設計版（接案 landing page）
│   ├── index-light.html        # 舊網址相容導向
│   ├── index.html              # 單一設計版（亮暗切換）
│   ├── index-cases.html        # 對外交付案例牆
│   ├── index-book.html         # 預約諮詢與合作方案
│   ├── i18n/
│   │   ├── core.js             # i18n runtime（語系切換邏輯）
│   │   ├── dict-zh.js          # 繁體中文字典（fallback / default）
│   │   └── dict-en.js          # 英文字典
│   └── src/                    # React JSX 元件原始碼（由瀏覽器 Babel 載入）
│       ├── app.jsx             # 根元件
│       ├── hero.jsx            # Hero 區段
│       ├── services.jsx        # 服務項目
│       ├── pricing.jsx         # 報價模式
│       ├── systems.jsx         # 可交付系統
│       ├── timeline.jsx        # 交付案例時間軸
│       ├── trust.jsx           # 信任要件
│       ├── faq-cta.jsx         # FAQ + 預約 CTA
│       └── tokens.jsx          # Design tokens
│
├── assets/                     # 靜態資源（avatar 等）
├── screenshots/                # 頁面截圖存檔（loop 親測用）
└── archive/                    # 封存舊版（6 個求職特化版 + 舊 plans）
```

---

## 本地預覽

三種版型是靜態來源，沒有 `resume.md`、`template.html5` 或 `build.sh`。標準版直接維護 `resume.html`；設計深／亮共用 `design/src/*.jsx` 與雙語字典，由瀏覽器載入 React／Babel。

從儲存庫根目錄啟動靜態 HTTP server，再開啟各頁（不可依賴 file:// 跨檔 JSX 載入）：

```bash
rtk proxy python3 -m http.server 8765 --bind 127.0.0.1
```

- `http://127.0.0.1:8765/resume.html`
- `http://127.0.0.1:8765/design/index.html`
- `http://127.0.0.1:8765/design/index-light.html`


---

## 維護與發布

依上層 AGENTS.md，Kelly 工單／task-worktree → feature PR → develop → main；作者終檢、Eye 與獨立審查後才合併。不得照歷史 loop 範例直推 main。

本倉庫 GitHub Pages 目前由 `main` 發布，因此 main 整合會公開變更，不可當作僅本機驗收。Gitea 為來源主平台，同步 GitHub 後仍須讀回分支及公開頁面。

## 企業營運服務介紹

[企業營運服務介紹](services/) 是獨立的標準化產品與服務頁，整合桌機橫式與手機直式總覽，支援自動與手動切換。原有電子名片與接案頁保持不變；維護及測試方式見 [services/README.md](services/README.md)。公開頁面仍依正常發布流程驗證。

## i18n 系統

設計版支援繁體中文 / 英文切換，由 `design/i18n/` 驅動。

| 檔案 | 說明 |
|------|------|
| `core.js` | runtime：語系偵測、切換、DOM 渲染 |
| `dict-zh.js` | 繁中字典，全站預設 fallback |
| `dict-en.js` | 英文字典 |

字串以 key 形式管理，例如 `hero.h1_line1`、`meta.title`。
新增文案只需在兩份 dict 同步新增對應 key，不動 HTML 結構。

---

## 版號規則

格式：`v<major>.<minor>`

| 等級 | 觸發條件 |
|------|---------|
| major | 定位轉移（如求職版→接案版）、大型改版 |
| minor | 每次 loop 迭代 polish batch |

目前版號：**v9.x**

完整版本紀錄：[CHANGELOG.md](./CHANGELOG.md)

---

## 部署方式

GitHub Pages 的現行 main 發布路徑須在每次發布前核對；不修改 Pages 設定、不另建 release 捷徑。先保存可還原來源備份，經適用發布門檻後由正常 PR 整合；禁止直接推受保護分支。來源同步與公開網站驗收分開記錄。

---

## 聯絡

- Email：cancleeric@gmail.com
- 電話：0921-107-206
- 統一編號：80289779（可開發票）
- 官網：https://www.hurricanesoft.com.tw
