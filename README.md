# 老婆專屬私人銀行 (Wife's Private Bank) - V2

這是一個專業的單頁 Web 應用程式，讓老婆可以記錄存錢與申請提款，並具備管理員審批功能。

## 🎨 視覺風格

- **主題色：** 深藍色 (#002060) 與金色 (#C5A059)
- **設計風格：** 專業銀行風格，卡片式佈局
- **特效：** 審批通過時會顯示專業的煙火特效

## 🚀 快速開始

### 1. 安裝依賴

```bash
npm install
```

### 2. 設定 Google Sheets 後端

#### 步驟 A：建立 Google Sheets

1. 前往 [Google Sheets](https://sheets.google.com) 建立一個新的試算表
2. 將試算表命名為「老婆專屬私人銀行」
3. 建立兩個工作表：
   - **Balance**：用於儲存餘額
   - **Withdrawals**：用於儲存提款記錄

#### 步驟 B：設定 Balance 工作表

在 **Balance** 工作表中：
- A1 輸入：`餘額`
- B1 輸入：`0`（或您的初始餘額）

#### 步驟 C：設定 Withdrawals 工作表

在 **Withdrawals** 工作表中，第一行輸入以下標題：
- A1: `ID`
- B1: `金額`
- C1: `用途`
- D1: `狀態`
- E1: `時間戳記`

#### 步驟 D：設定 Google Apps Script

1. 在 Google Sheets 中，點擊「擴充功能」→「Apps Script」
2. 將 `google-apps-script/Code.gs` 的內容複製到編輯器中
3. **重要：** 修改 `SPREADSHEET_ID` 變數
   - 在 Google Sheets 網址中找到 ID（例如：`https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`）
   - 將 `YOUR_SPREADSHEET_ID_HERE` 替換為您的實際 ID
4. 點擊「儲存」按鈕（磁碟圖示）
5. 點擊「部署」→「新增部署作業」
6. 選擇類型為「網頁應用程式」
7. 設定：
   - **說明：** 老婆專屬私人銀行 API
   - **執行身份：** 我
   - **具有存取權的使用者：** 所有人
8. 點擊「部署」
9. **複製部署後的 URL**（類似：`https://script.google.com/macros/s/...`）

#### 步驟 E：設定前端連線

1. 開啟 `src/config.js`
2. 將 `GOOGLE_SCRIPT_URL` 替換為您剛才複製的 URL

```javascript
export const CONFIG = {
  GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_ACTUAL_URL_HERE',
  ADMIN_PASSWORD: '8888',
  WHATSAPP_NUMBER: '85266824998',
};
```

### 3. 啟動應用程式

```bash
npm start
```

應用程式將在 [http://localhost:3000](http://localhost:3000) 開啟。

## 📱 功能說明

### 存入功能
- 輸入金額後點擊「存入」
- 餘額會立即更新並顯示在頂部

### 提款申請
- 輸入提取金額和用途備註
- 點擊「提交申請」後：
  - 申請會記錄到 Google Sheets（狀態：待審核）
  - 自動開啟 WhatsApp 並預填訊息發送給指定電話號碼

### 管理員審批
- 在頁面下方輸入密碼（預設：8888）進入審批專區
- 查看所有待審核的提款申請
- 點擊「核准」後：
  - 狀態變更為「已完成」
  - 從總餘額中扣除該筆金額
  - **顯示專業的煙火特效** 🎉

## 🔧 技術架構

- **前端框架：** React 18
- **樣式：** Tailwind CSS
- **特效：** canvas-confetti
- **後端：** Google Apps Script + Google Sheets

## 📝 注意事項

1. **Google Apps Script 權限：** 首次部署時，Google 可能會要求您授權。請點擊「允許」。
2. **WhatsApp 整合：** 需要確保裝置已安裝 WhatsApp，否則會開啟網頁版。
3. **資料安全：** 建議定期備份 Google Sheets 資料。

## 🎯 未來擴充建議

- 提款記錄查詢功能
- 統計圖表（存入/提款趨勢）
- 多幣別支援
- 通知功能（Email/簡訊）

## 📄 授權

此專案為個人使用專案。
