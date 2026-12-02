# 曜馳 MOTOR ATLAS｜Premium Car Catalog

T008 是精品車商、車款展示中心與高階汽車銷售的獨立 12 頁規劃。視覺以曜石黑、冷銀、金屬白與局部煞車紅建立速度與精密感，內容採 Product Catalog 商品目錄型，核心是車款分類、規格、比較及預約試駕。

**本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。**

## 定位

- 風格：黑銀金屬、低角度車影、工程式線條與速度節拍
- 首頁：旗艦車款與使用需求快查，直接進入找車任務
- 導覽：固定繁中選單、當前車系狀態與預約試駕
- 資訊：型號／年式／動力／規格／配備／限制／資料來源
- 轉換：查看車款 → 比較 → 閱讀完整規格 → 預約試駕

## 固定 12 頁

`index.html`、`about.html`、`services.html`、`service-detail.html`、`portfolio.html`、`reviews.html`、`faq.html`、`booking.html`、`process.html`、`blog.html`、`blog-detail.html`、`contact.html`。

每頁具有不同節奏：旗艦入口、品牌與授權、車款目錄、技術詳情、比較矩陣、車主訪談、查詢問答、試駕表單、交車流程、專欄索引、技術長文與門市分流。

## 文件

- `template.json`：站點 metadata 與固定頁清單
- `tags.json`：產業、色彩、功能與分類標籤
- `prompt.md`：18 節完整設計規劃 Prompt
- `design-brief.md`：獨立設計簡報與驗收界線
- `assets/img/image-sources.md`：素材政策、來源欄位與審核表

## 與相似樣板的差異

- 對 T017 Organic Grocery：同為商品目錄，但 T008 比對車型年式、動力、規格、配備與試駕；不使用淺綠有機、產地履歷、食材保存或購物籃語彙。
- 對 T003 Fashion Boutique：T008 以車款資料與比較矩陣驅動選擇，不採季節 Lookbook、人體輪廓、造型故事或預約試穿。
- 規格、價格、續航、性能與供應資料必須附來源、條件與更新日期，不得虛構或以形容詞取代數據。

## 邊界與後續

本目錄僅包含規劃與 metadata；未建立 HTML、CSS、JavaScript、generator、預覽圖或 ZIP。表單只規劃前端假送出，不傳送、不儲存、不追蹤訪客資料。正式施工前須核准品牌、型號、年式、照片授權、規格來源、經銷資格與門市資訊，再逐頁實作並進行效能、SEO、RWD、車款資料與無障礙驗收。
