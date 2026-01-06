# Google Sheets 設定詳細指南

這份文件將逐步指導您如何設定 Google Sheets 作為後端資料庫。

## 📋 步驟一：建立 Google Sheets

1. 前往 [Google Sheets](https://sheets.google.com)
2. 點擊「空白」建立新的試算表
3. 將試算表命名為「老婆專屬私人銀行」（或您喜歡的名稱）

## 📊 步驟二：建立工作表

### 2.1 建立 Balance 工作表

1. 在試算表底部，點擊「工作表1」旁邊的「+」號，建立新工作表
2. 將工作表命名為 **`Balance`**（注意大小寫）
3. 在 A1 儲存格輸入：`餘額`
4. 在 B1 儲存格輸入：`0`（這是初始餘額，您可以改成任何數字）

**Balance 工作表應該看起來像這樣：**

| A | B |
|---|---|
| 餘額 | 0 |

### 2.2 建立 Withdrawals 工作表

1. 再次點擊「+」號建立新工作表
2. 將工作表命名為 **`Withdrawals`**（注意大小寫）
3. 在第一行輸入以下標題：

| A | B | C | D | E |
|---|---|---|---|---|
| ID | 金額 | 用途 | 狀態 | 時間戳記 |

**Withdrawals 工作表應該看起來像這樣：**

| A | B | C | D | E |
|---|---|---|---|---|
| ID | 金額 | 用途 | 狀態 | 時間戳記 |
| （以下會由系統自動填入） | | | | |

## 🔧 步驟三：取得試算表 ID

1. 查看瀏覽器網址列，您會看到類似這樣的網址：
   ```
   https://docs.google.com/spreadsheets/d/1ABC123xyz789DEF456ghi012JKL345mno/edit
   ```
2. 複製 `1ABC123xyz789DEF456ghi012JKL345mno` 這部分（這就是您的試算表 ID）

## 💻 步驟四：設定 Google Apps Script

### 4.1 開啟 Apps Script 編輯器

1. 在 Google Sheets 中，點擊上方選單的「擴充功能」
2. 選擇「Apps Script」
3. 會開啟一個新的分頁，這就是 Apps Script 編輯器

### 4.2 貼上程式碼

1. 刪除編輯器中預設的程式碼（如果有）
2. 開啟專案中的 `google-apps-script/Code.gs` 檔案
3. 複製全部內容
4. 貼到 Apps Script 編輯器中

### 4.3 修改試算表 ID

1. 在程式碼中找到這一行：
   ```javascript
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
   ```
2. 將 `YOUR_SPREADSHEET_ID_HERE` 替換為您在步驟三取得的試算表 ID
3. 例如：
   ```javascript
   const SPREADSHEET_ID = '1ABC123xyz789DEF456ghi012JKL345mno';
   ```

### 4.4 儲存專案

1. 點擊左上角的「儲存」圖示（磁碟圖示）
2. 如果是第一次儲存，會要求您輸入專案名稱
3. 輸入「老婆專屬私人銀行 API」或任何您喜歡的名稱
4. 點擊「確定」

## 🚀 步驟五：部署為 Web App

### 5.1 建立部署

1. 點擊右上角的「部署」按鈕
2. 選擇「新增部署作業」

### 5.2 設定部署選項

1. 點擊「選取類型」旁邊的齒輪圖示
2. 選擇「網頁應用程式」

### 5.3 設定部署詳細資訊

1. **說明：** 輸入「老婆專屬私人銀行 API v1」（或任何描述）
2. **執行身份：** 選擇「我」
3. **具有存取權的使用者：** **必須選擇「所有人」**（這很重要！）
4. 點擊「部署」

### 5.4 授權應用程式

1. 首次部署時，Google 會要求您授權
2. 點擊「授權存取權限」
3. 選擇您的 Google 帳號
4. 如果出現「Google 尚未驗證這個應用程式」的警告，點擊「進階」
5. 然後點擊「前往 [專案名稱]（不安全）」
6. 點擊「允許」

### 5.5 複製 Web App URL

1. 部署成功後，您會看到一個網頁應用程式網址
2. 點擊「複製」按鈕複製這個 URL
3. 這個 URL 看起來會像：
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```
4. **請妥善保存這個 URL，您需要將它貼到前端設定中**

## ⚙️ 步驟六：更新前端設定

1. 開啟專案中的 `src/config.js` 檔案
2. 找到這一行：
   ```javascript
   GOOGLE_SCRIPT_URL: 'YOUR_GOOGLE_SCRIPT_URL_HERE',
   ```
3. 將 `YOUR_GOOGLE_SCRIPT_URL_HERE` 替換為您在步驟 5.5 複製的 URL
4. 例如：
   ```javascript
   GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycby.../exec',
   ```
5. 儲存檔案

## ✅ 步驟七：測試連線

1. 在終端機執行 `npm start` 啟動應用程式
2. 開啟瀏覽器前往 `http://localhost:3000`
3. 如果頂部顯示「目前總餘額」，表示連線成功！
4. 如果顯示「載入中...」一直沒有變化，請檢查：
   - Google Apps Script 中的 SPREADSHEET_ID 是否正確
   - 前端 config.js 中的 GOOGLE_SCRIPT_URL 是否正確
   - Google Sheets 的工作表名稱是否為 `Balance` 和 `Withdrawals`（注意大小寫）

## 🔍 疑難排解

### 問題：顯示「載入中...」無法取得餘額

**可能原因：**
1. Google Apps Script 的 SPREADSHEET_ID 設定錯誤
2. 工作表名稱不正確（必須是 `Balance` 和 `Withdrawals`，注意大小寫）
3. Web App 的存取權限未設定為「所有人」

**解決方法：**
1. 檢查 Apps Script 中的 SPREADSHEET_ID 是否與試算表網址中的 ID 一致
2. 確認工作表名稱完全正確
3. 重新部署 Web App，確保「具有存取權的使用者」選擇「所有人」

### 問題：存入或提款功能無法使用

**可能原因：**
1. Google Apps Script 未正確授權
2. 工作表結構不正確

**解決方法：**
1. 前往 Apps Script 編輯器，檢查是否有錯誤訊息
2. 確認 Balance 工作表的 B1 儲存格可以寫入
3. 確認 Withdrawals 工作表的第一行標題正確

### 問題：審批功能無法載入待審核申請

**可能原因：**
1. Withdrawals 工作表的標題行不正確
2. 資料格式問題

**解決方法：**
1. 確認 Withdrawals 工作表的第一行是：ID, 金額, 用途, 狀態, 時間戳記
2. 檢查是否有其他資料在第一行

## 📞 需要幫助？

如果遇到問題，請檢查：
1. Google Apps Script 的執行記錄（在編輯器中點擊「執行」→「查看執行記錄」）
2. 瀏覽器的開發者工具（F12）中的 Console 分頁，查看是否有錯誤訊息

祝您使用愉快！🎉
