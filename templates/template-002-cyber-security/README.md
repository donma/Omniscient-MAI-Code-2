# 暗域 OBSCURA｜Cyber Security

T002 Cyber Security 的獨立設計規格。目前僅完成 metadata、Prompt、設計簡報、README 與預計素材來源；待規劃驗收後才進入 HTML／CSS／JS 施工。本套以深藍黑、威脅情資控制台與資料證據建立企業資安信任。

## 適合產業

- 資安顧問、SOC、MDR 與威脅監控
- 紅隊演練、滲透測試與弱點評估
- 雲端、供應鏈與企業合規資安
- 資安事件應變、鑑識與復原服務

## 版型說明

- 指定版型：Dashboard / Data 信任型
- Hero：`threat-intelligence-console`
- Navigation：`secure-command-rail`
- Content Rhythm：`risk-signal-proof-control-demo`
- 配色：深海黑、深藍面板、電光青、風險琥珀
- 導覽：桌機指揮列；手機右側漢堡與全螢幕抽屜
- 所有選單均使用繁體中文且需維持高對比
- 與 T006 AI SaaS 明確區隔：不使用 Bento Grid、產品畫布、生成式光暈或試用導向

## 12 頁檔案規劃

| 固定檔案 | 預定內容與唯一組織方式 |
|---|---|
| `index.html` | 威脅情資控制台首頁，風險訊號至健檢 CTA 的完整決策路徑 |
| `about.html` | 治理原則、團隊責任與安全治理矩陣 |
| `services.html` | 資產面、攻擊面、合規面、應變面解決方案索引 |
| `service-detail.html` | MDR 威脅監控的輸入、偵測、分級、處置與交付物剖面 |
| `portfolio.html` | 匿名化事件案例檔案庫與證據時間軸 |
| `reviews.html` | 授權回饋、採購方顧慮與可稽核信任證據 |
| `faq.html` | 依服務、SLA、資料與合規分類的 Accordion |
| `booking.html` | 環境需求與資安健檢前置表單，前端假送出 |
| `process.html` | 初診至復原改善的事件應變作業時間軸 |
| `blog.html` | 威脅研究、雲端、治理與事件應變文章索引 |
| `blog-detail.html` | 單篇完整威脅研究、目次與可操作防護建議 |
| `contact.html` | 保密諮詢、服務區域、聯絡資料與地圖替換區 |

此 12 頁為固定清單，不可增減；各頁不可重複同一套排列，也不可留白敷衍。

## 如何修改品牌名稱

施工後統一搜尋 `暗域`、`OBSCURA`、`obscura.example` 替換。若 Logo 改為圖檔，須同步調整 `alt`、尺寸與行動版可讀性。專案各頁正式完成後應再抽查 Header、Footer、Schema 與 Open Graph。

## 如何替換圖片

1. 將客戶自有或已授權圖片放入 `assets/img/`。
2. 尋找所有外部 `src`／`srcset`。
3. 改為本地或可穩定存取路徑，並更新 `alt`、`width`、`height`。
4. 同步更新 `assets/img/image-sources.md`。
5. 為資料圖表標示示意資料，並移除可能包含客戶機密的介面截圖。
6. 最後逐頁確認沒有 403／404、浮水印、競品 Logo 或失真裁切。

## 圖片來源注意事項

`image-sources.md` 目前只列規劃候選與檢查原則，尚未宣稱所有圖片已採用或已通過載入測試。正式交付前必須逐一確認授權、使用範圍、人物肖像與可公開性。資安畫面不得包含真實 IP、憑證、機密文件或客戶個資。

## 修改 Line / LinkedIn / 電話

Line 使用真實官方帳號深層連結；LinkedIn 與 Email 必須指向客戶核准網址。電話改為 `tel:+...`，Email 改為 `mailto:...`。所有社群與電話連結完成後都需在手機與桌機實測。

## 修改 Google Map

施工後 `contact.html` 會保留可替換的抽象地圖區，而非嵌入未核准位置。正式上線時：

1. 取得客戶官方 Google Maps 分享網址或核准 iframe。
2. 替換連結與地址。
3. 設定可辨識的無障礙名稱。
4. 檢查手機比例，不使用固定寬度造成水平捲動。

## 修改 SEO title / description

每頁需有唯一 `title`、`meta description`、canonical placeholder、Open Graph title／description／image。首頁使用 Organization／ProfessionalService Schema；`blog-detail.html` 使用 Article Schema。不可用虛構認證、客戶或效果數據支撐 SEO 文案。

## 修改 CTA

主要 CTA 統一為「預約資安健檢」，次要 CTA 為「查看防護範圍」「閱讀事件案例」「了解應變流程」。施工後可搜尋這些文字或對應路徑，集中改為客戶預約系統；未能保證的 SLA 或立即回覆承諾不可寫入按鈕提示。

## 表單與隱私

`booking.html` 與 `contact.html` 規劃為前端假送出，不傳送、不儲存表單資料。正式串接前必須增加隱私告知、資料保留、權限與第三方服務評估。

## ZIP 尚未打包

`hasZip` 為 `false`，目前不提供 ZIP，也不連結不存在的檔案。待 12 頁與素材驗收後才應手動打包。

## 生成資訊

本樣板規格由以下模型輔助規劃：

- Model: MAI Code 2
- Date: 2026-12-02
- Operator: AI-assisted static template generation
- Phase: Planning only（未建立 HTML／CSS／JS）

正式交付前仍需人工檢查圖片授權、資安宣稱、客戶資料、文案、連結、表單與 SEO。
