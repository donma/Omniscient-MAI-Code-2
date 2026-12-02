# T023 預覽與驗收

## 快速預覽

在本目錄啟動任意靜態伺服器，例如：

```powershell
python -m http.server 8023
```

瀏覽 `http://localhost:8023/index.html`。

## 已完成的靜態檢查

- 12 份 HTML，固定檔名無增刪
- 每頁恰有 1 個 H1
- 每頁有獨立 title、description、Canonical、OG
- 相對站內連結皆有對應檔案
- JS 不使用 fetch、XMLHttpRequest、sendBeacon、localStorage 或 sessionStorage
- 表單送出後只顯示示意訊息並清除欄位
- CSS 提供 900 px、600 px RWD 斷點與 reduced motion
- 320 px 基準使用 32 px 外距、單欄 Bento／表單／聯絡區重排
- `assets/img/preview.svg` 提供 1440 × 900 版型預覽圖

## 建議 Edge 視窗檢查

- 1440 × 900：桌面首頁 7/5 Bento、全站導覽與頁尾
- 390 × 844：手機導覽、單欄內容、表單與 FAQ
- 320 px：確認無水平捲動
- Tab 鍵：導覽、篩選、Accordion、表單與 CTA focus ring

## 本次環境限制

目前環境未提供 Edge 執行檔或 Playwright，因此未產生 1440/390 瀏覽器截圖；已提供可直接開啟的 SVG 預覽圖，並完成 DOM、連結、SEO 與隱私 API 靜態檢查。