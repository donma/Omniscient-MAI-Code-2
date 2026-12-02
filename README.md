# 全職設計視角｜24 套完整網站設計作品庫

> **本專案所有規劃、設計、程式施工、調整與驗收，皆使用 MAI Code 2 輔助完成。**

「全職設計視角」是一套由 24 個獨立產業網站構成的靜態設計作品庫。每套網站固定包含 12 個 HTML 頁面，總計 288 頁。每套皆有獨立品牌定位、版型語言、色彩策略、內容節奏、Prompt、metadata、README 與預覽圖。

此專案不是只更換顏色、圖片或文案的模板集合，也不是單頁式網站展示。24 套網站皆以獨立多頁結構施工，可直接在瀏覽器開啟、檢視、修改與延伸。

## 開發模型

- Main Generation Model：**MAI Code 2**
- Review / Planning Model：**MAI Code 2**
- Implementation Model：**MAI Code 2**
- Audit / QA Model：**MAI Code 2**
- Generated Date：2026-12-02
- Operator：AI-assisted static website design and generation

本專案為 AI-assisted static website template gallery。正式交付客戶前，仍需人工核對圖片授權、人物／肖像權、品牌資料、價格、地址、聯絡方式、法規、SEO 與所有連結。

## 專案完成規模

- 主展示站：完成
- 樣板數量：24 套
- 深色底：12 套
- 淺色底：12 套
- 每套固定頁面：12 頁
- 總頁面：288 個 HTML 頁面
- Gallery 資料筆數：24
- 可直接預覽：24/24
- Gallery 詳情：24/24
- Prompt 入口：24/24
- ZIP：全部標示「待打包」，不連向不存在檔案

## 24 套網站

| 編號 | 資料夾 | 作品定位 |
|---|---|---|
| T001 | `template-001-luxury-bar` | 黑金餐酒館沉浸式網站 |
| T002 | `template-002-cyber-security` | 資安 Dashboard／Data 信任型網站 |
| T003 | `template-003-fashion-boutique` | 精品服飾 Lookbook Gallery |
| T004 | `template-004-fitness-coach` | 健身教練 Split Trust 網站 |
| T005 | `template-005-film-studio` | 電影工作室 Masonry Portfolio |
| T006 | `template-006-ai-saas` | AI SaaS Bento Grid 產品網站 |
| T007 | `template-007-jazz-club` | 爵士俱樂部影音氛圍網站 |
| T008 | `template-008-premium-car` | 精品車款 Product Catalog |
| T009 | `template-009-night-spa` | 夜間 SPA Fullscreen Visual |
| T010 | `template-010-architecture-dark` | 建築 Case Study Index |
| T011 | `template-011-music-festival` | 多舞台音樂祭 Event Campaign |
| T012 | `template-012-art-gallery` | 左側導覽藝廊 Exhibition 網站 |
| T013 | `template-013-beauty-studio` | 美業 Split Layout 信任型網站 |
| T014 | `template-014-family-clinic` | 家庭診所醫療分流網站 |
| T015 | `template-015-brunch-cafe` | 早午餐 Magazine 週末刊 |
| T016 | `template-016-flower-wedding` | 婚禮花藝 Masonry 作品誌 |
| T017 | `template-017-organic-grocery` | 有機選物 Product Catalog |
| T018 | `template-018-language-school` | 語言學院 Pricing-first 網站 |
| T019 | `template-019-home-decor` | 家居生活 Magazine 期刊網站 |
| T020 | `template-020-pet-clinic` | 寵物診所 Split Trust 網站 |
| T021 | `template-021-local-farm` | 地方農場 Storytelling 長卷軸 |
| T022 | `template-022-bookstore` | 書店 Knowledge Hub 知識中心 |
| T023 | `template-023-coworking-space` | 共享辦公 Bento Grid 空間網站 |
| T024 | `template-024-community-festival` | 地方社區活動 Event Campaign |

## 每套固定 12 頁

```text
index.html
about.html
services.html
service-detail.html
portfolio.html
reviews.html
faq.html
booking.html
process.html
blog.html
blog-detail.html
contact.html
```

所有表單僅為前端展示與假送出，不會真實傳送、追蹤或儲存個資。專案不包含後端、資料庫、會員、購物車、付款、即時庫存或真實預約。

## 技術架構

- HTML5
- CSS3
- 原生 JavaScript
- Bootstrap／Icon CDN：依樣板需求選用
- Google Fonts CDN
- Unsplash 示意圖片與部分自製 CSS／SVG 視覺
- Microsoft Edge 驗證
- 支援 `file://` 直接開啟

禁止或未使用：

- React、Vue、Angular
- npm、Vite、Webpack
- Node build 流程
- 後端資料庫
- 登入、會員、付款或購物車系統

## 如何開啟

### 主展示站

直接開啟根目錄：

```text
index.html
```

主展示站提供：

- 24 套樣板卡片
- 直接預覽網站
- 查看樣板詳情
- 查看／複製 Prompt
- 產業、背景、版型與功能篩選
- 搜尋
- Grid／List 切換
- ZIP 待打包狀態

