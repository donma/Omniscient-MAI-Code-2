# 夜幕 NIGHTFALL｜Luxury Bar

黑金低光源、以訂位為轉換的餐酒館完整 12 頁網站。此作品將品牌氣氛、季節酒單、空間紀錄、活動、評價與預約流程放在同一套穩定視覺語言中。

## 適合產業

- 酒吧、餐酒館、飯店酒廊
- 爵士／黑膠現場與小型夜間活動
- 強調調酒、氛圍與預約的餐飲品牌

## 版型說明

- 指定版型：大圖沉浸式 Hero
- Hero：低光源空間全螢幕攝影
- Navigation：透明編輯式頂部導覽＋手機右側漢堡
- Content rhythm：品牌故事 → 酒單 → 單杯 → 空間 → 活動 → 預約
- 配色：近黑、霧白、舊金、酒紅
- 子頁各自有年代軸、側索引酒單、風味研究、Masonry、引文牆、FAQ、時間軸與文章閱讀等不同排列

## 12 頁檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 沉浸式首頁與品牌概要 |
| `about.html` | 品牌年代、經營原則、團隊 |
| `services.html` | 經典、當季、無酒精與深夜小食酒單 |
| `service-detail.html` | 招牌「第七個小時」風味研究 |
| `portfolio.html` | 空間、調酒、現場音樂攝影牆 |
| `reviews.html` | 示意顧客評價與體驗指標 |
| `faq.html` | 預約、服務、空間交通 Accordion |
| `booking.html` | 時段選擇與假送出預約表單 |
| `process.html` | 六段服務與入席流程 |
| `blog.html` | 酒單記事索引與封面故事 |
| `blog-detail.html` | 完整長文、目次、作者與 Article Schema |
| `contact.html` | 地圖示意、地址、營業時間與聯絡表單 |

## 如何修改品牌名稱

搜尋 `夜幕`、`NIGHTFALL`、`nightfall.example`，替換為客戶品牌。品牌 Logo 集中在每頁 `.wordmark` 結構中；如要改成圖檔，可替換 `.wordmark-seal` 的文字為 `img`。

## 如何替換圖片

1. 在 `assets/img/` 放入客戶圖片。
2. 搜尋 `https://images.unsplash.com/`。
3. 將對應的 `src` 改為本地路徑。
4. 同步修改每張圖的 `alt`、`width`、`height`。
5. 檢查 `assets/img/image-sources.md`，移除不再使用的來源紀錄。

正式交付前不可直接使用示意圖作為客戶品牌攝影；請確認授權、商標與肖像權。

## 修改 Line / IG / 電話

電話集中於 `<a href="tel:...">`，Email 使用 `mailto:`。此設計示意目前未放真實 Instagram 與 Line 連結；可在 Footer 新增客戶官方帳號，並確認網址可直接開啟。

## 修改 Google Map

`contact.html` 目前是可修改的抽象地圖示意。正式上線時：

1. 取得客戶官方 Google Maps 分享網址。
2. 替換 `.contact-map > a` 的 `href`。
3. 如改用 iframe，須同步更新地址、無障礙標籤與 RWD 比例。

## 修改 SEO title / description

每個 HTML 的 `<head>` 已包含 `title`、`meta description`、canonical、Open Graph title／description／image。正式上線請替換 `https://example.com/` 網域，更新品牌關鍵字並驗證各頁唯一性。

`index.html` 有 BarOrPub Schema；`blog-detail.html` 有 Article Schema。

## 修改 CTA

主要 CTA 位於 Header、Hero 底條、頁尾與各頁底部 `預約一席` 文字。統一搜尋 `/booking.html` 修改目標頁；如客戶使用外部訂位系統，請改為該平台網址。

## 表單說明

`booking.html`、`contact.html`、`blog.html` 使用前端假送出。資料不會傳送、儲存或收集；正式上線時需另外串接表單服務、隱私政策與資料保護流程。

## ZIP 尚未打包

`hasZip` 為 `false`，不提供不存在的 ZIP 連結。完成驗收與授權檢查後，再手動打包整個 `template-001-luxury-bar` 資料夾至 `downloads/`。

## 生成資訊

本樣板由以下模型輔助產生：

- Model: MAI Code 2
- Date: 2026-12-02
- Operator: AI-assisted static template generation

正式交付前仍需人工檢查圖片授權、品牌資料、文案、連結、表單與 SEO。
