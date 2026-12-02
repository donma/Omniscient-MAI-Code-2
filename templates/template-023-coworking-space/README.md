# 共白工坊 COMMON WHITE｜Coworking Space

T023 已完成固定 12 頁繁中靜態網站，以白灰 Bento Grid 串聯「空間／社群／方案／看屋」。版型意象來自建築剖面、窗格與工作桌面，與 T006 SaaS 深色產品畫布明確區隔。

## 使用方式

- 從 `index.html` 開啟，或以任意靜態伺服器服務本目錄
- 共用樣式：`assets/style.css`
- 共用互動：`assets/script.js`
- 預覽圖：`assets/img/preview.svg`
- 建議檢查尺寸：Edge 1440 × 900、390 × 844，另確認 320 px 無橫向溢出

## 已實作頁面

1. `index.html` 首頁：7/5 空間導覽盤與方案摘要
2. `about.html` 關於我們：光線、尺度與營運準則
3. `services.html` 空間／方案：可鍵盤操作分類篩選
4. `service-detail.html` 固定座位區：規格、參觀動線
5. `portfolio.html` 空間紀錄：任務式非等寬案例牆
6. `reviews.html` 入駐者回聲：訪談格式，不做假評分
7. `faq.html` 常見問題：原生 details Accordion
8. `booking.html` 預約看屋：四段式前端示意表單
9. `process.html` 入駐流程：六步驟與責任清單
10. `blog.html` 社群誌：活動、指南與工作日混合索引
11. `blog-detail.html` 六人工作坊：場域與流程指南
12. `contact.html` 聯絡我們：需求分流與待公布據點資訊

每頁均有獨立繁中 title、description、Canonical、OG、單一 H1 與麵包屑（首頁除外）。

## 互動與隱私

- 手機導覽可展開、可鍵盤操作
- 空間與社群索引支援按分類篩選
- FAQ 使用原生 `<details>`
- 看屋表單只做本地驗證與示意確認；不使用 `fetch`、網路端點、URL 查詢、Cookie、localStorage 或追蹤碼，送出後立即重設欄位
- focus ring 與 reduced motion 已處理

## 內容與素材邊界

目前未核准業主地址、價格、坪數、容量、設備、門禁、活動與人物素材，因此頁面一律以待核准或示意標示。現有建築插畫是 CSS/SVG 抽象配置，不冒充真實據點。上線前必須替換為有授權的真實素材，並以書面來源核准規格、報價、地址、活動與權益條款。

原始設計需求保留於 `prompt.md`、`design-brief.md`、`template.json`、`tags.json` 與 `assets/img/image-sources.md`。