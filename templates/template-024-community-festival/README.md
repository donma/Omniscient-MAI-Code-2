# 鄰里日記・街區樂遊節｜Community Festival

已完成固定 12 頁的明亮高彩社區節慶網站，屬 **Event / Campaign 活動型**。視覺以節慶米白、暖黃、珊瑚紅、湖水青與草葉綠，串聯街區節目、散步路線、參與方式、志工與地方故事；明確區隔 T011 的黑紫雙舞台音樂祭與票務結構。

## 已交付

- 12 個獨立繁中 HTML，逐頁撰寫、無 generator
- `assets/css/style.css`：1440 桌面、平板、390 / 320 手機與 reduced motion
- `assets/js/main.js`：手機右側抽屜、節目篩選、示意表單、地址複製
- 每頁唯一 `title`、`description`、Canonical、OG、單一 `h1`
- `assets/img/preview.jpg`：1600×1000 無人物介面預覽

## 固定 12 頁

| 檔案 | 任務 |
|---|---|
| `index.html` | 活動入口、今日節目、三條路線、志工與故事 |
| `about.html` | 街區需求、年度主題、居民共作與永續 |
| `services.html` | 日期／時段／類型／參加條件篩選 |
| `service-detail.html` | 單一工作坊時間、限制、準備與相鄰站點 |
| `portfolio.html` | 親子、文化、美食、慢行路線與文字站點索引 |
| `reviews.html` | 活動回顧的來源、權利與數據準則 |
| `faq.html` | 天候、年齡、交通、輪椅、拍攝與取消 |
| `booking.html` | 節目、家庭、志工與諮詢分流；前端假送出 |
| `process.html` | 從找節目到回饋的六步參與流程 |
| `blog.html` | 不等高的人物、老店、空間與幕後欄目 |
| `blog-detail.html` | 有 Article schema 的街區長文版型 |
| `contact.html` | 交通、停車限制與聯絡窗口分流 |

## 互動與無障礙

- 手機抽屜含 `aria-expanded`、鍵盤 Escape、關閉鍵與 44px 控制
- 節目篩選提供即時結果數與零結果文字
- 表單使用原生驗證，提交後只顯示提示；不傳送、不儲存、不追蹤
- 路線圖同時提供可讀站點、距離、坡度／路面待核實、休息與替代路徑說明
- Focus outline、skip link、繁中 `lang`、reduced motion 與單欄 overflow 防護

## 內容與素材邊界

日期、街區、節目、主持、店家、名額、交通、距離、活動回顧與聯絡資料仍為示意或待核實。正式上線前需由主辦、場地方、交通與權利人核對。

預覽圖只呈現無人物介面，不使用其他活動、T011、未授權人像、社群截圖或競品素材。正式照片需求與權利欄位見 `assets/img/image-sources.md`。

## 開啟與驗收

直接以瀏覽器開啟 `index.html`，或從專案根目錄啟動任何靜態伺服器後開啟本目錄。建議檢查 Edge 1440px、390px 與 320px，並用鍵盤測試導覽、篩選、Accordion 與表單。

- Model：MAI Code 2
- Updated：2026-12-02
- Scope：僅 `templates/template-024-community-festival/`
