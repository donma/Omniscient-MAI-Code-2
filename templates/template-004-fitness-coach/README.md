# 動勢 FORCEFORM｜Fitness Coach

T004 Fitness Coach 的獨立設計規格。目前只交付 metadata、Prompt、設計簡報、README 與素材來源規劃；完成規劃驗收前不進入 HTML／CSS／JS 施工。本套以深色高對比、Split Trust、動態力量與可解釋的成果評估建立教練信任。

## 適合對象

- 一對一健身教練、私人教練工作室
- 肌力、功能性體能與運動表現團隊
- 線上教練與遠端課表追蹤
- 強調基準評估、訓練週期與長期習慣的運動服務

## 版型說明

- 指定版型：Split Trust 專業信任型
- Hero：`split-trust-performance-assessment`
- Navigation：`fixed-bilingual-proof-bar`
- Content Rhythm：`goal-assess-train-measure-progress`
- 配色：炭黑、競速紅橙、力量白、限量檸檬黃綠狀態色
- 繁中主選單：首頁、關於教練、訓練服務、學員成果、訓練筆記、常見問題、預約體驗課、聯絡我們
- 與 T014／T020 醫療信任頁明確區隔：不用白袍、診間、醫療藍、問診病史、症狀評估或療效承諾

## 12 頁固定規劃

| 固定檔案 | 預定內容與獨特節奏 |
|---|---|
| `index.html` | 動作攝影與方法摘要的 Split Trust 首屏，從目標走到成果與預約 |
| `about.html` | 不對稱教練檔案、資格時間線、理念與安全界線 |
| `services.html` | 依增力、體態、耐力、表現、線上與雙人目標選擇路線 |
| `service-detail.html` | 12 週肌力與動作基礎：週期、課表、評估與調整規則 |
| `portfolio.html` | 學員進步檔案，以基準／後測／期間／限制比較 |
| `reviews.html` | 授權回饋、訓練脈絡與合作體驗，不使用虛構星級 |
| `faq.html` | 新手、安排、線上、評估與安全界線分類 Accordion |
| `booking.html` | 目標、經驗、實體／線上與時段選擇；前端假送出 |
| `process.html` | 溝通、評估、計畫、訓練、調整、複測六段分鏡 |
| `blog.html` | 當期主題、次題圖像帶與可篩選訓練文章索引 |
| `blog-detail.html` | 「新手為什麼需要先測」完整長文與錯誤示範 |
| `contact.html` | 工作室動線、交通、時段、線上地區與分流聯絡 |

此 12 頁為固定清單，不可增減。每頁必須有不同開場比例、資料密度、圖文節奏與主要版型。

## 如何修改品牌與教練資料

施工後統一搜尋 `動勢`、`FORCEFORM`、`forceform.example`。更新教練姓名、Logo、證照與資歷時必須同步調整 `alt`、Header、Footer、Schema 與 OG；資格編號與核驗網址不可在未確認前顯示。

## 如何替換圖片與成果

1. 將教練／場館自有或確認授權素材放入 `assets/img/`。
2. 搜尋所有外部 `src`／`srcset` 並更新為可維護路徑。
3. 補齊 `alt`、`width`、`height`、來源、授權與人物同意紀錄。
4. 成果照加註真實／示意、期間、光線／拍攝條件與個體差異。
5. 示意數據要清楚標示，禁止將範例變成保證成效。
6. 未成年人、病史、醫療資訊與可辨識身體標記不納入展示素材。
7. 同步更新 `assets/img/image-sources.md`。

## 修改聯絡、社群與地圖

Line、Instagram、電話與 Email 使用客戶核准連結。地址與場館開放時段更新後，需在手機與桌機實測。Google Map 僅保留正式施工前的抽象替換點，不嵌入未核准地點。

## SEO 與結構化資料

每頁獨立 title、description、Canonical 與 OG；首頁規劃 Organization／ProfessionalService Schema，文章頁規劃 Article Schema。所有服務範圍、地區、資格與成果均須可驗證，禁止保證減重、治療、醫療療效或誇大排名宣稱。

## CTA 與表單

主 CTA 為「預約體驗課」，次 CTA 依內容導向訓練方案、學員進步、流程或文章。`booking.html` 與 `contact.html` 規劃為前端假送出，不傳送、不儲存資訊；正式串接前另做隱私、資安、保存與權限評估。

## ZIP 尚未打包

`hasZip` 為 `false`，目前不連結或宣稱存在 ZIP、預覽圖或 HTML。待固定 12 頁與素材完成驗收後，才可另行打包。

## 生成資訊

- Model：MAI Code 2
- Date：2026-12-02
- Operator：AI-assisted static template generation
- Phase：Planning only（未建立 HTML／CSS／JS）

正式施工前須人工核對圖片授權、肖像同意、資格、成果真實性、安全界線、聯絡方式、SEO 與隱私文案。
