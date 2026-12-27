# 2026-12-23｜履歷獵犬入口

- resume.html v9.07 與 design v9.08：加入獵犬文件中心連結。
- 連至同一 reports/liequan/，不複製產品內容；包含簡報、價格、教學與實際結果。

## 未發布：企業營運服務介紹（#13）

- 新增獨立的 `services/` 頁面；同一份文件整合桌機橫式、手機直式與自動／手動切換。
- 採繁體中文與台灣字型，保留 LIDS、Abacus 獨立地端模式；總覽圖稿、靜態資源與測試納入版控。
- 保留原有名片、首頁及接案頁；本紀錄不代表已公開部署。

## v9.07 · 2026-12-22

- 移除頂部工程流程列；版本日期移至頁尾。
- 移除重複箭頭占位、平衡合作重點網格、目錄跟隨語言切換。

# Design-only entry · 2026-12-22

- 根入口導向 design，同頁圖示切換亮暗色與中英文；移除標準版導航曝光，保留歷史檔。
- 保留校正文案與較新案例；歷史附件連到既有 GitHub Pages 原件，不複製媒體入庫。

# 文案校正候選 · 2026-12-21

- Eric13452 / issue #3：標準與設計深亮中英文、搜尋摘要及結構化資料共同校正；移除無證量化與商務承諾，產品用途在前。此紀錄不代表公開網站已部署。

## v9.06 · 2026-08-21
- publish: 將案例牆 `design/index-cases.html` 與預約諮詢頁 `design/index-book.html` 納入正式公開站
- navigation(A/B/C版): 標準、設計深色與設計亮色版導覽接上案例牆與預約頁，並同步桌面、行動版與底部 CTA
- copy: 修正預約頁公司名稱錯字，移除兩頁過期的 2026/07 檔期與「100% 無人手動改 code」宣稱
- seo: sitemap 新增案例牆與預約頁，五個公開頁面的 lastmod 更新為 2026-08-21
- internal: 事後檢討文件移出公開倉庫，保留於內部 evidence archive

## v9.05 · 2026-08-21
- positioning(A/B/C版): 標準、設計深色與設計亮色統一為 HurricaneSoft 公司／技術品牌定位，標準版職稱更新為「創辦人暨首席工程師」
- copy(A/B/C版): 「四年 AI」改為「自 2022 年起投入生成式 AI／LLM 實務」，避免年資文案每年手動更新
- availability(A/B/C版): 移除已過期的 2026/07 檔期，改為「目前可承接，啟動時間依 scope 確認」；ZH/EN 與 FAQ schema 同步
- trust(A/B/C版): 將「100% 由 LLM、每小時、無人手動改 code」改為可驗證的 AI 原生工程流程與 commit／CHANGELOG 紀錄

## v9.03 · 2026-08-15
- content(B/C版): 依 HurricaneSoft 官網同步產品與案例——新增 LobsterFarm、OpenClaw、Aegis、Nautilus、LocalIDS；公開 STA 舊系統現代化與美甲工作室工作單案例；ZH/EN 雙語同步
- copy(B/C版): 系統區主張由未具來源的總量數字改為「共用平台到垂直 SaaS」架構敘事，對齊官網公開內容

## v9.02 · 2026-05-26
- css(C版): pricing highlight 數字漸層終點 #FF6B35→#B14A0E——亮底對比從 2.8:1 升至 6.0:1，月費數字清晰可讀

## v9.01 · 2026-05-26
- fix(B/C版): faq-cta.jsx `.faq-a-para strong` 從 `var(--ink)`（未定義→黑色）改為 `var(--text-hi)`——FAQ 答案關鍵粗體在深色/亮色主題均可見

## v9.00 · 2026-05-26
- copy(A版): lede-cta-note 翻轉損失框架→收益框架——「30 分鐘明確是否 fit，有具體結論才結束」，ZH/EN 雙語同步

## v8.99 · 2026-05-26
- css(C版): bottom-dock box-shadow 加薄框陰影（+0 0 0 1px rgba overlay）——亮底上 dock 浮動容器輪廓從「融入頁面」變清晰可見，提升全頁曝光最高的 CTA 可辨識度

## v8.98 · 2026-05-26
- copy(B/C版): hero.cta.primary 改「預約 30 分鐘免費諮詢」/「Book a Free 30-min Call」——降低 Hero 首屏 CTA 摩擦，把 risk reducer 搬進按鈕文字，稀缺感留給 availability bar

## v8.97 · 2026-05-26
- copy(A版): resume.html services-intro 補「最快 SaaS 0→生產：23 天」——服務區塊入口 ZH/EN 雙語一致，與 B/C 版 svc.section.sub 對齊

## v8.96 · 2026-05-26
- copy(B/C版): dict-zh/en svc.section.sub 補「最快 SaaS 0→生產：23 天」——服務區塊標題增加 proof point，讀者不需往下滾就能看到速度驗證

## v8.95 · 2026-05-26
- trust(B/C版): trust.jsx trust bar 新增第 7 項「最快 SaaS 上線 23d」——KPI strip 直接展示最具說服力的速度 proof point，訪客第一眼就看到

## v8.94 · 2026-05-26
- schema(A版): Person knowsAbout 補英語對應詞——ZH/EN 雙語 knowsAbout，Google Knowledge Graph 英語搜尋可抓到技術關鍵字，提升國際 SEO 能見度

## v8.93 · 2026-05-26
- faq(C/B版): faq-cta.jsx 補 faq.08 item——B/C 版 JSX 可視 FAQ 現在真正顯示「英語客戶也接嗎？」條目（dict 已有 key，JSX hardcode 7 項導致不顯示，現修正為 8 項）

## v8.92 · 2026-05-26
- faq(B版): index.html FAQPage schema 補 faq8「英語客戶也接嗎？」——三版 A/B/C FAQPage schema 全部同步，英語市場 SEO 一致覆蓋

## v8.91 · 2026-05-26
- faq(A版): 新增 faq8「英語客戶也接嗎？」——visible FAQ + schema + EN i18n 三處同步，A版消除海外客戶語言門檻疑慮

## v8.90 · 2026-05-26
- faq(C版+dict): 新增 faq8「英語客戶也接嗎？」—— 消除海外客戶語言門檻疑慮；schema + dict-zh/en 同步新增，擴大英語市場可觸達率

## v8.89 · 2026-05-26
- schema(B版): index.html ProfessionalService description 補「SaaS 最快 23 天上線」——三版 A/B/C schema.org description 全部一致

## v8.88 · 2026-05-26
- schema(A版): resume.html ProfessionalService description 補「SaaS 最快 23 天上線」——三版 schema description 全部一致，Google 知識圖譜品牌一致性

## v8.87 · 2026-05-26
- schema(C版): index-light.html ProfessionalService description 補「SaaS 最快 23 天上線（214 commits 可查）」——Google 知識圖譜看到 proof point，強化品牌可信度

## v8.86 · 2026-05-26
- seo(B版): index.html twitter:description 補「SaaS 最快 23 天上線」——三版 A/B/C Twitter card 全部一致，社群分享一條訊息

## v8.85 · 2026-05-26
- seo(A版): resume.html twitter:description 補「SaaS 最快 23 天上線」proof point——A版 Twitter 分享卡片與 B/C 一致

## v8.84 · 2026-05-26
- seo(C版+dict): index-light.html + dict-zh/en twitter.description 補「SaaS 最快 23 天上線」proof point——Twitter 分享卡片三版一致強化

## v8.83 · 2026-05-26
- seo(B版): index.html og:description 補「SaaS 最快 23 天上線」proof point——B版 hardcoded og:description 與 dict + A/C 三版全部對齊

## v8.82 · 2026-05-26
- seo(A版): resume.html og:description 補「SaaS 最快 23 天上線」proof point——三版 A/B/C og:description 社群卡片一致，強化 LinkedIn/Twitter 分享說服力

## v8.81 · 2026-05-26
- seo(C版+dict): index-light.html + dict-zh/en og.description 補「SaaS 最快 23 天上線」proof point——og:description 社群分享卡片三版一致，提升 LinkedIn/Twitter 點擊率

## v8.80 · 2026-05-26
- seo(B版): index.html + dict-zh/en meta.description 補 SaaS 23天上線 proof point——三版 A/B/C meta.description 及 dict 全部對齊，Google snippet 一致強化

## v8.79 · 2026-05-26
- seo(A版): meta.description 補 6 段 pipeline 列表 + SaaS 最快 23 天上線 proof point——三版 A/B/C meta.description 核心訊息一致

## v8.78 · 2026-05-26
- seo(C版): index-light.html meta.description 補「SaaS 最快 23 天上線（214 commits 可查）」proof point——三版 meta.description 核心 proof point 一致，強化 Google snippet 說服力

## v8.77 · 2026-05-26
- seo(B版): index.html FAQPage schema faq5（module scope）補 AI Agent PoC 技術細節；faq6（code 歸屬）補里程碑交付訊息——B版 schema 全部對齊 A/C 版

## v8.76 · 2026-05-26
- seo(A版): FAQPage schema faq7 補結尾說服句——「您不是在賭一個人，而是在買一套有紀律的交付系統。」與可見頁面一致，強化搜尋引擎 snippet 最後印象

## v8.75 · 2026-05-26
- seo(C版): FAQPage schema faq5（module scope）對齊 dict——2週「PayPal 金流串接」→「AI Agent 導入 PoC（LLM Gateway 選型 + Prompt + 工具鏈）」；補 PKCE+JWT+多租戶 Tenant provision 技術細節

## v8.74 · 2026-05-26
- seo(B版): index.html FAQPage schema faq3（定價）補「SaaS 0→生產最快 23 天」proof point——三版 A/B/C schema 一致（A=v8.73, C=v8.72, B=v8.74）

## v8.73 · 2026-05-26
- seo(A版): FAQPage schema faq3（定價）對齊 C版 v8.72——補「SaaS 0→生產最快 23 天」+ 完整 pipeline 比較，兩個版本 schema 一致

## v8.72 · 2026-05-26
- seo(C版): FAQPage schema faq3（定價）補「SaaS 0→生產最快 23 天」核心 proof point + 完整 pipeline 比較——schema 與可見 faq.03.a 對齊，提升搜尋引擎 rich snippet 說服力

## v8.71 · 2026-05-26
- copy(B/C版): hero.sub ZH 補完整 6 段 pipeline 列表——「從規格到維運」→「規格 → 設計 → 實作 → 審查 → 部署 → 維運」，與 EN 及頁面 pipeline 視覺一致，提升可信度

