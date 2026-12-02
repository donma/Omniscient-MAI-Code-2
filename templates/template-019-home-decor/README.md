# 棲所 JOURNAL｜Home Decor Magazine

T019 是家居軟裝、居住提案與設計選物品牌的獨立 12 頁前端實作。視覺以淺色暖白自然、印刷式欄線與雜誌跨頁呈現當期期號、封面故事、居住提案及物件特寫。

**本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。**

## 定位

- 風格：淺色暖白、自然材質、慢讀編輯感
- 首頁：當期期號與封面跨頁，而非大型海報式 Hero
- 導覽：刊頭＋繁中目錄
- 節奏：期號 → 封面故事 → 居住提案 → 物件特寫 → 編輯檔案
- 轉換：內容閱讀後引導至預約居住諮詢

## 固定 12 頁

`index.html`、`about.html`、`services.html`、`service-detail.html`、`portfolio.html`、`reviews.html`、`faq.html`、`booking.html`、`process.html`、`blog.html`、`blog-detail.html`、`contact.html`。

所有頁面皆有不同節奏：封面跨頁、理念長文、提案索引、企劃書、案例紀錄、居住訪談、問答、諮詢表單、拍攝式流程、專欄目錄、長篇封面故事與合作分流。

## 文件

- `template.json`：站點 metadata 與固定頁清單
- `tags.json`：產業、色彩、功能與分類標籤
- `prompt.md`：18 節完整設計與實作 Prompt
- `design-brief.md`：T019 獨立設計簡報與驗收界線
- `assets/img/image-sources.md`：正式實作前的素材政策與欄位範本

## 與其他樣板的差異

- 對 T013 Beauty Studio：居住內容與雜誌跨頁，沒有膚況問卷、療程分岔或照護語言
- 對 T006 AI SaaS：紙面、物件與空間敘事，沒有深色 Bento、產品畫布或工作流模組
- 對 T001 Luxury Bar：自然日光與日常居住，沒有黑金低光、酒吧攝影或夜間預約節奏

## 邊界與後續

本目錄目前只包含規劃與 metadata；未建立 HTML、CSS、JavaScript、generator、預覽圖或 ZIP。正式施工前應確認品牌資料、客戶案例與照片授權，再逐頁建立語意、SEO、RWD 與無障礙。表單只能先做前端假送出，除非後續另行規劃安全的真實串接。
