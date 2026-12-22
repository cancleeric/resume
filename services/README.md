# 企業營運服務介紹

同一份靜態頁提供桌機橫式與手機直式總覽，內容為繁體中文（台灣）。

## 頁面位置

- 倉庫內：`services/index.html`。
- 本機：從倉庫根目錄執行 `python3 -m http.server 8767 --bind localhost`，開啟 `http://localhost:8767/services/`。
- 本功能分支不代表已發布；公開版本仍經正常 develop → main 流程與網站讀回驗證。

## 內容範圍

- 對象是使用颶風產品與服務經營生意的中小企業，不是自行開發軟體的團隊。
- 介紹標準化產品與 SaaS 服務；LIDS 與 Abacus 另提供獨立地端版本。
- 帳務涵蓋企業自用及會計／記帳事務所的多企業管理情境。
- 中央為帳務、金流；外環為認證、防護、品管、智能。
- 方案、開通條件與支援範圍依實際產品說明，不宣稱全部功能已在正式環境啟用。
- 不改既有電子名片、首頁、接案頁或其他在途工作。

## 檔案與維護

- `index.html`：服務介紹與版型切換控制。
- `style.css`：版面與響應式規則；900px 起使用桌機圖，較窄視窗使用直式圖。
- `layout.js`：手動選擇自動／桌機／手機。自動版型由 CSS 決定，停用 JavaScript 時仍可閱讀。
- `assets/overview-*.png`：已驗證的總覽輸出；用完整圖片承載總覽，避免預覽器裁切行內 SVG。
- `source/overview-*.svg`：可編輯的橫式與直式圖稿，含字型與原有品牌圖形。
- `assets/architecture-tc.ttf`、`assets/OFL.txt`：Noto Sans TC 字型子集與授權。改文案時須同步確認所用字元涵蓋，避免缺字或字型代換。

修改圖稿後須重新輸出對應 PNG，並同步驗證兩種版型，不可只改其中一份。PNG 與 SVG 均納入版控；頁面不需要套件管理器或線上圖片服務。

## 本機測試

```sh
python3 -m unittest discover -s services/tests -v
```

瀏覽器驗證除寬度與溢出外，也確認當下真正可見的圖版、圖片載入及手動切換。至少測試 320、390、430、899、1366、1920px。參見 `docs/verification.md`。