## v8.70 · 2026-05-26
- copy(A版): about-p1 EN 升級——「client-facing software studio / 24 years of engineering team experience / AI-era software delivery partner」→「AI delivery studio backed by 6 subsidiaries and 30+ production systems / every technique has already shipped in our own production」；對齊 B/C studio.section.sub v8.68-69 可驗證性語言

## v8.69 · 2026-05-26
- copy(B/C版): studio.section.sub ZH 升級——「對外接案窗口」→「每天在跑 · 自家生產驗證過的實作，不是 demo」；與 EN v8.68 同步強調可驗證性

## v8.68 · 2026-05-26
- copy(B版): studio.section.sub EN 由組織描述升級為客戶利益敘述——「client-facing window」→「Backed by HurricaneGroup: 30+ production systems running daily — every method and toolchain we bring to your project has already shipped in our own production」

## v8.67 · 2026-05-26
- copy(A版): secure-title ZH 硬編文字對齊 B/C v8.65——「自動化產出，安全也自動化驗收」→「自動化產出。自動化安全把關。每次部署過門前都要清關。」；FAQPage schema faq6 補里程碑交付訊息，與 C版 v8.66 對齊

## v8.66 · 2026-05-26
- seo(C版): FAQPage schema faq6（code 歸屬）補「每個里程碑驗收完即可拿走完整版本」——與可見頁面內容一致，搜尋引擎 rich snippet / featured snippet 可收錄完整里程碑交付訊息

## v8.65 · 2026-05-26
- copy(B版): secure.title ZH 對齊 EN v8.62 能量——「自動化產出，安全也自動化驗收」→「自動化產出。自動化安全把關。每次部署過門前都要清關。」——三版安全標題語氣一致，ZH/EN 同步升級

## v8.64 · 2026-05-26
- copy(A版): secure-title EN 對齊 B/C v8.62 升級版——「Automated output, automated security validation」→「Automated output. Automated security gates. No deploy goes out unchecked.」三版安全標題一致

## v8.63 · 2026-05-26
- a11y(C版): index-light.html bottom-dock CTA 文字色 #FFFFFF → #110800——橘底白字僅 ~2.75:1 未達 AA（含大字標準 3:1），改深色與 .btn-primary 一致（~6.4:1）；行動版黏性轉換按鈕最高曝光，修復優先

## v8.62 · 2026-05-26
- copy(B版): secure.title EN「Automated output, automated security validation」→「Automated output. Automated security gates. No deploy goes out unchecked.」——從描述機制升級為直接回應客戶「AI 建太快有漏洞？」的核心疑慮（ZH 不動）

## v8.61 · 2026-05-26
- trust(A版): rate-foot EN i18n 交付保障段補「at each milestone acceptance you receive the complete current version」——與 ZH inline v8.57 及 B/C pricing.section.sub v8.59 對齊，三版全頁里程碑交付訊息一致

## v8.60 · 2026-05-26
- a11y(C版): index-light.html CTA eyebrow（12px）+ title accent 補亮底對比 override——var(--orange) #FF6B35 ~2.8:1 未達 AA，改 #B14A0E ~4.5:1（與 KPI/hero title 模式一致）

## v8.59 · 2026-05-26
- trust(B/C版): pricing.section.sub 交付保障段補「每個里程碑驗收完即移交完整版本」——與 faq.06.a v8.49/50 對齊，整頁里程碑交付訊息一致（ZH/EN 同步，C版同受益）

## v8.58 · 2026-05-26
- copy(A版): h2-services EN「Services」→「Services — Full Pipeline Coverage」；h2-deliverables EN「Deliverable Systems」→「Real Systems We've Shipped」——兩個 heading 從通用詞升級為有差異化主張的標題（EN only）

## v8.57 · 2026-05-26
- a11y(C版): index-light.html KPI band + 號補亮底對比 override——var(--orange) #FF6B35 ~2.8:1 未達 AA，同 hero title 模式改 #B14A0E ~4.5:1

## v8.56 · 2026-05-26
- fix(B/C版): services.jsx svc.08 chips 含 ZH 字串（資格評估/計畫書撰寫）在 EN 模式不翻譯——改為 EN「Eligibility Review / Proposal Writing」（C版同受益）

## v8.55 · 2026-05-26
- copy(A版): h2-why-studio EN 補「Not a Freelancer or Agency」——與 B/C v8.54 對齊，從 heading 層級就直接點名競品對比（EN only）

## v8.54 · 2026-05-26
- copy(C/B版): why.section.title EN「over a freelancer or agency」→「Not a Freelancer or Agency」更對抗性對齊 ZH；svc.section.title EN「The whole pipeline covered」→「The full pipeline, owned end to end」補 ownership 語感（ZH 不動）

## v8.53 · 2026-05-26
- copy(B/C版): hero.sub EN 精簡化——「from spec to ops, every stage has AI copilots and automation toolchains in place」→「spec → design → build → review → deploy → ops, with AI copilots owning every stage」更具體可掃描，與 svc.01 pipeline 對齊（ZH 不動）

## v8.52 · 2026-05-26
- trust(A版): faq7-a 補「您不是在賭一個人，而是在買一套有紀律的交付系統。」——與 B/C dict 對齊，強化結案焦慮消除的最後一句（ZH/EN 同步）

## v8.51 · 2026-05-26
- copy(C/B版): systems.section.title EN「the whole group runs on them」語序不順→「Powering the Entire Group」；timeline.section.title EN「with dates, versions, and results」→「Dates, Versions, Results」更有力（ZH 不動，EN 精準化）

## v8.50 · 2026-05-26
- trust(B/C版): faq.06.a 補「里程碑驗收完即可拿走當下完整版本」——與 A版 v8.49 同步，消除客戶提前結案疑慮；明確授權 Brain LLM Gateway 免費（ZH/EN 同步，C版同受益）

## v8.49 · 2026-05-26
- trust(A版): faq6-a 補「里程碑驗收完即可拿走當下完整版本」——消除客戶「提前結束合作拿不到 code」的疑慮；明確授權 Brain LLM Gateway 免額外授權費（ZH/EN 同步）

## v8.48 · 2026-05-26
- cta(C版): hero.cta.primary EN「Reserve」→「Claim」——急迫感與 ZH「搶下」對齊；hero.avail.msg EN 改更緊湊格式（B版同受益）

## v8.47 · 2026-05-26
- clarity(B版): pricing.tier.03 Advisory desc + inc.04 同步 A版 v8.46——「適合短期重大決策」改為「AI 導入評估 / 架構安全審查 / 現代化路線規劃」三個具體場景（ZH/EN 同步，C版同受益）

## v8.46 · 2026-05-26
- clarity(A版): rate-advisory-li4「適合短期重大決策」太模糊——改為「AI 導入 PoC 前技術評估 / 重大架構決策 / Legacy 現代化路線規劃」三個具體場景，降低客戶選擇顧問諮詢的摩擦（ZH/EN 同步）

## v8.45 · 2026-05-26
- proof(C版): design dict faq.05.a 同步更新 scope 範例——移除「PayPal 金流串接」定位偏移範例，改為 OAuth/SSO PKCE+JWT、AI Agent PoC LLM Gateway、Cloud Run 現代化，與 A版 v8.39/v8.42 完全對齊（ZH/EN，B版同受益）

## v8.44 · 2026-05-26
- fix(B/C版): hero.jsx 硬寫文字仍含「體感約 20×（≈20× by our own measure）」——dict 已改但 JSX fallback 未同步；補 214 commits/git 可查，與 dict v8.35 對齊，三版「20×」真正全清（ZH/EN）

## v8.43 · 2026-05-26
- trust(B版): pricing.tier.02.inc.04 月費 Retainer「3 個月建議」補說明原因——「工具鏈複利效益在完整交付週期後才充分顯現」，與 A版 R33 對齊（ZH/EN 同步，C版同受益）

## v8.42 · 2026-05-26
- seo(A版): schema.org JSON-LD FAQ faq5 同步更新（與顯示文字一致）——移除「PayPal 金流串接」，改為 OAuth/SSO PKCE+JWT+多租戶、AI Agent PoC、Cloud Run 現代化三個 scope 範例

## v8.41 · 2026-05-26
- ux(C版): why-studio 比較表 tone 修正——freelancer row.04「單點工程」由 mid→bad（灰→紅）；freelancer/agency row.06「驗證程度」均由 mid→bad，studio=good 綠色對比更明確；B版同受益

## v8.40 · 2026-05-26
- proof(B版): why.section.sub 移除「體感約 20×（by our own measure）」自評語，改為「23 天（214 commits，git 紀錄可查）」——B/C 版「20×」最後一處清零；與 A版 R30、hero.claim R32 全面對齊（ZH/EN 同步）

## v8.39 · 2026-05-26
- proof(A版): faq5-a「模組外包」scope 範例更新——移除定位偏移的「PayPal 金流串接」，改為三個與 AI 定位一致的具體 scope（OAuth/SSO PKCE+JWT+多租戶、AI Agent PoC LLM Gateway、Cloud Run 現代化）；ZH/EN 同步

## v8.38 · 2026-05-26
- coverage(C版): why.studio.row.04「覆蓋面」欄補具體技術棧清單——「（前端 · 後端 · AI · DevOps · 資安）」，讓「整條 pipeline」從抽象概念變成可對比的具體主張；對比 freelancer「單點工程」、agency「層層介面」更清晰（ZH/EN 同步，B版同受益）

## v8.37 · 2026-05-26
- proof(B版): freelancer.row.06「驗證程度」欄強化——「個案 portfolio，多為 demo」補入「無從驗證是否有持續維運中的生產系統」；三欄對比（freelancer demo / agency logo wall / studio 30+ live systems）現更完整（ZH/EN 同步，C版同受益）

## v8.36 · 2026-05-26
- trust(A版): rate-retainer-li4 補充月費 3 個月最低建議的理由——「工具鏈複利效益在完整交付週期後才充分顯現」，降低客戶對月費 ROI 的疑慮（ZH/EN 同步）

## v8.35 · 2026-05-26
- proof(C版): hero.claim 移除「體感約 20×」自評語（ZH/EN 同步）；補「214 commits，git 紀錄可查」——與 A版 R30 / B版 R28 全面對齊，三版「20×」清零

## v8.34 · 2026-05-26
- proof(B版): agency.row.06「驗證程度」欄強化——「logo wall，實際參與深度不一」改為「無法核實執行工程師與技術深度」，對比 studio git 可查指標更具體（ZH/EN 同步，C版同受益）

