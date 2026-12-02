# 青畝記事・在地農場｜T021

固定 12 頁、繁體中文、綠色 Storytelling 長卷軸農場網站。敘事順序為「土地 → 季節 → 人手 → 收成 → 參觀」，讓訪客先理解農耕條件，再進入參觀與聯絡。

## 範圍

- 12 個獨立 HTML 頁面，各有單一 H1、title、description、Canonical、OG。
- 共用 `assets/css/style.css`；桌機、980 px 平板與 640 px 手機斷點。
- 共用 `assets/js/main.js`：手機導覽、閱讀進度、回頂、reveal、Accordion、示意表單。
- 主要驗收：Edge Chromium；視窗 1440 px 與 390 px。
- 表單完全前端示意，不傳送、不儲存、不追蹤個資。

## 12 頁

| 檔案 | 故事責任 |
|---|---|
| `index.html` | 五章式首頁：土地、季節、人手、收成、參觀 |
| `about.html` | 土地緣起與農耕判斷地誌 |
| `services.html` | 當季農事與天候如何改變參訪 |
| `service-detail.html` | 春日單一體驗：從苗床到田畦 |
| `portfolio.html` | 一季人手、雨水與收成紀錄 |
| `reviews.html` | 參訪後問題與示意回聲，明示非真實背書 |
| `faq.html` | 天候、裝備、交通、孩童、無障礙與拍攝問答 |
| `booking.html` | 最少資料的參觀意向，前端示意 |
| `process.html` | 兩小時田野日，含雨天替代節奏 |
| `blog.html` | 依季節問題閱讀，不做商品牆 |
| `blog-detail.html` | 秋日成熟與停止催促的長文 |
| `contact.html` | 參觀、教育、媒體與更正分流 |

## 與 T017 明確區隔

T021 是場域與農事敘事，不是 T017 `template-017-organic-grocery` 的 catalog。禁止貨架、到貨、商品 SKU、購買價格、加選購物車或預留採買語彙。T021 不承諾採收量、供應、天氣或作物型態；轉換只連向參觀、了解季節與聯絡。

## 預覽

- `assets/img/preview-1440.jpg`：Edge 1440 寬首頁預覽
- `assets/img/preview-390.jpg`：Edge 390 寬首頁預覽
- `assets/img/preview.jpg`：中性預覽入口圖
- 可直接以本機 HTTP server 開啟；不要使用 `file://` 驗收字型與 canonical。

## 上線前核實

品牌、真實地址、交通、電話、農場資格、營運時段、耕作方式、參訪安全、人員肖像、引述、圖片授權、價格（如有）、隱私與無障礙條件。所有 Unsplash 圖片均為示意，不能冒充青畝記事真實場域。

## 驗收

- [x] 固定 12 頁，檔名齊全
- [x] 每頁獨立長卷軸節奏
- [x] 繁中導覽與內容
- [x] SEO／OG／單一 H1
- [x] RWD、焦點、reduced motion、手機選單
- [x] 原生表單驗證與不送出提示
- [x] T017 catalog 區隔
- [ ] 正式圖片、品牌與場域資料由業主核定

**本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版骨架。**
