# 柔域 RE:SKIN｜Beauty Studio

淺色奶茶、柔光人像與膚況對話 Split Layout 的美容工作室完整 12 頁網站。

## 適合產業

- 美容工作室、肌膚管理、護膚療程
- 預約制個人照護品牌
- 需建立高信任與低壓力預約流程的美業

## 12 頁

`index.html`、`about.html`、`services.html`、`service-detail.html`、`portfolio.html`、`reviews.html`、`faq.html`、`booking.html`、`process.html`、`blog.html`、`blog-detail.html`、`contact.html`。

## 獨立版型

- Hero：膚況諮詢式左右分割
- Navigation：暖白透明頂欄＋手機右側漢堡
- Content rhythm：觀察 → 說明 → 照顧 → 回家 → 預約
- 子頁：理念宣言、狀態導向索引、單一療程、照護紀錄、故事回饋、分類 FAQ、預約分流、五段流程、雜誌文章與工作室聯絡

## 修改品牌與聯絡方式

搜尋 `柔域 RE:SKIN`、`hello@reskin.example`、電話、示意地址與 `https://example.com/reskin/`，替換為真實品牌資料。Line／IG 可在 Footer 新增官方連結。

## 替換圖片

圖片目前來自 Unsplash，清單與 HTTP 200 檢查位於 `assets/img/image-sources.md`。正式交付請替換為品牌自攝或授權素材，並同步修改 alt、人物同意與商業授權紀錄。

## 修改 Google Map

`contact.html` 使用 CSS 示意地圖。正式上線可替換為經確認的 Google Maps 連結或 iframe，並填入真實地址、無障礙標籤與隱私說明。

## 修改 SEO

每頁皆含 title、description、canonical、OG 與單一 H1；首頁含 BeautySalon Schema，文章頁含 Article Schema。正式上線請替換網域、品牌、電話與 Open Graph 圖片網址。

## 修改表單

`booking.html` 與 `contact.html` 透過 `data-demo-form` 假送出，不會傳送或儲存資料。正式上線需串接合規預約服務，特別注意膚況資料、個資、保存期限與刪除政策。

## ZIP

`hasZip=false`，目前未建立不存在的下載連結。驗收後可手動將本資料夾打包至 `downloads/`。

## 生成與驗收

- Model：MAI Code 2
- Date：2026-12-02
- 12/12 頁單一 H1
- 12/12 頁 SEO 完整、圖片 alt 完整
- Edge 1440/390 無水平溢出與 JavaScript 錯誤
- 手機選單、FAQ、用途選擇與表單假送出通過
- 22/22 圖片 URL HTTP 200

正式交付前，所有美容內容仍需由適格人員審核，且不可作醫療診斷或療效保證。
