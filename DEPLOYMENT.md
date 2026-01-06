# 部署指南

本指南將幫助您將「老婆專屬私人銀行」應用程式部署到網路上，讓您和老婆可以隨時隨地使用。

## 📦 部署選項

### 選項 1：Vercel（推薦，最簡單）
- ✅ 免費
- ✅ 自動 HTTPS
- ✅ 自動部署
- ✅ 全球 CDN

### 選項 2：Netlify
- ✅ 免費
- ✅ 自動 HTTPS
- ✅ 簡單易用

### 選項 3：GitHub Pages
- ✅ 免費
- ⚠️ 需要手動建置

---

## 🚀 方法一：使用 Vercel 部署（推薦）

### 步驟 1：建置應用程式

在終端機執行：

```bash
cd /Users/ivan/Desktop/20251005
npm run build
```

這會建立一個 `build` 資料夾，包含所有建置好的檔案。

### 步驟 2：安裝 Vercel CLI

```bash
npm install -g vercel
```

### 步驟 3：登入 Vercel

```bash
vercel login
```

按照提示完成登入。

### 步驟 4：部署

```bash
vercel
```

按照提示：
1. 選擇專案設定（直接按 Enter 使用預設值）
2. 確認部署（按 Enter）
3. 等待部署完成

### 步驟 5：取得網址

部署完成後，Vercel 會提供一個網址，例如：
```
https://wifes-private-bank.vercel.app
```

### 步驟 6：設定環境變數（如果需要）

如果未來需要修改設定，可以在 Vercel 儀表板中設定環境變數。

---

## 🌐 方法二：使用 Netlify 部署

### 步驟 1：建置應用程式

```bash
cd /Users/ivan/Desktop/20251005
npm run build
```

### 步驟 2：安裝 Netlify CLI

```bash
npm install -g netlify-cli
```

### 步驟 3：登入 Netlify

```bash
netlify login
```

### 步驟 4：部署

```bash
netlify deploy --prod --dir=build
```

### 步驟 5：取得網址

部署完成後，Netlify 會提供一個網址。

---

## 📄 方法三：使用 GitHub Pages

### 步驟 1：建立 GitHub 儲存庫

1. 前往 [GitHub](https://github.com) 建立新儲存庫
2. 將專案推送到 GitHub

### 步驟 2：安裝 gh-pages

```bash
npm install --save-dev gh-pages
```

### 步驟 3：修改 package.json

在 `package.json` 的 `scripts` 區塊加入：

```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

在 `package.json` 頂部加入：

```json
"homepage": "https://您的GitHub用戶名.github.io/儲存庫名稱"
```

### 步驟 4：部署

```bash
npm run deploy
```

---

## 🎯 方法四：使用 Vercel 網頁介面（最簡單，無需命令列）

### 步驟 1：建立 GitHub 儲存庫

1. 前往 [GitHub](https://github.com) 建立新儲存庫
2. 將專案推送到 GitHub

### 步驟 2：連接 Vercel

1. 前往 [Vercel](https://vercel.com)
2. 使用 GitHub 帳號登入
3. 點擊「Add New Project」
4. 選擇您的 GitHub 儲存庫
5. 設定：
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
6. 點擊「Deploy」

### 步驟 3：等待部署完成

Vercel 會自動建置和部署您的應用程式。

---

## ⚙️ 部署前檢查清單

- [ ] 確認 `src/config.js` 中的 `GOOGLE_SCRIPT_URL` 已正確設定
- [ ] 確認 Google Apps Script 已部署且權限設為「所有人」
- [ ] 確認 Google Sheets 的試算表 ID 已正確設定
- [ ] 測試所有功能（存入、提款、審批）都正常運作
- [ ] 執行 `npm run build` 確認建置成功

---

## 🔒 安全性提醒

1. **Google Apps Script URL**：確保 Web App 的存取權限設為「所有人」，否則前端無法存取
2. **管理員密碼**：可以在 `src/config.js` 中修改預設密碼（8888）
3. **試算表權限**：確保試算表已正確分享給需要的 Google 帳號

---

## 📱 部署後的使用

部署完成後：

1. 將網址分享給老婆，讓她可以隨時使用
2. 建議將網址加入手機主畫面（iOS：Safari → 分享 → 加入主畫面）
3. 定期備份 Google Sheets 資料

---

## 🔄 更新應用程式

如果需要更新應用程式：

### Vercel/Netlify（自動部署）
- 推送程式碼到 GitHub
- Vercel/Netlify 會自動重新部署

### 手動部署
```bash
npm run build
vercel --prod
# 或
netlify deploy --prod --dir=build
```

---

## ❓ 常見問題

### Q: 部署後無法連接到 Google Sheets？
A: 檢查 Google Apps Script 的 Web App 權限是否設為「所有人」

### Q: 建置失敗？
A: 檢查是否有語法錯誤，執行 `npm run build` 查看詳細錯誤訊息

### Q: 如何更新 Google Apps Script？
A: 在 Google Apps Script 編輯器中更新程式碼後，重新部署 Web App（選擇「新版本」）

---

祝您部署順利！🎉