## v8.32-A · 2026-05-26
- proof(A版): hire-lede 移除「體感是 20×」自評語（ZH/EN 同步）；改為「23 天（214 commits，git 紀錄可查）」具體實證，與 B/C R28 對齊（arch: 無異動）

## v8.33 · 2026-05-26
- wcag(C版): tone-icon.bad 對比修正——--orange #FF6B35 亮底僅 ~2.8:1 未達 AA；改為 #C2410C ~4.5:1 達 WCAG 1.4.11（arch: D4 toc-desc 補 SwiftUI/Next.js 技術棧）

## v8.32 · 2026-05-26
- proof(B版): why.studio.row.06 PROOF 行去除「體感約 20×」自評語；改為「SaaS 0→生產最快 23 天（214 commits 到上線）」具體數據（ZH/EN 同步，C版同受益）

## v8.31 · 2026-05-26
- trust(A版): diff-freelancer 決策速度結語對齊 B/C R26 框架——「一個人的決策速度」改為「零決策等待——負責人直拍板」，EN 同步改為「zero decision lag — the Principal has authority to commit」

## v8.30 · 2026-05-26
- trust(C版): why.studio.row.05 決策即時性欄重構——原文「即時：負責人就是決策者，AI 跑風險預演」過於口語；改為「無決策延遲：負責人即拍板者，AI 提前跑風險模擬」明確強調無中間人等待（ZH/EN 同步，B版同受益）

## v8.29 · 2026-05-26
- trust(B/C版): why.studio.row.04 覆蓋面欄重構——原文只列 spec/design/build 清單；改為「整條 pipeline 一個團隊主責——零交接斷點、零那不是我的部分」直接對比 agency 弱點（ZH/EN 同步）

## v8.28 · 2026-05-26
- trust(A版): faq3 定價 FAQ 同步 R22 產出密度框架——A版「超工」舊框架漏改；補入 SaaS 23 天實證 + spec→ops 全覆蓋 vs hourly 單層交付（ZH/EN 同步）

## v8.27 · 2026-05-26
- wcag(C版): 系統狀態標籤 LIVE/GA/BETA 亮底對比不足（#16A34A ~3.25:1 / #0EA5E9 ~2.74:1 / #D97706 ~3.19:1）；C版 override 至 #166534 / #0369A1 / #92400E 全達 AA

## v8.26 · 2026-05-26
- trust(B/C版): faq.03 定價 FAQ 重構——原文「超工」框架暗示加班；改為「產出密度」框架，補入 SaaS 23 天實證數據 + spec→ops 全覆蓋對比 hourly 單層交付（ZH/EN 同步）

## v8.25 · 2026-05-26
- trust(A版): case-firebase 補充模組涵蓋範圍——原文只列工時與模組數量，缺乏業務情境；補入「玩家管理、行為分析、客服工單、廣告收益監控」讓 656+ 工時有具體交付內容支撐（ZH/EN 同步）

## v8.24 · 2026-05-26
- trust(C版): why.freelancer.row.02 修正——原「時薪低」開頭讓 freelancer 看起來有優勢；改為「時薪看似低，但 scope 蔓延 + 重工成本高，實際付費往往超標」，正確傳達總成本隱患（ZH/EN 同步）

## v8.23 · 2026-05-26
- trust(B版): sys.gyre.tagline 修正——原文「多服務架構（apps/api + web + ai-service）」描述程式碼結構非產品價值；改為「多平台社群同步 SaaS v0.11.0 — 一次撰寫、多平台同步發佈」（ZH/EN 同步）

## v8.22 · 2026-05-26
- tech(A版): stack-db 補齊 Qdrant（LobsterFarm 生產向量 DB，架構圖 D1/D4 已標示但 resume.html 漏列）

## v8.21 · 2026-05-26
- ux(C版): FAQ 答案 bold 文字修正——faq-cta.jsx 使用 var(--ink) 但 C版未定義此變數，導致 strong 繼承 --text-mid 無視覺強調；新增 .faq-a-para strong { color: var(--text-hi) } 覆寫

## v8.20 · 2026-05-26
- trust(B/C): why-studio.row.03 "retainer 隨時加入" → "月費下個檔期 2026/07"，準確稀缺性訊息消除與 FAQ 矛盾

## v8.19 · 2026-05-26
- seo(A版): meta name="description" 補齊月費/專案制區分，三版所有 meta 標籤完全一致

## v8.18 · 2026-05-26
- seo(B/C共用): dict meta.description ZH/EN 補齊月費/專案制區分，所有 meta/og/twitter 標籤現全面一致

## v8.17 · 2026-05-26
- seo(B版): 靜態 og/twitter HTML 補齊檔期區分；dict twitter.description ZH/EN 同步修正（三版 twitter 標籤至此全部一致）

## v8.16 · 2026-05-26
- seo(A版): 靜態 og:description / twitter:description 補齊月費/專案制區分，三版靜態標籤一致

## v8.15 · 2026-05-26
- seo(C版): og:description / twitter:description 靜態 HTML 補齊 R10 月費/專案制區分（社群爬蟲讀 HTML 不跑 JS，dict 修正需同步靜態標籤）

## v8.14 · 2026-05-26
- trust(B/C共用): og.description 檔期描述修正 "start within 1–2 weeks" → 區分月費(2026/07)與專案制(1–2週)，消除混淆

## v8.13 · 2026-05-26
- copy(A版): EN hire-lede 20× 措辭統一 "our own sense of it" → "by our own measure"，與 B/C 版一致、語感更精準

