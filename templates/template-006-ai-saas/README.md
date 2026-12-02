# 脈光 Synapse｜AI SaaS

T006 是一套深色 Bento Grid 現代資訊版 AI SaaS 完整網站，共 12 個 HTML 頁面。所有選單、操作、標籤與內容均使用繁體中文，產品畫面與數據清楚標示為設計示意。

## 定位

讓團隊理解 AI 如何接收任務、使用知識、生成草稿、等待人確認，並把結果交回既有工作流程。主要轉換為申請試用與預約產品展示。

## 視覺與版型

- 指定版型：Bento Grid 現代資訊版
- Hero：`interactive-product-canvas`
- Navigation：`floating-command-header`
- Content rhythm：`product-bento-workflow-proof-demo`
- 配色：墨黑、靛紫、電光青、薄荷綠
- 視覺：自製產品介面、流程節點、來源引用與人機協作狀態

## 12 頁

| 檔案 | 內容 |
|---|---|
| `index.html` | 互動產品畫布、非對稱 Bento、試用入口 |
| `about.html` | AI 協作宣言、產品方法與團隊角色 |
| `services.html` | 能力索引、整合地圖與階段方案 |
| `service-detail.html` | 知識助理完整工作流 |
| `portfolio.html` | 四種使用情境與前後任務對照 |
| `reviews.html` | 使用角色、證據類型與驗收方法 |
| `faq.html` | 分類搜尋與 Accordion |
| `booking.html` | 試用用途分流與需求表單 |
| `process.html` | 五階段導入軌道與交付產物 |
| `blog.html` | 類型篩選式資源中心 |
| `blog-detail.html` | 左目次、長文、右側提示 |
| `contact.html` | 需求分流與聯絡表單 |

## 與其他代表作差異

- T001 使用全螢幕餐酒攝影、黑金編輯式導覽與 Masonry；T006 不採用。
- T002 使用威脅情資、風險訊號與 Dashboard；T006 以產品任務、來源、人工確認與試用為核心。
- T006 不使用 SOC、攻擊路徑、風險熱區、警報牆等資安內容。

## 修改品牌與文案

搜尋並替換 `脈光 Synapse`、`Synapse`、`hello@synapse.example` 與 `https://example.com/synapse/`。品牌識別集中在 `.brand`；網站文字、CTA 與 SEO 直接位於 HTML。

## 修改產品畫面

核心產品畫面為 HTML/CSS 介面，不依賴外部圖片。可在首頁 `.product-canvas` 與各頁專屬模組調整：

- 來源資料
- 任務指令
- 回答草稿
- 引用位置
- 人工確認狀態
- 輸出工具

若加入真實產品圖，請記錄於 `assets/img/image-sources.md`。

## 修改表單與 CTA

`booking.html` 與 `contact.html` 使用 `data-demo-form` 假送出，不會傳送、儲存或收集資料。正式產品應串接具隱私權政策與資料保存機制的服務。

主要 CTA 分別連到：

- `booking.html`：申請試用
- `contact.html`：預約產品展示
- `service-detail.html`：查看完整工作流

## SEO 與 Schema

12 頁皆含唯一 `title`、description、canonical 與 Open Graph。首頁含 Organization Schema，文章頁含 Article Schema。正式上線前需替換網域、品牌資料、Logo 與真實產品資訊。

## ZIP 尚未打包

`hasZip=false`，目前不提供不存在的 ZIP 連結。全專案驗收後再於 `downloads/` 手動打包。

## 生成與驗收資訊

- Model：MAI Code 2
- Date：2026-12-02
- Edge desktop：1440 × 2200
- Edge mobile：390 × 1200
- 12/12 頁：單一 H1、SEO 完整
- 12/12 頁：桌機與手機無水平溢出、無 JavaScript 錯誤
- 功能：手機選單、產品示範、FAQ 搜尋、能力／文章篩選、表單假送出

正式交付前仍需人工檢查品牌、產品能力、法規、示意數據與整合聲明。
