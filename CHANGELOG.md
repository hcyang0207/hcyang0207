# 網站更新紀錄 (CHANGELOG)

本檔案記錄 **楊皓程 (HC Yang) 個人官方網站**（[https://hc.csv.tw/](https://hc.csv.tw/)）每次版本更新與內容異動。
> **維護規範**：每次網站內容、樣式、結構或 SEO 設定更新時，皆須於本檔案最上方新增一筆更新紀錄。

---

## [Update] - 2026-12-10
### 其他頁面加入圖片素材
- 代表專案、論文與專利、歷年經歷、皮紋採集系統四個頁面，各加入一張 AI 生成的暖色調照片。

---

## [Update] - 2026-12-10
### 加入溫暖圖片素材
- 首頁 Hero、個人故事與關於我區塊加入 AI 生成的暖色調照片（工作桌、圖書館、居家工作角落），減少純色版面的單調感。

---

## [Update] - 2026-12-10
### 版面細節修正（二）
- 移除個人資料、論文／經歷與聯絡區多餘的橘色左邊框；縮小 Hero 標題避免孤字；固定主按鈕陶土色與 hover 色；收斂聯絡區留白。

---

## [Update] - 2026-12-10
### 首頁 Hero 細節修正
- 移除右側資訊區多餘的框線，改為逐列細線分隔；主按鈕改為陶土色；主標題改為自然的兩行斷句。

---

## [Update] - 2026-12-10
### 版面與文案再優化：減少模板感
- **編輯式版面**（`style.css`）：Hero 改為暖紙淺底與大標題，區塊改為左對齊、細線分隔與留白，卡片改為平面條列，移除裝飾性圖示，減少制式模板感。
- **文案改寫**（全站 5 個 HTML 頁面）：首頁與各子頁標題、導言與段落改為平實的第一人稱表達，減少行銷式與術語堆疊；SEO 標題與網址維持不變。
- **快取版本**：`style.css` 更新為 `20261210-editorial`。

---

## [Update] - 2026-12-10
### 新 LOGO：陶土印章版
- **品牌標誌**（`logo.svg`、`favicon.svg`）：換上陶土色圓形印章版 HC 標誌，配合全站暖紙改版，作為個人印記。

---

## [Update] - 2026-12-10
### 全站暖色改版：讓網站更有溫度
- **視覺系統**（`style.css`）：改為米白暖紙底、深墨文字、琥珀與陶土色點綴；標題改用 Noto Serif TC，卡片採暖色陰影與較柔和圓角。
- **首頁敘事**（`index.html`）：新增「技術會更新，但做事的心意會留下來」個人故事區塊，串連校園服務、電子門鎖磨練與現在的 AI／IoT 實作；聯絡區文案改為更親切的第一人稱邀請。
- **快取版本**（全站 5 個 HTML 頁面）：`style.css` 版本更新為 `20261210-warm`。SEO 標題、網址與主要內容維持不變。

---

## [Update] - 2026-12-10
### 獎狀燈箱新增「獎狀背後的故事」
- **獎狀故事面板**（`publications.html`、`lectures.js`、`style.css`）：點開三張獎狀時，桌面版左側顯示獎狀、右側顯示該獎狀背後的故事；手機版改為上下排列。
- **故事內容**：補上教育部 TA 教案績優團隊、教育部嵌入式系統設計競賽佳作，以及亞洲大學林創辦紀念獎的親身經歷與意義。
- **快取版本號更新**：`publications.html` 的 `style.css` 與 `lectures.js` 更新為 `?v=20261210-award-stories`。

---

## [Update] - 2026-12-10
### SEO 連結修正：站內連結改指向正式網址
- **首頁連結修正**（全站 5 個 HTML 頁面）：將指向 `index.html` 的首頁連結改為正式網址 `./`（皮紋採集系統頁為 `../../`），避免搜尋引擎發現會重新導向的網址。
- **皮紋採集系統連結修正**（`projects.html`、`projects.js`）：將 `software/fp/index.html` 改為正式網址 `software/fp/`。
- **Sitemap 更新**（`sitemap.xml`）：將所有頁面之 `<lastmod>` 更新為 `2026-12-10`。

---

## [Update] - 2026-12-08
### 技能樹全面升級：新增 AI Agent、Claude Code、Codex、AI 技能開發與本地模型架設調校應用
- **首頁核心能力與 SEO 同步升級**（`index.html`）：
  - 於「關於我」個人簡介與亮點區塊新增 **「🤖 AI Agent 工程・Claude Code / Codex・AI 技能開發與本地模型應用」** 專屬亮點，強調 AI-Native 開發範式、專案級自動化編程、客製化 Agent Skills 封裝以及本地端大型語言模型（Local LLM）架設、調校與私有化應用能力。
  - 更新個人名片卡（Speaker Card）核心領域標籤、網頁 Title、Meta Description、Keywords 與 JSON-LD `knowsAbout` 結構化資料。
  - 經歷入口摘要同步升級為「六大專長與歷年經歷摘要」。
- **歷年經歷頁專長區塊擴充為「六大核心專長領域」**（`experience.html` & `style.css`）：
  - 新增 **「AI Agent 工程・AI 技能開發與本地模型應用」** 特色專長卡片（`domain-card-featured`），完整呈現 `AI Agent`、`Claude Code`、`Codex`、`AI 技能開發 (Agent Skills)`、`本地模型架設 (Local LLM)`、`模型調校與私有化應用` 與 `AI 自動化工作流` 實力。
  - 調整 `.domain-card:last-child:nth-child(odd)` 規則，讓 6 張卡片在桌面版自動呈現對稱美觀的 2×3 雙欄網格。

---

## [Update] - 2026-11-23
### 全面深化 SEO 架構與社群標籤優化
- **社群與分享標籤完整化**（全站 5 個 HTML 頁面）：
  - 補齊全站 `twitter:card`、`twitter:title`、`twitter:description`、`twitter:image` 與 `og:image:alt` 標籤，確保各社群平台轉貼能生成高質感預覽卡片。
  - 加入 `<meta name="theme-color" content="#1e3a8a">`，提升行動裝置與瀏覽器 UI 沉浸感。
  - 加入 Google Fonts 之 `preconnect` 預先連線設定，加速字體載入效能與降低 LCP 延遲。
- **結構化資料強化**（`software/fp/index.html`）：
  - 導入 `SoftwareApplication` 與 `BreadcrumbList` 之 JSON-LD 結構化資料，提升軟體下載中心之搜尋引擎 Rich Snippet（豐富結果）曝光率。
- **圖片與資源效能優化**（`publications.html`）：
  - 獎狀縮圖加入 `loading="lazy"` 與 `decoding="async"`，優化首屏算繪與 Core Web Vitals 體驗。
- **Sitemap 更新**（`sitemap.xml`）：
  - 將所有頁面之 `<lastmod>` 更新為 `2026-11-23`。
- **快取版本號更新**：全站更新為 `style.css?v=20261123155354` 與 `lectures.js?v=20261123155354`。

---

## [Update] - 2026-11-20
### 更新 Google Tag Manager (GTM) 容器 ID 為 GTM-N45F698S
- **分析與追蹤代碼容器更新**（全站 5 個 HTML 頁面）：
  - 將 `index.html`、`projects.html`、`experience.html`、`publications.html` 及 `software/fp/index.html` 的 GTM 容器 ID 從 `GTM-WVZ2XX22` 替換為新容器 `GTM-N45F698S`。
- **快取版本號更新**：全站更新為 `style.css?v=20261120094444` 與 `lectures.js?v=20261120094444`。

---

## [Update] - 2026-11-20
### 全站導入 Google Tag Manager (GTM) 追蹤代碼
- **分析與追蹤代碼佈署**（全站 5 個 HTML 頁面）：
  - 於 `index.html`、`projects.html`、`experience.html`、`publications.html` 及 `software/fp/index.html` 的 `<head>` 頂部加入 Google Tag Manager（ID: `GTM-WVZ2XX22`）與 `dataLayer` / `gtag` 初始化腳本。
  - 完善全站造訪分析、事件追蹤與成效量測架構。
- **快取版本號更新**：全站更新為 `style.css?v=20261120083531` 與 `lectures.js?v=20261120083531`。

---

## [Update] - 2026-11-19
### 五大核心專長領域排版調整為「雙欄・雙欄・單欄（2+2+1）」
- **專長網格佈局重構**（`style.css`）：
  - `.domain-cards-grid` 改為雙欄響應式網格（`grid-template-columns: repeat(2, 1fr)`）。
  - 前面四個專長卡片（PHP/Laravel、智慧物聯網、Node-RED、雲端主機與系統架構）各佔 50% 寬度（每列 2 個）。
  - 第五個專長「職場斜槓・創業者思維・品牌經營」設定 `grid-column: 1 / -1`，自動橫跨完整 100% 單欄，形成極具視覺層次感的「雙欄 ➔ 雙欄 ➔ 單欄」優雅排版。
  - 行動裝置（≤ 768px）自動適應單欄垂直流暢堆疊。
- **快取版本號更新**：全站更新為 `style.css?v=20261119103416` 與 `lectures.js?v=20261119103416`。

---

## [Update] - 2026-11-19
### 新增「工業技術研究院 生技高階人才培訓與就業計畫 (2015)」
- **計畫參與區塊擴充**（`publications.html`）：
  - 於「計畫參與（Research & Development Projects）」區塊新增工研院培訓與研發計畫：
    * **年度**：`2015`
    * **機構**：工業技術研究院（ITRI 工研院）
    * **計畫名稱**：**生技高階人才培訓與就業計畫**
    * **成員**：楊皓程 (Hao-Cheng Yang)
    * **標籤樣式**：`工研院計畫`（`.badge-project`）
  - 同步更新頁面 SEO Meta Description 與 Keywords。
- **快取版本號更新**：全站更新為 `style.css?v=20261119102604` 與 `lectures.js?v=20261119102604`。

---

## [Update] - 2026-11-19
### 新增「2003 全國高中職網頁設計大賽」入圍榮譽
- **榮譽與獲獎區塊擴充**（`publications.html`）：
  - 於「榮譽與獲獎（Honors & Awards）」區塊新增早期技術競賽獲獎紀錄：
    * **年度**：`2003`
    * **主辦機構**：教育部、大葉大學
    * **競賽名稱**：**全國高中職網頁設計大賽**
    * **獎項名次**：「入圍」
    * **成員**：楊皓程 等
    * **標籤樣式**：`競賽入圍`（`.badge-award`）
  - 同步更新頁面 SEO Meta Description 與 Keywords。
- **首頁數據指標同步**（`index.html`）：
  - 核心指標卡更新為「6 篇國際論文・1 專利・4 榮譽・50+ 場經歷」。
- **快取版本號更新**：全站更新為 `style.css?v=20261119102508` 與 `lectures.js?v=20261119102508`。

---

## [Update] - 2026-11-19
### 新增國科會專題研究計畫至「論文與專利」頁面
- **計畫參與區塊擴充**（`publications.html`）：
  - 於「計畫參與（Research & Development Projects）」區塊新增國科會專題研究計畫紀錄：
    * **年度**：`2009`（民國 98 年度）
    * **機構/計畫**：行政院國家科學委員會（國科會）98年度專題研究計畫
    * **計畫名稱**：**具遠端控制功能之電子門鎖系統**
    * **計畫編號**：`98-2815-C-468-004-E`
    * **成員與發表**：楊皓程 (Hao-Cheng Yang)
    * **標籤樣式**：`國科會計畫`（`.badge-project`）
  - 更新 SEO Meta Description 與 Keywords，納入「國科會專題計畫」、「具遠端控制功能之電子門鎖系統」。
- **快取版本號更新**：全站更新為 `style.css?v=20261119102259` 與 `lectures.js?v=20261119102259`。

---

## [Update] - 2026-11-19
### 優化經歷頁面文字與預設篩選分類
- **經歷頁面檢索標題與文案去數字化**（`experience.html`）：
  - 將「快速檢索歷年 49 場次紀錄」修改為「快速檢索歷年經歷紀錄」，移除固定的 49 場次數字。
  - 調整頁面 Hero 標題與說明文字，保持典雅簡潔。
  - 將五大專長分類卡片按鈕上的特定場次數字移除，改為標準按鈕文案（如「篩選物聯網經歷 ↓」）。
- **預設分類調整與全部經歷後置**（`experience.html` & `lectures.js`）：
  - 分類篩選按鈕順序調整為：**職場／斜槓／品牌 (11)** ➔ **Node-RED 應用 (12)** ➔ **物聯網／專題指導 (15)** ➔ **雲端／系統／Python (11)** ➔ **全部經歷 (49)**。
  - 進入頁面時預設啟用 **「職場／斜槓／品牌」**（`career`），優先向訪客展現最引人入勝的職涯與斜槓分享。
- **快取版本號更新**：全站更新為 `style.css?v=20261119083740` 與 `lectures.js?v=20261119083740`。

---

## [Update] - 2026-11-18
### 首頁歷年經歷標示更新為「50+ 場經歷」
- **首頁經歷相關標示升級**（`index.html`）：
  - Hero 區塊次要按鈕更新為「歷年 50+ 場經歷」。
  - 核心數據指標卡（Key Metrics）更新為「6 篇國際論文・1 專利・3 榮譽・50+ 場經歷」。
  - 關於我亮點卡片更新為「品牌數位行銷、資訊顧問與大專授課 (50+ 場次)」。
  - 五大專長與經歷總覽入口更新為「EXPERTISE & 50+ RECORDS」與「累計 50+ 場次授課、專題指導與實務經驗分享」，按鈕文案同步更新。
  - Meta Description / Open Graph 標籤文案同步更新。
- **快取版本號更新**：全站更新為 `style.css?v=20261118190022` 與 `lectures.js?v=20261118190022`。

---

## [Update] - 2026-11-18
### 新增逢甲大學 2023 年「斜槓X創業經驗分享」講座經歷（累計 49 場經歷）
- **歷年經歷擴充**（`experience.html` & `lectures.js`）：
  - 於 2023 年時間軸新增逢甲大學專題演講紀錄：
    * **日期**：`2023/11/15`
    * **機構**：逢甲大學
    * **主題**：**斜槓X創業經驗分享**
    * **分類標籤**：`career`（職場／斜槓／品牌・累積 11 場）
    * **關鍵技術/標籤**：逢甲大學、斜槓人生、創業實戰、經驗分享
    * **詳細說明**：受邀至逢甲大學進行專題演講，深入分享跨域工程師的斜槓心法、從零創立品牌的創業實戰經驗與心路歷程。
  - 同步更新靜態預渲染 HTML 與即時篩選統計計數器（全站經歷場次升級至 **49 場**，職場／斜槓類別增至 **11 場**）。
- **首頁數據與摘要同步**（`index.html`）：
  - Hero 按鈕、關鍵指標、專長摘要全面同步為「歷年 49 場經歷」與「職場與品牌 11 場」。
- **快取版本號更新**：全站更新為 `style.css?v=20261118173124` 與 `lectures.js?v=20261118173124`。

---

## [Update] - 2026-11-18
### 將「產學研工程人才實務能力發展基地計畫」歸類至「論文與專利」頁面之「計畫參與」區塊
- **論文與專利頁面結構擴充**（`publications.html` & `style.css`）：
  - 於專利（Patents）後方全新開闢 **「計畫參與 Research & Development Projects」** 專屬區塊（`#rd-projects`）。
  - 收錄 2022 年經濟部工業局大型產學研合作研發成果：
    * **計畫名稱**：經濟部工業局「產學研工程人才實務能力發展基地計畫」
    * **研發題目**：**以雲端電功率插座為基礎之AIoT自適應恆溫控制系統**
    * **成員與發表**：楊皓程 (Hao-Cheng Yang)
  - 新增專用標籤樣式 `.badge-project`（靛藍色系，襯托工程實務與產學研計畫質感）。
  - 更新 Title、SEO Meta Description 與 Keywords，納入「計畫參與」與「產學研工程人才實務能力發展基地計畫」。
- **歷年授課與演講經歷頁面還原**（`experience.html` & `lectures.js`）：
  - 將該計畫從授課／演講時間軸移出，純化經歷頁面為大專院校授課、專題指導與斜槓經驗分享（歷年演講與授課完整收錄 **48 場**）。
  - 同步更新各篩選類別計數與靜態 DOM（全部 48 場、智慧物聯網 15 場）。
- **首頁數據與摘要同步**（`index.html`）：
  - 更新 Hero 經歷按鈕、關鍵指標、經歷摘要與五大專長統計為 48 場授課經歷。
- **快取版本號更新**：全站更新為 `style.css?v=20261118171205` 與 `lectures.js?v=20261118171205`。

---

## [Update] - 2026-11-18
### 新增優雅原生效能圖片燈箱（Lightbox）效果
- **輕量化高質感燈箱功能**（`lectures.js` & `style.css`）：
  - 為榮譽獲獎獎狀與全站圖片支援原生效能燈箱（無需載入肥大外部套件）。
  - 具備半透明毛玻璃背景（`backdrop-filter: blur(8px)`）、滑順淡入放大動畫、ESC 快捷鍵關閉、點擊背景遮罩關閉及獨立關閉按鈕。
  - 點擊 [publications.html](publications.html) 上的教育部獎狀或亞洲大學獎狀縮圖，即可立即於頁面中央無縫彈出高畫質燈箱大圖與標題說明，大幅提升瀏覽體驗。
- **快取版本號更新**：全站更新為 `style.css?v=20261118164616` 與 `lectures.js?v=20261118164616`。

---

## [Update] - 2026-11-18
### 新增「教育部顧問室 TA 教案績優團隊獎」與亞洲大學「林創辦紀念獎」實績
- **論文與專利頁面榮譽獲獎清單擴充**（`publications.html`）：
  - 將「競賽獲獎」升級為「**榮譽與獲獎・Honors & Awards**」，完整收錄三大代表性榮譽：
    1. **2012**：**教育部顧問室**「強化臺灣特色之人文藝術及社會科學基礎應用人才培育計畫」之「TA 教案績優團隊」甄選競賽「**績優團隊獎**」（〈媽祖宮的籤詩〉教案，臺顧計特(四)字第 101080 號，2012/07/21）。
    2. **2010**：**教育部 2010 大學校院嵌入式系統(ES)設計競賽** 創意應用組「**佳作**」（具遠端控制功能之電子門鎖系統，台顧字第 0990107809 號，2010/07/06）。
    3. **2010**：**亞洲大學** 資訊工程學系學士班 98 學年度畢業班「**林創辦紀念獎**」（亞洲畢獎字第 09800009 號，校長張紘炬頒發，2010/06/12）。
  - **適當縮圖與高畫質圖片處理**：
    - `award_2012_moe_ta.jpg`（~93 KB）與卡片縮圖 `award_2012_moe_ta_thumb.jpg`（~16 KB）。
    - `award_2010_lin_memorial.jpg`（~75 KB）與卡片縮圖 `award_2010_lin_memorial_thumb.jpg`（~14 KB）。
    - 均提供點擊開啟清晰原檔功能。
- **快取版本號更新**：`style.css?v=20261118164246`。

---

## [Update] - 2026-11-18
### 新增「教育部 2010 大學校院嵌入式系統(ES)設計競賽」獲獎實績與獎狀圖片
- **論文與專利頁面升級收錄獲獎專區**（`publications.html`）：
  - 新增「**競賽獲獎・Honors & Awards**」專區，收錄：
    - **作品名稱**：具遠端控制功能之電子門鎖系統 (The Electronic Door-Lock System)
    - **競賽名稱**：教育部 2010 大學校院嵌入式系統(ES)設計競賽（2010 Embedded System Design Contest）創意應用組「佳作」
    - **作者群**：梁議中、楊皓程、姚柏齡（亞洲大學資訊工程學系）
    - **發文字號**：教育部台顧字第 0990107809 號（2010/07/06）
  - **圖片輕量化與縮圖呈現**：將獎狀經過高品質壓縮為輕量檢視圖（`images/award_2010_embedded_system.jpg`，約 95KB）與精巧預覽縮圖（`award_2010_embedded_system_thumb.jpg`，約 14KB），兼顧清晰度與極致載入速度，並支援點擊檢視。
- **首頁亮點卡片同步**（`index.html`）：更新為「國際期刊論文 (SCI / EI)、專利與教育部獲獎」。
- **樣式與快取更新**：`style.css` 新增 `.badge-award`、`.award-card` 等樣式，全站版本號更新為 `?v=20261118163941`。

---

## [Update] - 2026-11-18
### 更新 Pureten 專案亮點與個人軟硬體全棧整合職能
- **Pureten 專案實績與職能描述深化**（`projects.html` & `projects.js` & `index.html`）：
  - 詳實補充 **Pureten 智慧水表專案**中，由作者**全自主一手包辦「電路原理圖設計」、「PCB Layout 洗板佈線」、「實體硬體打樣焊接與成品製作」，一路貫通至微控制器韌體開發、斷線續傳、流量脈衝計量，再到後端 PHP / Laravel 雲端多據點監控營運管理系統**之軟硬體一條龍自主研發與跨國商業落地過程。
  - 將專案副標升級為「`軟硬體整合・跨國智慧水務`」，技術標籤同步擴增「硬體電路設計、PCB Layout、實體成品製作、微控制器韌體、跨國多據點雲端架構」。
- **個人核心專長與職能領域擴充**（`index.html` & `experience.html`）：
  - 首頁核心領域更新為「`PHP & Laravel / IoT 物聯網軟硬體整合 / 電路設計與 Layout / Node-RED / 品牌行銷`」。
  - 歷年經歷頁面專長卡片更新為「`智慧物聯網 (AIoT)・電路設計與軟硬整合`」，彰顯軟體兼備硬體獨立研發的稀有核心競爭力。
- **快取版本戳記更新**：`style.css?v=20261118163435`。

---

## [Update] - 2026-11-18
### 集中管理字體與樣式引用（移除各頁肥大內嵌，統一由 style.css 載入）
- **外掛字體集中化**：
  - 將各頁 HTML 中重複的 Google Fonts `<link>` 與 `<link rel="preconnect">` 標籤全數抽除。
  - 統一於 `style.css` 開頭以 `@import url('...')` 集中引入 `Urbanist` 與 `Noto Sans TC`，讓 HTML 結構維持極簡乾淨。
- **軟體專頁樣式整併**：
  - 將原本暫存在 `software/fp/index.html` 內超過 210 行的肥大 `<style>` 區塊全數抽出並整併至全站共用的 `style.css`，實現真正的關注點分離（Separation of Concerns）與樣式共用。
- **更新快取時間戳記**：`style.css?v=20261118161928`。

---

## [Update] - 2026-11-18
### 大幅瘦身全站標題字重（由 600 下調至 400 Regular / 500 Medium）
- **標題顯著瘦身與透氣排版優化**（`style.css`）：
  - 將全站標題類別（`h1` ~ `h6`、`.hero-title`、`.page-hero-title`、`.section-title`、`.project-name`）字重由原本偏重的 `600` 大幅調降為標準輕盈的 **`400 (Regular)`**。
  - 將次級卡片標題（`.domain-title`、`.pub-category-header h3`、`.lecture-title`）由 `600` 調降為 **`500 (Medium)`**。
  - 將字距（`letter-spacing`）由原本緊貼的負字距微調擴展至 `0.01em`，呈現細緻修長的高級現代極簡美學。
- **更新全站快取版本號**：`style.css?v=20261118161613`。

---

## [Update] - 2026-11-18
### 全站字體瘦身（引入 Urbanist 現代幾何無襯線）、標題字重輕量化與徹底防快取配置
- **視覺字體全面升級與瘦身（告別笨重粗黑感）**：
  - 引入 Google Fonts 現代修長幾何無襯線字體 **`Urbanist`**（300, 400, 500, 600）搭配輕量細緻的 **`Noto Sans TC`**（300, 400, 500, 600）。
  - **標題字重全面調降**：將全站 H1、H2、H3、Hero Title、Section Title、專案卡片名稱等由原本粗重的 `800/700` 全面調降為細緻輕盈的 `600/500`（Medium），大幅改善視覺壓迫感與笨重感，呈現如同 Apple/科技新創般的洗鍊呼吸空間。
- **徹底解決快取問題（No-Cache 機制）**：
  - 於全站所有 HTML 頁面（`index.html`、`projects.html`、`publications.html`、`experience.html`、`software/fp/index.html`）的 `<head>` 區塊標準配置防快取標籤：
    - `<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />`
    - `<meta http-equiv="Pragma" content="no-cache" />`
    - `<meta http-equiv="Expires" content="0" />`
  - 全站 CSS 與 JavaScript（`style.css`、`projects.js`、`lectures.js`）全面追加最新版本號戳記（`?v=20261118161125`），確保使用者重新整理立即載入最新設計。

---

## [Update] - 2026-11-18
### 代表專案篩選順序調整（IoT 平台置首並設為預設）
- **代表專案頁面分類標籤調整**（`projects.html` & `projects.js`）：
  - 將「**IoT平台**」移至分類選單最前面，並設為**預設選取狀態**（載入時優先呈現 CUMI IoT 平台與 Pureten 智慧水表平台）。
  - 將「**全部專案**」移至分類選單最後面。
  - 目前標籤排列順序：
    1. **IoT平台**（預設選取，2 個）
    2. **企業系統維護**（1 個）
    3. **品牌形象網站**（2 個）
    4. **軟體開發**（2 個）
    5. **全部專案**（7 個）
- **更新 CSS 版本時間戳記**：全站更新為 `?v=20261118160225`。

---

## [Update] - 2026-11-18
### 代表專案結構優化（四大領域分類、搜尋與單欄直列呈現）與 CSS 快取控制
- **代表專案頁面呈現與檢索升級**（`projects.html` & `projects.js`）：
  - 將原本多欄（一行三個/多欄並排）改為**單欄直列呈現（一行呈現一個專案，`max-width: 960px`）**，大幅縮小視覺壓迫感與瀏覽長度。
  - 導入比照歷年經歷頁面之**即時搜尋與分類篩選器**（`projects.js`）：
    1. **全部專案**（7 個）
    2. **企業系統維護**（日月知識）
    3. **IoT平台**（CUMI IoT 平台、Pureten 智慧水表平台）
    4. **品牌形象網站**（中華文化經貿生技交流協會、菜脯埕）
    5. **軟體開發**（精首先天智能皮紋採集系統、Gmail Notes 瀏覽器外掛）
  - 支援關鍵字即時檢索（名稱、目標客群、技術標籤與內文）、即時統計 Pill 徽章與查無結果友善提示。
- **全站 CSS 引用快取控制（Cache Busting）**：
  - 於全站所有 HTML 頁面（`index.html`、`projects.html`、`publications.html`、`experience.html`、`software/fp/index.html`）之 `style.css` 引用路徑後方加入版本時間戳記（`?v=20261118155749`），避免瀏覽器快取舊樣式。
- **樣式表擴充**（`style.css`）：
  - 新增 `.projects-single-row-grid` 與 `.project-single-row-card` 單列排版規則。

---

## [Update] - 2026-11-18
### 新增精首先天智能皮紋採集系統 (Dermatoglyphics) 與網頁排版優化
- **新增專用軟體資源頁面與排版現代化**（`software/fp/index.html`）：
  - 將舊版簡易 HTML 與 PHP timestamp 標籤全面重構為全站統一之現代化設計系統（Navy / Blue 主視覺與 RWD 響應式佈局）。
  - 加入「官方程式與驅動下載」區塊：提供 **Dermatoglyphics Ver. 1.20 主程式安裝檔**（EXE）與 **Startek FM220U 指紋機驅動程式**（ZIP）卡片式一鍵下載。
  - 導入全套 HTML5 內嵌式「全套影音安裝與操作指引」清單：
    1. `p0.mp4`：FM220U 指紋機驅動程式 安裝教學
    2. `p1.mp4`：Dermatoglyphics皮紋採集系統 安裝/移除教學
    3. `p2.mp4`：Dermatoglyphics皮紋採集系統 設定/用戶教學
    4. `p3.mp4`：Dermatoglyphics皮紋採集系統 採集教學
    5. `p4.mp4`：Dermatoglyphics皮紋採集系統 Windows 11 惡意應用程式阻擋解決方法
  - 增設 Windows 11 SmartScreen 安全提示卡與新分頁全螢幕播放按鈕，大幅優化使用者操作體驗。
- **代表專案頁面更新**（`projects.html`）：
  - 於代表專案展示網格中新增「精首先天智能皮紋採集系統」專案卡片，詳列系統特點、光學硬體驅動整合與技術標籤，並連結至 `software/fp/index.html`。
  - 更新 Meta 標題、說明與 Schema.org JSON-LD 結構化資料清單。
- **首頁專案摘要更新**（`index.html`）：
  - 於「代表專案」精選區塊加入「皮紋採集系統」卡片與快速跳轉連結。
  - 更新 Person JSON-LD 中的 `knowsAbout` 與 `sameAs` 關聯。
- **全站樣式與 SEO 索引支援**：
  - `style.css`：新增 `.badge-desktop` 桌面軟體專屬標籤色彩樣式。
  - `sitemap.xml`：新增 `https://hc.csv.tw/software/fp/` 索引項目。
  - `README.md`：補充軟體專頁目錄路徑說明。

---

## [Init] - 2026-11-18
### 初始版本建置（Orphan Branch 初始化基準）
- **品牌識別與視覺**：
  - 導入極簡科技感 `HC` 雙色動態光軌與物聯網節點 Logo（`logo.svg`、`favicon.svg`）。
  - 自訂網域設定：`hc.csv.tw`（`CNAME`）。
- **多頁式 SEO 架構拆頁**：
  - `index.html`（首頁總覽）：個人核心技術摘要（擅長 PHP 專案、精通 Laravel、熟悉物聯網 IoT 完整架構開發）、6 個代表專案精簡卡片、學術論文與專利摘要卡、五大專長與 48 場經歷摘要卡、LINE 與 Email 聯絡管道。
  - `projects.html`（成功代表專案）：完整收錄 6 個代表專案架構與實績：
    1. **CUMI IoT 平台**（學校與公家機關專用）：`https://iot.cumi.co/`
    2. **Pureten 智慧水表平台**（菲律賓加水站體系）：`https://pureten.co/`
    3. **Gmail Notes**（瀏覽器擴充插件）：`https://gmail-notes.csv.tw/`
    4. **菜脯埕**（行銷家裡的農產品、故事性品牌經營案例）：`https://tshaipoo.com/`
    5. **中華文化經貿生技交流協會**（網站作品、形象行銷案例）：`https://cctbda.com/`
    6. **日月知識**（網站設計、系統開發維護、資訊顧問）：`https://aak.com.tw/`
  - `publications.html`（論文與專利）：收錄 ORCID（`0000-0003-0505-0499`）、3 篇國際期刊論文（SCI / EI / SSRN）、3 篇國際研討會論文（IEEE ICSSE / IEEE IS3C / ISC）與 1 項中華民國新型專利（`M594232` 省電觸發式發報裝置）。
  - `experience.html`（歷年經歷）：完整收錄五大核心專長領域與 2016–2024 共 48 場大專院校授課、專題指導與講座分享靜態時間軸。
  - `sitemap.xml` & `robots.txt`：完整搜尋引擎索引配置與 Schema.org JSON-LD 結構化資料。