## v8.12 · 2026-05-26
- a11y(C版): sticky-toc active 顏色由 --orange(#FF6B35, 2.8:1) 改為 #B14A0E(AA 合規)，與 section-label 處理一致

## v8.11 · 2026-05-26
- copy(B版): EN secure.li2 語法修正 "fails the gate, doesn't ship" → 主詞明確版本，安全聲明更有力

## v8.10 · 2026-05-25
- seo(A版): twitter:image:alt 補齊，三版 Twitter card 資料完全一致

## v8.09 · 2026-05-25
- seo(C版): twitter:image:alt 補齊，對齊 B版，三版 Twitter card 資料一致

## v8.08 · 2026-05-25
- seo(B版): twitter:image:alt 補齊（og:image:alt 有、twitter card 缺），三版 card 共享資料一致

## v8.07 · 2026-05-25
- seo(三版): JSON-LD areaServed "TW" → ["TW","Worldwide"]，反映國際客戶定位（USD計價、英文版）

## v8.06 · 2026-05-25
- copy(A版): EN lede-cta-note 修正破碎句式「not a fit? we'll say so」→「if it's not a fit, we'll say so upfront — no pressure」

## v8.05 · 2026-05-25
- copy(B+C版): CTA 目標對象「PM head」→「產品負責人」(EN: "Head of PM" → "Head of Product")，修正混搭職稱

## v8.04 · 2026-05-24
- copy(B+C版): meta.description 中英文補「最快 1–2 週上工」，Google 搜尋摘要現在有速度 hook

## v8.03 · 2026-05-24
- seo(B+C版): JSON-LD ProfessionalService 補 sameAs，連結官網與 GitHub，三版一致

## v8.02 · 2026-05-23
- seo: 新增 sitemap.xml（三版 URL）+ robots.txt，讓 Google 能正確發現並索引全部頁面

## v8.01 · 2026-05-23
- fix(A+C版): theme-color 全面修正——A版 #064e3b→#1e3a8a（品牌藍，配 topbar）、C版 #064e3b→#FFFFFF（配亮色 nav）

## v8.00 · 2026-05-23
- fix(design-dark): theme-color 由殘留 #064e3b（舊版深綠）修正為 #0E1015，行動 Chrome 網址列顏色正確

## v7.99 · 2026-05-23
- fix(og:title/twitter:title): 三版補「接案」關鍵詞，dict-zh.js og.title 同步更新

## v7.98 · 2026-05-23
- fix(og:title): 三版補「接案」關鍵詞，對齊 <title>，社群分享不再掉定位

# Changelog

## v9.04 — 2026-08-15

- Clarified technical breadth: approximately 60 programming languages, with hands-on experience in at least 13 of 2026's top 25 mainstream languages.
- Marked the displayed language list as representative rather than exhaustive, and clarified that Java has production experience but is not a recent primary language.
- Added Bachelor's degree and 25 years of hands-on engineering to the technical profile summary.

接案工作室落地頁版本紀錄。

---

## v7.97 — 2026-05-23

- loop-opt(標準版)：footer 補統編 80289779 + 版號；sidebar__foot 與 bottom em 補版號 v7.97，三處同步，信任要件對齊設計版。

---

## v7.89 — 2026-05-23

- loop-opt(標準版)：專案制 (US$8K 起) 報價卡 CTA 改帶意圖直連 mailto。原 CTA「討論專案範圍」只連 `#預約諮詢` 錨點，與已升級的健檢（v7.74）、月費 Retainer（v7.80）兩張卡有明顯落差。補上主旨預填【專案制諮詢】+ 5 欄正文（範圍／時程／預算／公司／聯絡時段），CTA 文案 zh+en 對齊「主旨已預填，2 分鐘寄出」風格。三張高意圖卡 CTA 機制全部對齊；顧問諮詢卡（低票價輔助商品）暫不動。

---

## v7.88 — 2026-05-23

- loop-opt(設計版·亮)：修英文版 hero 主張句破折號排版。`hero.jsx` inline 英文 hero claim 為「23 days</b>—delivering」，em dash 兩側無空格、與前後字緊貼成團。補上空格「</b> — delivering」。改共用元件 hero.jsx，深/亮兩版同時生效。

---

## v7.87 — 2026-05-23

- loop-opt(設計版·深)：修手機底部 dock CTA 文字重複。`app.jsx` BottomDock 的 CTA 渲染 `dock-cta-text-full` + `dock-cta-text-short` 兩個 span，內容完全相同、且兩 class 在深/亮兩版皆無 CSS —— 底部常駐 dock 的主 CTA 顯示成「預約諮詢 →預約諮詢 →」重複文字。原意應為寬窄螢幕切換但從未做完。改為單一 span。

---

## v7.86 — 2026-05-23

- loop-opt(標準版)：ProfessionalService 結構化資料補 `sameAs`。標準版 JSON-LD 有 taxID / founder / address 等，卻缺 `sameAs` —— 搜尋引擎無法把此接案頁實體與颶風軟體官網、GitHub 連結（entity consolidation）。補 `sameAs: [hurricanesoft.com.tw, github.com/cancleeric]`，與官網 Organization schema 對齊。

---

## v7.85 — 2026-05-23

- loop-opt(設計版·亮)：修 timeline 區段副標誇大時間範圍。`timeline.section.sub` 原寫「過去 6 個月實際交付」/ "delivered in the last 6 months"，但該 timeline 含企業客戶案例 item.07 全國性協會（2019.02 - 持續）、item.08 iOS 遊戲（2023-2024）—— 訪客切「企業客戶」filter 會看到 2019/2023 日期打臉。改為點名三類別（自有 SaaS／集團基礎建設／企業客戶案例），去掉全域時間斷言。改共用 dict（zh+en），深/亮兩版同時生效。

---

## v7.84 — 2026-05-23

- loop-opt(設計版·深)：設計版定價卡旗艦方案 CTA 降摩擦。`pricing.jsx` 四張卡只有 healthcheck 入口卡帶意圖預填 mailto，retainer（RETAINER · FLAGSHIP 旗艦推薦）卻 fallback 到通用 `#cta` 錨點 —— 最想成交的卡摩擦最高。補上與標準版 v7.80 相同的預填 mailto（主旨【預約月費 Retainer】+ 4 欄正文）。改共用元件 pricing.jsx，深/亮兩版同時生效，三版 CTA 機制對齊。

---

## v7.83 — 2026-05-23

- loop-opt(標準版)：修英文版區塊標題疊字。中文 h2 是雙語格式「中文 — English」，切英文時 7 個 en 字典值卻是重複疊字（Services — Services、Tech Stack — Tech Stack、Why This Studio…），英文訪客看到壞掉的疊字標題。改為單一乾淨英文詞。`How We Work — Pricing`、`FAQ — Frequently Asked Questions` 為兩個不同詞，正常保留。

---

## v7.82 — 2026-05-23

- loop-opt(設計版·亮)：設計版最終 CTA 區的次要按鈕（cta.secondary「寄信先聊聊」）原是裸 `mailto:cancleeric@gmail.com`，點了開出空白信、收到也難辨識來源。主要 CTA 早有完整預填，次要按鈕卻零引導。補上主旨預填「[諮詢] HurricaneSoft 工作室」，降低摩擦並便於辨識來信。改 faq-cta.jsx 共用元件，深/亮兩版同時生效。

---

## v7.81 — 2026-05-22

- loop-opt(設計版·深)：設計版 SEO 標題去除未驗證主張。深/亮兩版的 `<title>` 與 `twitter:title` 仍寫「20× 產出」當硬主張——但 v7.73 已把「20×」全站降級為明標「體感約 20×」，body/dict 都已修，只剩 SEO meta 沒跟上。改為「一年交付 14+ 產品」（可查證、與標準版 title 一致）。深、亮兩版各 2 處。

---

## v7.80 — 2026-05-22

- loop-opt(標準版)：月費 Retainer 報價卡 CTA 降摩擦。原「主力推薦」卡 CTA 只丟通用 `#預約諮詢` 錨點，反而比「2 週健檢」低風險入口卡（v7.74 已帶意圖直連 mailto）摩擦更高——最想成交的方案路徑最長。改為帶意圖直連 mailto，主旨預填「【預約月費 Retainer】」、正文預填 4 欄（團隊簡述／想自動化環節／合作起始時間／聯絡時段），CTA 文案 zh+en 對齊健檢卡「主旨已預填，2 分鐘寄出」。

---

## v7.79 — 2026-05-22

- loop-opt(設計版·亮)：修 TrustBar 頂部漸層在亮版糊成髒影。`.trust-section` 背景硬寫 `linear-gradient(180deg, rgba(0,0,0,0.2), transparent)`——此值為深版設計，套在白底亮版會在信任區帶頂端染一道 20% 黑灰煙燻。改抽 `--trust-fade` token：深版維持 `rgba(0,0,0,.2)`（外觀不變、零 regression），亮版改 `rgba(15,18,30,.035)` 極淡灰 recess。

---

## v7.78 — 2026-05-22

- 修 meta-live banner 分隔符 regression：v7.76 改「30 分鐘→每小時」時誤刪了一個全形空格，造成「每小時自動跑一輪　·您正在看的」的「·」緊貼「您」（其餘分隔皆為 `　·　`）。四版（resume.html + design index/index-light + dict-zh）補回全形空格。

---

## v7.77 — 2026-05-22

- loop-opt(設計版)：修 section 編號撞號。SecureNote 的 eyebrow 原為「04 / SECURITY VALIDATION」，與 Services「04 / SERVICES」撞號（其餘 04→11 連續一致）。SecureNote 是 callout 註記框、非並列編號區塊，移除其編號改為純標籤「SECURITY VALIDATION」，不動其他 8 個區塊。

---

## v7.76 — 2026-05-22

- 修正自動優化迴圈節奏文案：loop 已從每 30 分鐘改為每小時一輪，meta-live 頂部 banner 與 auto-feed-note 的「每 30 分鐘自動跑一輪 / auto-runs every 30 minutes」改為「每小時 / hourly」。三版一致：resume.html（zh+en）+ design index/index-light + dict-zh/en。諮詢用的「免費 30 分鐘」字樣不受影響。

---

## v7.75 — 2026-05-22

- loop-opt(設計版)：修 TrustBar 信任格平板破格。6 格信任指標在 ≤980px 斷點原為 `repeat(4)`，6 不被 4 整除 → 平板（iPad 直式 768–834px）出現 4+2 破格、第二排兩個空格留白在邊框內。改 `repeat(3)` → 整齊 3+3 兩排。trust.jsx CSS 一行。

---

## v7.74 — 2026-05-22

- loop-opt(標準版)：「2 週健檢」低風險入口卡 CTA 對齊設計版（v7.71）。原本丟到通用 `#預約諮詢` 錨點 → 改為帶意圖直連 mailto（主旨預填「[預約健檢]」、正文預填三欄）。降低入口摩擦、保留高意圖訊號，三版健檢 CTA 一致。CTA 文案 zh+en 改為「主旨已預填，2 分鐘寄出」。

---

## v7.73 — 2026-05-22

- 「20×」全面改為「兩者並陳」（§0 Q1）：「20×」是無定義基準的倍數、禁不起客戶追問，與官網已移除的「82% 核准率」同類。13+ 處（SEO title / twitter / hero claim / hero-desc / hire-lede / why 區 / why-studio row）改為**主打可查證的具體數字**——「一年交付 14+ 自有產品」「SaaS 0→生產最快 23 天」（git 工期可查）——「20×」降為明標的主觀註解（「我們自己的體感是 20×」「體感約 20×」「≈20× by our own measure」），不再當裸宣稱。三版一致：resume.html（zh body + EN I18N）+ design dict-zh/en + hero.jsx。

---

## v7.72 — 2026-05-22

- 產品交付區加註「AI 自主開發」事實：在交付物 / 系統區的 section intro 一次性聲明「每一個都由 AI 自主開發與維運：人類定方向、AI 跑交付」，涵蓋其下所有產品（不逐行寫，避免雜訊）。措辭刻意不講死「100%」、且與既有「AI 副手 ASSIST／驗收」敘事相容、不與月費卡「親自下海 code」打架（§0 Q1 可禁得起追問）。三版一致：resume.html deliverables-intro（zh+en）+ design systems.section.sub（zh+en）。

---

## v7.71 — 2026-05-22

- 設計版（深/亮）定價區轉換優化：「2 週開發流程自動化健檢」這個低風險入口卡，CTA 不再丟到通用 `#cta` 諮詢區，改為直接帶意圖進 mailto——主旨預填「[預約健檢]」、正文預填三欄（架構/技術棧、最想解決的技術債、聯絡時段）。降低入口摩擦、保留高意圖訊號。其餘三張卡（專案/月費/顧問）維持走 `#cta`（金額較大、本就需先對話）。pricing.jsx 改為 data-driven `tier.href || '#cta'`。

---

## v7.70 — 2026-05-22

- 產品版本號全面對齊 Gitea 權威數據（§0 Q1，含修正 v7.69 自身的錯誤）：
  - **Conch**：reservation-saas 實際 0 tag、0 release，唯一可查證版本是 `main` 上 web/api package.json 的 `4.0.0`。v7.69 寫的「v1.18.0」查無出處，改為 **v4.0.0**。
  - **打工仔 DaGongZai**：dagongzai 最新 tag 為 v1.1.0，原寫「v1.6.0」改為 **v1.1.0**。
  - **Gyre**：gyre 最新 tag 為 v0.11.0，原寫「v0.9.0」改為 **v0.11.0**。
  - **Manta**：manta 最新 tag 為 v2.55.0，原寫「v2.64」改為 **v2.55.0**。
- 三版一致：resume.html + design/i18n/dict-zh+en（item / case / timeline / sys.*.tagline / sys.manta.metric）+ timeline.jsx + systems.jsx。

---

## v7.69 — 2026-05-22

- 修正 Conch 版本號（§0 Q1）：接案頁原寫「Conch v6.0」，查無出處且與 Gitea 矛盾——reservation-saas（=Conch）最新 release tag 實際是 v1.18.0。三版共 7 處（item-conch / case-conch zh+en、timeline、sys.conch.tagline）統一改為可查證的 v1.18.0

---

## v7.68 — 2026-05-22

- 再補 2 個產品的 git 可查工期（延續 v7.67）：打工仔 DaGongZai「首 commit 到生產 28 天、51 commits」、Gyre「首 commit 起 36 天、111 commits」。數據走 mDNS 連開發機 Gitea 確認（dagongzai 2026-03-17→04-14、gyre 04-13→05-19）。三版 deliverable item + 設計版 systems metric 一致

---

## v7.67 — 2026-05-22

- AI-CAD 加上 git 可查的真實開發工期：把抽象的速度宣稱換成可查證數據——AI-CAD 工程圖辨識 SaaS「首 commit 到生產 23 天、214 commits」（Gitea 權威數據：2026-03-01→03-24）。三版（標準版 deliverable item + 設計版 sys.aicad.metric）一致。這是把「20×」從口號往「可查證」推的第一個實例

---

## v7.66 — 2026-05-22

- 設計版·亮 secure-note eyebrow 對比補 AA：v7.62 SecureNote 的「04 / SECURITY VALIDATION」小標用 var(--orange) #FF6B35，亮版白底僅 ~2.8:1。亮版補 override 改 #B14A0E，與既有 hero 深橘修補一致（前兩輪 deferred 的項目）

---

## v7.65 — 2026-05-22

- 設計版 secure-note 補手機斷點：v7.62 新增的 SecureNote 元件 `<style>` 無手機斷點，.secure-note 在手機上 padding 30/34px 偏擠（375px 內容僅 ~243px）。加 ≤560px 時 padding 收為 22/20px，與其他設計元件的手機處理一致

---

## v7.64 — 2026-05-22

- 標準版 secure-note 標題 CSS 修正：v7.62 的 .secure-note__title（h3）規格打不過全站 .main h3，誤吃到左邊框＋漸層底＋28px 留白，跟 callout 自己的左框疊成雙框。提高 specificity 並 reset 那些裝飾，標題回歸 callout 內正常樣式

---

## v7.63 — 2026-05-22

- 設計版·亮 區塊小標對比修正：.section-label（每個區塊的橘色 eyebrow，如「05 / PRICING」）原用 var(--orange) #FF6B35，亮版白底僅 ~2.8:1 未達 AA。改用 #B14A0E（~5.5:1）。這是全站每區塊共用的元素，先前橘字 AA 修補漏掉的一處

---

## v7.62 — 2026-05-22

- 新增「安全驗收」信任區塊（三版）：正面處理自動化開發最大未處理異議——「做太快、洞太多」。在 why-studio 後新增一個 callout/section，講明 pipeline 的「審查」是真把關：自建安全驗收 agent 不只靜態掃源碼、會主動對執行中的系統做驗收（CVE/弱點/行為驗證）、量化評審門檻沒過不進部署、交付物附掃描驗收紀錄。標準版加 .secure-note 區塊、設計版加 SecureNote 元件 + TOC 項，未掛 Aegis/聖盾 名稱（符合禁止規則）

---

## v7.61 — 2026-05-22

- 健檢卡價格溢出修正：v7.59 健檢卡價格「US$ 1,500–2,000」放進設計版 48px 等寬大數字會溢出窄卡片。改為大數字只放「US$ 1,500」、「–2,000 / 健檢」收進較小的 unit。三版一致，低入門價當主視覺也更貼「低風險入口」定位

---

## v7.60 — 2026-05-22

- 標準版報價區 4 卡佈局修正：v7.59 加第 4 張卡後，rate-grid 的 auto-fit 在筆電寬度會排成 3+1（第 4 張孤兒卡）。改用明確斷點——視窗 ≥1280px 才 4 卡一排，其餘 2×2，≤560px 單欄，永不出現 3+1

---

## v7.59 — 2026-05-22

- 訂價策略（轉換槓桿 2）落地：報價區新增第 4 張方案卡「2 週開發流程自動化健檢」US$ 1,500–2,000，作為低風險入口 SKU——補上「免費諮詢」與「US$8K 專案／US$10K 月費」之間的斷崖，把第一次說 yes 的門檻降到 ~US$1.5K。交付物=架構診斷+自動化導入藍圖。三版（標準＋設計深/亮）一致，設計版標題改「四種接案模式」

---

## v7.58 — 2026-05-22

- 版本切換器併入 topbar（三版結構調整）：移除頂部那條會隨捲動消失的獨立 vs-switcher 深色細條，把「標準／設計·深／設計·亮」三段切換器 + EN 鈕併進各版的 topbar/nav（topbar 本來就 sticky → 切換器從此常駐、滑到哪都按得到）。設計版原本只有深/淺 2 段 theme toggle，現升級為 3 段含「標準」。三版少一條 bar、首屏高度還給內容
- 標準版 hero 加邀請：lede CTA 下方新增一行「想看設計實力？這頁另有兩個設計版本：設計·深 / 設計·亮」帶連結，主動把標準版訪客導去看設計版 showpiece

---

## v7.57 — 2026-05-22

- 設計版·亮 hero 橘字對比修正：hero h1 第二行與 hero-claim 強調字原用 var(--orange) #FF6B35，亮版白底僅 ~2.8:1，連大字 3:1 門檻都未達。主標是全頁最醒目文字。改用 #B14A0E（~5.5:1），延續亮版既有的深橘 AA 修補慣例

---

## v7.56 — 2026-05-22

- 三版 head 補 og:locale:alternate：頁面實為雙語（完整 zh/en i18n + 語言切換）但 head 只宣告 og:locale=zh_TW，未告知爬蟲/社群有英文版。三版各補一行 og:locale:alternate=en_US

---

## v7.55 — 2026-05-22

- 設計版 why-studio 手機版對照維度標籤對比修正：手機單欄佈局下每格的 row-label-inline（責任歸屬／成本結構等對照維度，10px）原用 --text-low 僅 ~3.3:1 未達 AA，手機用戶看不清每格在比什麼。改用 --text-mid。改在共用 why-studio.jsx

---

## v7.54 — 2026-05-22

- 設計版 FAQ 補上 v7.48 漏掉的 Brain 正名：v7.48 只修了標準版，設計版 FAQ（dict faq.04/06 可見文字 + 深/亮兩版 FAQPage JSON-LD）仍把 Brain 稱「Agent 框架／Brain framework」。統一為「Brain LLM Gateway」共 8 處，三版描述一致

---

## v7.53 — 2026-05-22

- 標準版 topbar 品牌副標對比修正：「HURRICANESOFT」9.5px 小字原用 #94a3b8，在 --brand 深藍底僅 ~4.0:1 未達 WCAG AA。改用 #a6b3c5（~4.85:1 通過），仍比導覽列文字暗、維持副標層級

---

## v7.52 — 2026-05-22

- 設計版 footer 對比修正：footer（公司名／統編／負責人／地址／版號）原用 --text-dim，深版 #4A4D55 僅 ~2.3:1，法人識別資訊近乎不可見。改用 --text-mid，深/亮兩版皆達 ~7:1+ WCAG AA。改在共用 app.jsx

---

## v7.51 — 2026-05-22

- 設計版定價卡「何時適合」標籤對比補到 WCAG AA：.price-fit .fit-label（10px）原用 --text-low，亮版白底僅 ~3.3:1 未達 AA。改用 --text-mid。改在共用 pricing.jsx，深/亮兩版同時生效，延續既有 --text-low→--text-mid 修補慣例

---

## v7.50 — 2026-05-22

- 設計版·深 修正 sticky TOC 對比不足：右側固定目錄導覽文字原用 --text-low（#686B75），深版暗底僅 ~3.6:1 未達 WCAG AA。改用 --text-mid（~7.7:1 通過）。與上一輪亮版 v7.49 的同款修補對齊，兩設計版的 TOC 對比現皆達 AA

---

## v7.49 — 2026-05-22

- 設計版·亮 修正 sticky TOC 對比不足：右側固定目錄導覽文字原用 --text-low（#8A8D96），亮版白底僅 ~3.3:1 未達 WCAG AA。改用 --text-mid（~7:1 通過），延續亮版既有的 --text-low→--text-mid 修補慣例（先前其他元件已修，sticky TOC 漏掉）

---

## v7.48 — 2026-05-22

- 標準版 FAQ 修正自我矛盾的 Brain 描述：FAQ #4／#6 原把 Brain 稱作「自建 Agent 框架／Brain framework」，但同頁的可交付系統清單、技術棧、交付案例都一致稱它為「Brain LLM Gateway」（計費中心 / Provider 路由）。把 FAQ（含 FAQPage JSON-LD 與 en i18n 共 6 處）統一為「Brain LLM Gateway」，讓頁面對自己的工具描述前後一致

---

## v7.47 — 2026-05-22

- 設計版 hero 主 CTA 強化（B/C 共用 dict）：hero 主按鈕原本只寫「預約諮詢 / Book a Consultation」，把「免費」這個降風險訊號補上按鈕本身——改為「預約免費諮詢 / Book a Free Consultation」。與標準版 A（「預約免費 30 分鐘諮詢」）及設計版最終 CTA（「30 min free」）一致；hero 是首屏第一轉換點，免費/低承諾框架放在點擊目標上轉換更好

---

## v7.46 — 2026-05-22

- 修正搜尋摘要與頁面實況不符的承諾（三版一致）：meta/og/twitter description 與 in-house 對比卡原寫「當週上工」，但頁面 availability 區明載月費 Retainer 下個檔期 2026/07（約 6 週後）——訪客從搜尋點進來會看到落差、傷信任。全部「當週上工 / start this week」改為保守且準確的「最快 1–2 週上工 / start within 1–2 weeks」，與 FAQ 既有說法（專案制 1–2 週 kick-off）對齊

---

## v7.45 — 2026-05-22

- 轉換策略槓桿 1（設計版深/亮）：meta-live 即時優化橫幅新增「最近自動優化」末行——JS 讀 CHANGELOG.md 取最新一筆版本與摘要，把「這頁每 30 分自我優化」主張接上可驗證的實證。fetch 失敗（file://）則該行隱藏、不影響橫幅其餘內容。標準版側欄卡 v7.44 已補，本輪補齊兩個設計版

---

## v7.44 — 2026-05-22

- 轉換策略槓桿 1（標準版）：新增「近期自動優化」側欄卡——JS 讀 CHANGELOG.md、呈現最近 3 筆優化紀錄，讓訪客親眼驗證「這頁每 30 分自我優化」的主張（最強且不可造假的證據）。fetch 失敗（file://）則卡片自動隱藏、不影響其他內容。設計版深/亮待後續輪次補

---

## v7.43 — 2026-05-22

- 轉換策略槓桿 5（三版）：bus-factor 保障前移。將「交付即時文件化、任何團隊可接手、不被一個人綁死」的保障從 FAQ 深處，加進定價區 footer（rate-foot / pricing.section.sub）——買家「掏 US$10K」當下即看到「主控權始終在您手上」

---

## v7.42 — 2026-05-21

- 轉換策略槓桿 3（三版）：hero 標題由「方法」改為「結果」導向。原 h1/h2-tagline 主打「開發流程自動化」（我們怎麼做），改為「整支團隊的產出，一個人交付 / Full-Team Output, One Engineer」（買家要的結果）；方法（自動化）留在 sub 當支撐，meta 關鍵字不動

---

## v7.41 — 2026-05-21

- 三版修事實錯誤：`item-anemone` 原寫「Anemone / Brain — 集團統一 LLM Gateway · 計費中心」，但 Anemone 架構上是純中繼、不持有 LLM key，計費/路由屬 Brain 層。更正為「Anemone — 集團 AI API 閘道（電話總機 / LLM ingress）」，並移除已不成立的「/ Brain」獨立命名。standard item-anemone zh/en + 設計版 sys.anemone.tagline/metric + systems.jsx 卡同步

---

## v7.40 — 2026-05-21

- 設計版·深 SEO：`index.html` 缺 `og:locale`（亮版 index-light.html 有）。補上 `<meta property="og:locale" content="zh_TW">`，深/亮兩版 OG 標籤一致

---

## v7.39 — 2026-05-21

- 三版修事實錯誤：可交付清單的「Brain — 多代理 AI 協作框架」描述過時錯誤。經查 Wiki（颶核智腦平台架構 v1.5）與 Gitea repo，更正為「颶核智腦平台 — 集團 AI 智腦平台」（Anemone 電話總機＋Brain Cloud 多租戶管理＋Brain LLM Gateway 四層架構）。standard `item-brain` zh/en + 設計版 `sys.brain.tagline` + systems.jsx 卡同步

---

## v7.38 — 2026-05-21

- 設計版·亮 SEO：`index-light.html` 的 `<title>` 原為半成品「HurricaneSoft Ltd. · 颶風軟體有限公司 · Light」（公司名重複＋開發標記、無賣點）。改為與深版一致的完整標題「颶風軟體有限公司 · HurricaneSoft Ltd. — 開發流程自動化接案 · 20× 產出」

---

## v7.37 — 2026-05-21

- 設計版（深/亮）修對比：服務項目編號 `.service-num`（12px mono）原用 `--text-low`，兩版對比未達 AA。改用 `--text-mid`

---

## v7.36 — 2026-05-21

- 設計版（深/亮）修對比：hero pipeline 階段列英文小標 `.stage-row .label .en`（10px mono）原用 `--text-low`，兩版對比僅 ~3.3-3.6:1 未達 AA。改用 `--text-mid`

---

## v7.35 — 2026-05-21

- 設計版（深/亮）修對比：FAQ 題號 `.faq-num`（Q.01 等，11px mono）原用 `--text-low`，兩版對比僅 ~3.3-3.6:1 未達 AA。改用 `--text-mid`

---

## v7.34 — 2026-05-21

- 設計版（深/亮）修對比：系統卡技術棧標籤 `.sys-card .stack span`（10.5px mono chip）原用 `--text-low`，深版在 surface-2 上對比僅 ~3.5:1 未達 AA。改用 `--text-mid`

---

## v7.33 — 2026-05-21

- 設計版（深/亮）修對比：hero 英文副標題 `.hero-title-en`（h1 下方，clamp 20–28px）原用 `--text-low`，亮版白底對比僅 ~3.3:1，窄螢幕降至 ~20px 屬一般文字未達 AA。改用 `--text-mid`

---

## v7.32 — 2026-05-21

- 設計版（深/亮）修對比：信任要件區指標英文副標 `.trust-cell .en`（YEARS / PROD SYS 等，10px mono）原用 `--text-low`，深版對比僅 ~3.6:1 未達 AA。改用 `--text-mid`

---

## v7.31 — 2026-05-21

- 設計版（深/亮）修對比：CTA 區聯絡資訊標籤 `.cta-meta-row .k`（PHONE / EMAIL / LIVE PIPELINE，10px mono）原用 `--text-low`，兩版對比僅 ~3:1 未達 AA。改用 `--text-mid`

---

## v7.30 — 2026-05-21

- 設計版（深/亮）修對比：定價卡方案標籤 `.price-label`（PROJECT / ADVISORY，11px mono）原用 `--text-low`，深版卡底對比僅 ~3.6:1 未達 AA。改用 `--text-mid`（深版 ~7.7:1，亮版亦達標）

---

## v7.29 — 2026-05-21

- 設計版（深/亮）修對比：hero 主 CTA 下方信任微文案 `.hero-cta-note`（13px）原用 `--text-low`，亮版白底對比僅 ~3.3:1 未達 AA。改用 `--text-mid`（亮版 ~7.5:1，深版亦達標）

---

## v7.28 — 2026-05-21

- 標準版 SEO：`<meta name="description">` 原 ~95+ CJK 字過長，搜尋結果會截斷尾段、把轉換關鍵資訊「月費 US$ 10,000、可開發票」切掉。重寫為精簡版（~65 字），把「自動化接案／一人扛團隊／月費／可開發票」鉤子前置確保不被截斷

---

## v7.27 — 2026-05-21

- 設計版·深修 CSS bug：`index.html` 的 `.meta-live` banner 有與亮版相同的舊版殘留 CSS（含 dead `.meta-live__text` 選擇器），把容器從 block 強制成 `display:flex`，將兩段式 banner 擠成並排一列。移除殘留規則，恢復兩段式堆疊（深/亮兩版至此一致）

---

## v7.26 — 2026-05-21

- 設計版·亮修 CSS bug：`.meta-live` banner 有一組舊版殘留 CSS（含已不存在的 `.meta-live__text` 選擇器）把容器從 block 強制成 `display:flex`，將「標題列＋分隔線＋七步流程列」兩段式 banner 擠成並排一列。移除殘留規則，恢復兩段式堆疊（深版 index.html 有相同殘留，留待後續 B 輪處理）

---

## v7.25 — 2026-05-21

- 標準版修對比：預約諮詢區主 CTA 下方信任微文案 `.contact-cta__note`（「免費 30 分鐘諮詢 · 回信 24 小時內 · 無壓力」，13px）原有 `opacity: 0.88`，白字在藍色漸層底上對比僅 ~4.4:1 未達 AA。移除 opacity，純白 #fff 達 ~5.2:1

---

## v7.24 — 2026-05-21

- 設計版（深/亮）修對比：why-studio 對照欄徽章 `.badge-pill`（vs Freelancer 等，10px）原用 `--text-low`，深版對比僅 ~3.4:1 未達 AA。改用 `--text-mid`（深/亮兩主題皆 ~7:1）

---

## v7.23 — 2026-05-21

- 設計版·亮 修對比：hero-sub 的 pipeline 字 `.stage`（SPEC/DESIGN/…6 個，13px）用 `var(--orange)` #FF6B35，亮底對比僅 ~2.8:1。亮版加深橘覆寫 `#B14A0E !important`（~5.45:1，達 AA）

---

## v7.22 — 2026-05-21

- 標準版修對比：弱文字 `--muted` #64748b 在 sidebar 帶色卡背景上對比僅 4.2–4.4（信任要件統計標籤、版號行皆未達 AA）。darken 為 #586473，stat__label / sidebar__foot / meta__k 全部拉到 5.3–6.0

---

## v7.21 — 2026-05-21

- 設計版·深 修主 CTA 對比：深版 nav CTA「預約諮詢」被 nav 規則覆寫成 `--text-mid` 灰字配橘底僅 **1.14:1**（幾乎不可見）。`.btn-primary` 的 `color:#110800` 加 `!important` 蓋過覆寫，4 個 btn-primary 全部 7:1（接續 v7.20 亮版同修法）

---

## v7.20 — 2026-05-21

- 設計版·亮 修主 CTA 對比：`.btn-primary` 橘底（#FF6B35）配白字僅 ~3:1、nav CTA 還被覆寫成灰字僅 ~2.6:1，皆未達 AA。改為橘底深字 `#110800 !important`（~7:1，比照設計系統 orange badge），一併蓋過 nav 覆寫

---

## v7.19 — 2026-05-21

- 設計版（深/亮）systems 區 Claude Agents 移除禁止項：metric 欄原為 C-suite 角色清單「技術／營運／商務／產品／資安／法務」，改為通用「多角色 AI 副手庫」；tagline「AI 高管副手角色庫」去掉「高管」與標準版 v7.18 一致（dict-zh/en 各 2 處）

---

## v7.18 — 2026-05-21

- 標準版「可交付系統」19 項產品描述細度正規化：原本 Conch/Squid/打工仔/Abacus 等被塞滿細節（測試拆解、檔案行數、爬蟲站台清單），Tianji/LIDS/Vault 等只有一句帶過。全部統一為「名稱（版本）— 定位　3 段亮點」模板，長度趨於一致（zh + EN 各 19 項）。並移除 Claude Agents 描述中的 C-suite 角色清單

---

## v7.17 — 2026-05-21

- 三版語言切換鈕統一：標準版原為 vs-switcher 雙鈕（中文｜EN）、設計版原為 Nav 單鈕——統一為「vs-switcher 內單鈕 toggle」。標準版雙鈕改單鈕（toggleLang），設計版語言鈕從 Nav 移到各自 vs-switcher，core.js 設鈕標籤。三版位置與形式一致

---

## v7.16 — 2026-05-21

- 標準版 EN 模式隱藏集團組織圖的子公司中文名（颶鋒科技…等 6 個 `<em>`，英文讀者無意義）：一條 `html[lang="en"]` CSS rule 解決，與設計版 studio 一致

---

## v7.15 — 2026-05-21

- 設計版·亮 修對比：`.sys-card .metric` 與 `.ai-tag` 的 cyan 文字（#0EA5E9）在淺青底上對比僅 ~2.8:1，亮版加深青覆寫 `#0369A1`（~5.9:1，達 AA），比照 v7.11 `.tl-kind` 做法。清掉先前標記的待辦

---

## v7.14 — 2026-05-21

- 設計版（深/亮）EN hero 文案修正：英文 hero-sub 用了中文全形雙破折號 `——`，改為英文排版正確的空格 em-dash ` — `（hero.jsx EN 分支）

---

## v7.13 — 2026-05-21

- 標準版「為什麼選工作室」對照卡標籤統一：`vs In-house 招募` 改為 `vs In-house`，與另兩張卡（vs Freelancer / vs Agency）一致的純英文格式，並消除 EN 模式殘留中文「招募」

---

## v7.12 — 2026-05-21

- 設計版（深 + 亮）新增英文 i18n：全域 `window.t()` 字典機制（`design/i18n/core.js` + `dict-zh.js` + `dict-en.js`，271 key 中英對齊）、Nav 加中/英切換鈕、切換寫 localStorage + reload。13 個 jsx 元件 + 兩個 html 的 meta-live／vs-switcher／meta／JSON-LD 全部接上 i18n。深/亮 × 中/英 四組合親測通過（EN 模式殘留 CJK 僅切換鈕本身）。流程：分析→CPO 計劃→CEO 審→3 dev 開發→CEO 親測修補

---

## v7.11 — 2026-05-21

- 設計版·亮 修對比：timeline 案例類型標籤 `.tl-kind`（12px）原用 `var(--cyan)` #0EA5E9，在白色 tl-card 上對比僅 ~2.8:1（未達 AA）。亮版加深青覆寫 `#0369A1 !important`（~5.9:1），比照既有 `.trust-cell .count` 做法

---

## v7.10 — 2026-05-21

- 設計版（深/亮）信任要件列修視覺層次：六格統計的數字（count）原僅 11px，比標籤名（15px）還小，數字反成最小字。放大為 34px 主角字級、標籤縮為輔助，並把數字移到格內最上方（trust.jsx）

---

## v7.9 — 2026-05-21

- 三版 meta-live 橫幅步驟 ③ 移除具體工具名「Chrome MCP」改為通用「瀏覽器自動化親測」（EN：browser automation live test），避免公開頁洩漏內部工具鏈被同業複製

---

## v7.8 — 2026-05-21

- 三版 copy 修正：政府補助服務卡列出的方案「智慧製造」改為「SIIR」——2026 AI 補助四大方案實為 SBIR／AI 躍昇／數位轉型／SIIR，與颶風官網一致。改 resume.html（zh + EN）+ design/src/services.jsx，三版同步

---

## v7.7 — 2026-05-21

- 設計版·亮 修 CTA 聯絡面板背景：`.cta-meta-row` 原硬寫死 `rgba(8,9,12,0.5)`（近黑半透明，為深版設計），在亮版變成淺色頁面中的深灰方塊。改用 theme-aware 的 `var(--surface-2)`，icon 內框改 `var(--surface-3)` 保持層次（faq-cta.jsx，深/亮皆正確）

---

## v7.6 — 2026-05-21

- 設計版（深/亮）CTA 區聯絡面板可點擊化：電話／Email／Live Pipeline 三列原為純文字 `<div>`，改為 `<a>`（tel:／mailto:／pipeline 連結）+ hover 態，手機可直接點擊撥號／寄信（faq-cta.jsx）

---

## v7.5 — 2026-05-21

- 標準版 修對比：品牌紅 `--accent` #ef4444 配白字僅 3.76:1（未達 WCAG AA），影響 topbar CTA「預約諮詢」、status pill 等所有 white-on-accent 表面。darken 為 #e03131（白字 4.5:1 達 AA），accent-as-text 同步達標

---

## v7.4 — 2026-05-21

- 設計版·亮 修對比：`--text-dim` 由 #B5B8C0（白底對比僅 ~2:1，footer 公司法務資訊與多個 10px mono 小標形同不可讀）darken 為 #777A83（~4.3:1，接近 WCAG AA）

---

## v7.3 — 2026-05-21

- 設計版（深/亮）定價卡移除冗餘 hover tooltip：每張卡原有 hover-only 的「? 何時適合」tooltip 與常駐「何時適合 · GOOD FIT」框顯示完全相同的 fitFor 文字，重複且 tooltip 在手機（無 hover）失效。移除 tooltip（pricing.jsx）精簡定價卡

---

## v7.2 — 2026-05-21

- 標準版手機 RWD：修 `@media (max-width:600px)` grid 兩欄水平溢出。`.sidebar`/`.main` 預設 `min-width:auto` 卡在 min-content（sidebar 被固定頭像＋不換行英文名撐住 ~342px、main 被 diff-card 撐住），360px 級手機水平溢出。改 `.sidebar`/`.main` 加 `min-width:0`、`.profile` 加 `flex-wrap:wrap` 放行縮放（sidebar/main 342→222px，docW 354→263px）

---

## v7.1 — 2026-05-21

- 設計版（深/亮）FAQ 補第 7 題「工作室規模這麼小，萬一你檔期滿了或臨時有狀況？」，與標準版 v7.0 對齊（faq-cta.jsx + 兩 html 的 FAQPage JSON-LD，皆 7 題）。三版 FAQ 一致

---

## v7.0 — 2026-05-21

- 標準版 FAQ 加第 7 題：「工作室規模這麼小，萬一你檔期滿了或臨時有狀況？」—— 補上接案決策最大的未解疑慮（單人工作室的 bus-factor）。答案用頁面既有事實（同時段限 2 案 / 交付即文件化可轉手 / 書面決策紀錄）。同步進 FAQPage JSON-LD 與中英 i18n

---

## v6.9 — 2026-05-21

- hero / hire-lede 收尾句 reframe：「把這套帶進您的團隊」→「這套交付速度，現在就能接上您的專案」。原句像方法論移植（顧問/培訓），與接案 offer（我們幫你交付）錯位；改成把好處收束到「客戶的專案」。設計版 hero.jsx + 標準版 hire-lede 同步（英文版本已是 to your project）

---

## v6.8 — 2026-05-21

- 設計版修底部 CTA 死按鈕：faq-cta.jsx 收尾 CTA「預約諮詢 · 30 min free」「寄信先聊聊」原為無動作 `<button>`，改 `<a href=mailto>`（主 CTA 帶預填諮詢信、ghost 純 email）。深/亮共用，同時生效

---

## v6.7 — 2026-05-21

- 標準版開場 pitch（hire-lede）後加主 CTA「預約免費 30 分鐘諮詢 →」+ 風險反轉微文案。原本主欄第一個出現的不是預約入口、而是把訪客導去站外（LF Pipeline）；現在趁興趣峰值就地給轉換路徑

---

## v6.6 — 2026-05-21

- 設計版修 hero 主 CTA 死按鈕：「預約諮詢」「進 LF Pipeline 看現場」原為無 onClick/無連結的 `<button>`，點了沒反應 —— 整頁最重要的轉換元件卻是壞的。改成 `<a>`（預約諮詢→#cta、LF Pipeline→官網 pipeline 頁）
- hero CTA 下方加風險反轉微文案「免費 30 分鐘 · 不綁約 · 不 fit 直接說」—— 降低主 CTA 摩擦（原本只有頁尾才有此訊息）

---

## v6.5 — 2026-05-20

- 標準版加 i18n 中/英同頁切換：vs-switcher bar 右側加「中文 | EN」鈕，190 個 data-i18n 元素 + EN 字典，localStorage 記偏好、同步 `<html lang>`；meta/版號/專有名詞不切
- 設計版（深/亮）移除「Design tokens 說明書」區塊 —— claude.ai/design 殘留的設計稿，對接案訪客無意義（app.jsx 移除 render + StickyTOC/MobileMenu 項 + 兩 html 的 script tag）

---

## v6.4 — 2026-05-20

- 三版 meta-live 橫幅修正自動化頻率：loop 排程改為「resume 每 30 分鐘」（cron `8,38`），橫幅卻仍寫「每 15 分鐘」。改為「每 30 分鐘自動跑一輪」與實際排程一致

---

## v6.3 — 2026-05-20

- 設計版·亮(index-light.html) OG 補 `og:locale` content="zh_TW"，對齊標準版 v6.2

---

## v6.2 — 2026-05-20

- 標準版 OG 補 `og:locale` content="zh_TW" — 社群平台（Facebook 等）依此判定內容語系/地區，原 OG 標籤齊全僅缺此項

---

## v6.1 — 2026-05-20

- 設計版 WHY 對照表第三欄表頭「HurricaneSoft Ltd.」（英文、會換 2 行）改「颶風軟體」，與前兩欄「個人接案 / 外包公司」平行（同為中文短名、單行、表頭對齊）

---

## v6.0 — 2026-05-20

- 標準版行動裝置：單欄堆疊（≤980px）時隱藏側欄目錄卡 `.toc-card`。TOC 是桌機 sticky 側欄導覽用，堆疊在內文上方只是把主打 pitch 往下推（平板實測 sidebar 1204px、主內容被擠到 1228px 處）

---

## v5.9 — 2026-05-20

- 設計版 footer 補「最後更新」時間戳（2026/05/20 20:23），對齊標準版 — meta-live 橫幅宣稱「每 15 分鐘自動跑一輪」，footer 顯示實際更新時間作佐證

---

## v5.8 — 2026-05-20

- 設計版·亮修信任數字對比：`.trust-cell .count`（25/100+/30+…）原用 var(--cyan) #0EA5E9，11px 小字在白底對比僅約 3:1（未達 AA）。亮版 override 改 #0369A1 + font-weight:600，可讀且更醒目

---

## v5.7 — 2026-05-20

- 三版 meta-live 橫幅修正自動化頻率：實際 cron 為 `7-59/15`（每 15 分鐘），橫幅卻寫「每半小時」。改為「每 15 分鐘自動跑一輪」— 頁面核心賣點橫幅須與實際排程一致（且 15 分鐘更有力）

---

## v5.6 — 2026-05-20

- 設計版修服務卡標題參差：`.service-header` 的 `margin-bottom:auto` 把卡片內容推到底部對齊，各卡內容高度不同導致同列標題高低不一。移除後內容改頂部對齊（num↔內容間距由 service-body margin-top 保留），標題整齊（深/亮共用 jsx）

---

## v5.5 — 2026-05-20

- 標準版修服務卡對齊：`.service-card h3` 標題 1~3 行不等（「多租戶 SaaS 從 0 到上線」窄卡換 3 行），同列描述文字起始參差。加 line-height + min-height:4.4em 預留統一標題區，親測同列描述 y 對齊

---

## v5.4 — 2026-05-20

- 設計版·深(index.html) 加 FAQPage JSON-LD — 三版 FAQPage 結構化資料現已全數補齊

---

## v5.3 — 2026-05-20

- 設計版·亮(index-light.html) 加 FAQPage JSON-LD（6 組問答，文字對齊 faq-cta.jsx），對齊標準版 v5.2

---

## v5.2 — 2026-05-20

- 標準版加 FAQPage JSON-LD（6 組問答結構化），搜尋引擎可理解 FAQ 內容、潛在 FAQ rich result — 內容對齊頁面 6 個 details

---

## v5.1 — 2026-05-20

- 設計版·深(index.html) 加 self-referencing canonical — 三版 canonical 現已全數補齊

---

## v5.0 — 2026-05-20

- 設計版·亮(index-light.html) 加 self-referencing canonical，對齊標準版 v4.9

---

## v4.9 — 2026-05-20

- 標準版加 `<link rel="canonical">`（self-referencing）— 三版內容相似易被當重複內容，canonical 明確宣告 resume.html 為自身正規 URL，避免帶參數時排名訊號分散

---

## v4.8 — 2026-05-20

- 設計版·深(index.html) `<title>` 補價值主張：原「HurricaneSoft Ltd. · 颶風軟體有限公司」只有公司名零關鍵字 → 改為「颶風軟體有限公司 · HurricaneSoft Ltd. — 開發流程自動化接案 · 20× 產出」對齊標準版

---

## v4.7 — 2026-05-20

- 設計版·亮(index-light.html) 加 `<meta name="theme-color">`（#064e3b）— 三版 theme-color 現已全數補齊一致

---

## v4.6 — 2026-05-20

- 設計版·深(index.html) 加 `<meta name="theme-color">`（#064e3b），對齊標準版 v4.4 — 行動瀏覽器 UI 列跟頁面配色

---

## v4.5 — 2026-05-20

- 設計版·亮(index-light.html) OG 補完 `og:image:width/height/alt`，對齊深版 v4.3 — 三版 OG image 標籤現已一致

---

## v4.4 — 2026-05-20

- 標準版加 `<meta name="theme-color">`（#064e3b，對齊頂部 meta-live 深綠橫幅）— 行動瀏覽器 UI 列跟著頁面配色，更有完成度

---

## v4.3 — 2026-05-20

- 設計版·深(index.html) OG 補完：補上 `og:image:width/height/alt`（原只有 og:image），與標準版對齊，社群預覽卡渲染更可靠

---

## v4.2 — 2026-05-20

- 設計版移除 PreviewHint 殘留 dev scaffolding：頂部「💡 Present 模式可拖拉視窗試 RWD」橫幅是 claude.ai/design 的開發工具提示，對真實接案訪客無意義，從 app.jsx 移除（深/亮兩版同時生效）

---

## v4.1 — 2026-05-20

- 標準版修 h1 SEO：`.main h1`（主標題）原為 `display:none`，會被搜尋引擎降權、螢幕報讀器略過 → 改 visually-hidden（clip）成為有效 h1；print 版同步加 un-hide 讓 PDF 顯示標題

---

## v4.0 — 2026-05-20

- 設計版修錨點：`.trust-section` 只有 56px padding-top（其他 section 都 140px），點 TOC「TRUST」標題被 sticky-header 蓋住。加 scroll-margin-top:84px 對齊其他 section

---

## v3.9 — 2026-05-20

- 設計版·亮修對比：why-studio 的 `.tone-icon.bad` 用硬編碼淺橘 #FF9E7E（深色主題色），亮版近白底上糊掉。亮版 override 改用 var(--orange) 正色橘

---

## v3.8 — 2026-05-20

- 標準版修錨點偏移：section `<h2>` 原本沒有 scroll-margin-top，點 topbar/TOC 導覽時標題被 sticky-header（meta-live+topbar ~135px）整個蓋住。加 scroll-margin-top 150px（手機 196px）

---

## v3.7 — 2026-05-20

- 設計版修 LF Pipeline 死連結：app.jsx 三處（Nav / BottomDock / MobileMenu）的 LF Pipeline 連結原為 `href="#"`，改指向官方作品展示頁 hurricanesoft.com.tw/pipeline（深/亮兩版同時生效）

---

## v3.6 — 2026-05-20

- 設計版報價 CTA 修死按鈕：pricing.jsx 三張卡的 CTA 原為無動作 `<button>`，改成錨到聯絡區的 `<a href="#cta">`（深/亮兩版同時生效）

---

## v3.5 — 2026-05-20

- 標準版報價區「專案制 / 顧問諮詢」兩張卡補 ghost 樣式 CTA（討論專案範圍 / 預約諮詢時段）— 補齊三張方案卡的行動入口，主力卡實心 CTA 仍最突出

---

## v3.4 — 2026-05-20

- 設計版·深(index.html) 加 JSON-LD 結構化資料 — 三版 favicon + SEO meta + JSON-LD 現已全數補齊一致

---

## v3.3 — 2026-05-20

- 設計版·亮(index-light.html) 加 JSON-LD 結構化資料（ProfessionalService schema）— 對齊標準版 v3.2

---

## v3.2 — 2026-05-20

- 標準版加 JSON-LD 結構化資料（ProfessionalService schema：公司名/統編/成立年/負責人/地址/報價/聯絡）— 讓搜尋引擎可產生 rich result

---

## v3.1 — 2026-05-20

- 設計版·深(index.html) 加 inline SVG favicon — 三版 favicon 現已全數補齊一致

---

## v3.0 — 2026-05-20

- 設計版·亮(index-light.html) 加 inline SVG favicon（公司 cyan 雙橢圓 logo，data URI）— 對齊標準版 v2.9

---

## v2.9 — 2026-05-20

- 標準版加 inline SVG favicon（公司 cyan 雙橢圓 logo，data URI 免新增檔案）— 原本分頁/書籤顯示空白預設圖示

---

## v2.8 — 2026-05-20

- 設計版·深(index.html) 補上 SEO / 社群 meta（description / keywords / OG / Twitter card），與亮版 v2.7 對齊 — 三版 head meta 現已一致完整

---

## v2.7 — 2026-05-20

- 設計版·亮（index-light.html）補上 SEO / 社群 meta（description / keywords / OG / Twitter card）— 原本 head 只有 title，分享到社群無預覽卡、搜尋無描述

---

## v2.6 — 2026-05-20

- 移除所有客戶 / 受僱單位名稱（信保基金 / 游泳救生協會 / d-media / 東岸互動 / 日商分公司等），改以產業類別匿名描述（政府信用保證機構 / 全國性協會 / 數位媒體 等）— 三版同步

---

## v2.5 — 2026-05-20

- 標準版報價區主力卡（月費 Retainer）加 CTA 按鈕「預約這個方案 — 免費 30 分諮詢 →」，補上方案決策點到行動的斷層

---

## v2.4 — 2026-05-20

- 比對颶風官網（hurricanesoft.com.tw）後補上缺漏業務線：新增「政府 AI 補助計畫輔導」服務（SBIR / AI 躍昇 / 數位轉型 / 智慧製造，計畫書到系統落地全程）
- 標準版以全寬虛線卡呈現（區隔開發接案與補助諮詢）；設計版補成第 8 項服務，剛好補滿 grid（2 featured + 6 small）

---

## v2.3 — 2026-05-20

- 設計版（深 / 亮）meta live banner 改 sticky 常駐頂部，nav 用 CSS var 動態接在其下方（對齊標準版 sticky-header）

---

## v2.2 — 2026-05-20

三版面架構 + meta live banner。

### 三版面
- 新增「設計版」（claude.ai/design v2 升級稿）— 深色 `design/index.html` + 亮色 `design/index-light.html`
- 三版線上切換器 `.vs-switcher`（標準 / 設計深 / 設計亮）
- 設計版內容全面對齊標準版（公司 / 統編 / 14+ 產品 / 報價 / stats）

### Meta Live Banner
- 頂部加「100% LLM 自主開發 + 每半小時自動跑一輪」綠色 banner
- 展開 7 步 pipeline（載入 → 審查 → Chrome MCP 親測 → 修改 → commit → push → 部署）
- meta banner + topbar 包成 `.sticky-header` 常駐頂部

### 修正
- 設計版 logo 換官方 cyan 雙橢圓 SVG（原為 design AI 編的橘色方塊）
- 設計版 grid-bg 格線穿透 banner → z-index 修正
- 設計版 bottom-dock 捲動自動隱藏（修浮動 dock 蓋住內容）
- CountUp KPI 顯示 -1 負數 bug（clamp val ≥ 0）
- service / rate / diff grid minmax 調整（修中等 viewport 2+N fallback）
- contact-cta__item 內容溢出
- 集團架構 ASCII tree → 設計化 group-tree 元件
- 技術棧補 GitHub 119 repos 掃出的漏項（Kotlin / Solidity / Redis / ClickHouse / AutoGen 等）

---

## v2.1 — 2026-05-20

`/loop 15m` 自動迭代 30+ 輪後的收斂版本。

### Highlights
- AI Hero 重新錨定為「開發流程自動化實證」，stats 4 格全 quantitative
- 14+ AI/SaaS 產品上資源（Squid / Manta / Conch / 打工仔 / Abacus / Tianji / AICAD / fiona-radar / fiona-pipeline / gyre / Brain / Modelhub / claude-agents / Anemone）
- 公司全名與統編強化（颶風軟體有限公司 · 80289779）
- 「主理人」→「負責人」全文一致（台灣 B2B 正式用語）
- profile sidebar 改 horizontal business card 排版 + 96px avatar face-centered

### CSS Bugs Fixed
- `.sidebar` flex-shrink:1 把 children 壓擠成 padding-only（profile 32→145px）
- `.main strong` 同 specificity 蓋掉 ai-hero / availability 的 brand color
- topbar `.topbar__nav--ext` hover 被一般 a:hover 染白
- avatar 從幾何中心 crop 改 PIL face-centered

### Conversion
- 5 個 CTA 入口（topbar 預約諮詢 / AI Hero / availability / contact-cta primary email / footer secondary）
- 預填 mailto 表單（6 欄填 2 分鐘）
- 信任要件 stats 重排（100+ 企業客戶上前）
- vs Freelancer / Agency / In-house 3 卡同行齊高 + featured 居中
- footer secondary CTA 行（📧 諮詢 / 📞 / 🌪️ LF Pipeline ↗）

---

## v2.0 — 2026-05-19

接案版啟動 pivot。

### Big restructure
- 員工求職履歷 → 工作室接案 landing page
- 6 個求職特化版（dotnet / java / ios / python_ai / fullstack / security）移入 `archive/`
- 主軸轉為「開發流程自動化 · 20× 產出」
- 治理細節全面模糊化（兩層 CI/CD / 6 步 DB / 140 分 / C-suite 角色 / squid_dev_network / Aegis / Auth0 對比 / Kaggle 等不再具體露出）
- 期望年薪 NT$ 2.4M → 接案報價 US$ 10K/月
- 服務項目 / 接案模式 / 為什麼選工作室 / FAQ / 預約諮詢 5 大新 sections
- SEO + OG + Twitter Card meta tags

---

## v1.x — 2026-04 之前

員工求職版，6 個特化 variant（已封存於 `archive/`）。

---

**版號規則**：v<major>.<minor> · major = positioning shift / minor = polish iteration batch


## 獵犬文件中心 v1.1.0 — 2026-12-23

新增 reports/liequan/，集中客戶簡報、產品與價格、實際畫面圖解教學；各頁同源響應式，不另維護手機版本。


## 獵犬文件中心 v1.1.1 — 2026-12-23

公開交付複核：遮蔽圖片中的非操作必要內部識別、測試名稱與本機網址；舊連結導向最新版。正文與圖片繁體覆核。
