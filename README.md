# 壓力狀態 × 需要類型互動測驗

一個互動式心理測驗，幫助使用者快速自我覺察「面對壓力時的狀態與需求」。

## 📋 專案簡介

- **8道單選題**，每題4個選項（A～D）
- 根據作答傾向產出 **4種人格/靈魂類型**之一
- 結果頁提供文字說明＋推薦服務項目
- 自動將測驗結果保存到 Google Sheet

## 🎯 功能特色

- ✅ 響應式設計（手機、平板、桌機）
- ✅ 流暢的動畫效果
- ✅ 進度條顯示
- ✅ Email 收集與驗證
- ✅ Google Sheet 數據自動保存
- ✅ Google Analytics 事件追蹤（可選）

## 🚀 快速開始

### 方法一：直接使用（推薦）

1. 將所有文件上傳到你的網站伺服器
2. 用瀏覽器打開 `index.html` 即可使用

### 方法二：本地測試

1. 使用本地伺服器（避免 CORS 問題）：
   ```bash
   # Python 3
   python3 -m http.server 8000
   
   # 或使用 Node.js
   npx http-server
   ```

2. 在瀏覽器中訪問 `http://localhost:8000`

## ⚙️ 設定說明

### 1. Google Sheet 連接（可選）

如果需要將數據保存到 Google Sheet：

1. 按照 `GOOGLE_SHEET_SETUP.md` 或 `如何獲取WebAppURL.md` 的說明設定
2. 在 `app.js` 第 327 行填入你的 Web App URL：
   ```javascript
   const GOOGLE_SHEET_URL = '你的WebAppURL';
   ```

### 2. 修改題目和結果

所有題目和結果類型都在 `app.js` 文件開頭的 `config` 物件中，可以直接修改：

- 修改題目：編輯 `config.questions` 陣列
- 修改結果類型：編輯 `config.resultTypes` 物件
- 修改推薦服務：編輯各結果類型的 `services` 陣列

### 3. Google Analytics（可選）

如果需要追蹤使用者行為，在 `index.html` 的 `<head>` 中加入 GA 代碼：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

## 📁 文件結構

```
心理測驗/
├── index.html              # 主頁面
├── app.js                  # 核心邏輯（包含題目和結果配置）
├── style.css               # 樣式文件
├── config.json             # 配置文件（目前未使用，配置在 app.js 中）
├── README.md               # 本文件
├── GOOGLE_SHEET_SETUP.md   # Google Sheet 設定說明
└── 如何獲取WebAppURL.md    # Web App URL 獲取步驟
```

## 🎨 自訂樣式

所有樣式都在 `style.css` 中，可以根據品牌風格調整：

- 顏色：修改 CSS 變數或直接替換顏色值
- 字體：修改 `font-family`
- 間距：調整 `padding` 和 `margin`
- 動畫：調整 `transition` 和 `@keyframes`

## 📊 結果類型

測驗會根據答案統計，產出以下4種結果類型之一：

1. **尋光冒險家** (adventurer) - 充滿好奇心和冒險精神
2. **溫柔療癒者** (healer) - 需要安靜與療癒空間
3. **節奏守護者** (guardian) - 重視秩序與掌控感
4. **深度連結者** (connector) - 重視情感連結與被理解

## 🔧 技術細節

- **純 JavaScript**：無需框架，直接使用原生 JS
- **無依賴**：不依賴任何外部庫
- **現代瀏覽器支援**：支援所有現代瀏覽器（Chrome, Firefox, Safari, Edge）

## 📝 授權

本專案可自由使用和修改。

## 🤝 貢獻

歡迎提出問題和建議！

## 📧 聯絡

如有問題，請開啟 Issue 或聯繫專案維護者。

---

**注意**：部署到公開環境前，請確保：
- 已設定好 Google Sheet 連接（如需要）
- 已更新推薦服務的連結
- 已測試所有功能正常運作