### 單一樣板

進入任一資料夾後直接開啟：

```text
templates/template-xxx-slug/index.html
```

其餘 11 個子頁可由網站選單或檔案管理器直接開啟。

## 資料夾結構

```text
.
├─ index.html
├─ template-detail.html
├─ README.md
├─ final.report.md
├─ assets/
│  ├─ css/gallery.css
│  ├─ js/gallery.js
│  ├─ js/data.js
│  └─ img/previews/
├─ data/
│  ├─ templates.json
│  ├─ layout-assignment.json
│  ├─ quality-report.md
│  └─ audit report files
├─ templates/
│  ├─ template-001-luxury-bar/
│  ├─ template-002-cyber-security/
│  ├─ ...
│  └─ template-024-community-festival/
└─ downloads/
   └─ .gitkeep
```

## 每套樣板內容

每套樣板原則上包含：

```text
template.json
tags.json
prompt.md
README.md
index.html
about.html
services.html
service-detail.html
portfolio.html
reviews.html
faq.html
booking.html
process.html
blog.html
blog-detail.html
contact.html
assets/
  css/
  js/
  img/
    preview.jpg
    image-sources.md
```

## Prompt 與樣板詳情

每套 Prompt 記錄：

1. 一句話定位
2. 適合／不適合產業
3. 視覺方向
4. 色彩策略
5. 版型策略
6. Hero Pattern
7. Navigation Pattern
8. Content Rhythm
9. 圖片風格與數量
10. 12 頁內容定位
11. SEO 關鍵字
12. CTA 策略
13. RWD 規則
14. 可替換內容
15. 禁止事項
16. 相似樣板差異

在主展示站或 `template-detail.html` 中，可：

- 開啟 Prompt
- 複製 Prompt
- 連到完整 `prompt.md`

## 如何修改樣板

1. 進入 `templates/template-xxx-slug/`
2. 修改 HTML 品牌名稱、文案、地址、電話、Line／IG 與 CTA
3. 修改對應 CSS 的色彩、字體、間距與 RWD
4. 修改 `assets/js/main.js` 內的選單、FAQ、篩選或表單示意互動
5. 替換圖片後更新 `assets/img/image-sources.md`
6. 更新 `template.json`、`tags.json` 與 `README.md`
7. 重新驗證桌機與手機版面

## 更新 Gallery 資料

正式來源：

```text
data/templates.json
```

`file://` 同步來源：

```text
assets/js/data.js
```

修改 `templates.json` 後，必須同步更新 `data.js`，並確認：

- 兩者皆為 24 筆
- `tags` 為陣列
- `demoUrl` 可開啟
- `promptUrl` 可開啟
- `hasZip=false`
- `pageCount=12`

## SEO 與可存取性

每個 HTML 頁面原則包含：

- 獨立 `<title>`
- meta description
- Canonical
- Open Graph title / description / image
- 語意化 HTML5
- 單一首頁 H1
- 圖片 alt
- 清楚 CTA 文字
- 鍵盤可操作選單與互動
- 手機版漢堡選單

實體店家加入適用的 LocalBusiness／Organization／ProfessionalService／Article Schema placeholder 或示意資料。

## 圖片政策

示意圖片主要來自 Unsplash 或自製 CSS／SVG 視覺。正式交付客戶前必須：

- 確認每張圖片可以合法使用
- 移除競品 Logo 與浮水印
- 核對人物、商品、動物、場地與品牌權利
- 記錄來源、用途與限制
- 更新 `assets/img/image-sources.md`
- 以客戶自有或已授權素材替換示意圖片

## 截圖與驗收

- Microsoft Edge
- 桌機：1440 × 2200
- 手機抽查：390 × 1200
- 截圖前等待至少 1000ms
- 每套產生本地與 Gallery 預覽
- 驗證 SEO、單一 H1、圖片 alt、JS 錯誤與水平溢位

預覽檔案：

```text
templates/template-xxx-slug/assets/img/preview.jpg
assets/img/previews/template-xxx.jpg
```

## ZIP 狀態

所有 `hasZip=false`。Gallery 只顯示「ZIP 待打包」，不會連向不存在檔案。

未來打包前應先完成：

- 12 頁完整內容驗收
- RWD 與選單驗收
- 圖片與授權檢查
- SEO 與 metadata 檢查
- Prompt／README／tags／template JSON 檢查
- Edge 截圖檢查

## 本專案限制

此專案是靜態展示與設計施工系統，不提供：

- 真實預約後台
- 真實訂單或付款
- 即時庫存
- 醫療／法律判斷
- 使用者資料保存
- 後端 API

所有表單都只做本地假送出示意。

## MAI Code 2 聲明

本專案的 24 套網站、主展示站、詳細頁、Gallery、資料結構、Prompt、RWD、互動、QA 與驗收流程，均由 **MAI Code 2** 協助規劃、實作與檢查。

正式商業交付前，仍須由人工設計師與專案負責人完成最終審美、品牌、內容、圖片授權、法規、隱私與連結檢查。
