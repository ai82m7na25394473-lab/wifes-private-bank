# 將專案推送到 GitHub 指南

本指南將幫助您將「老婆專屬私人銀行」專案推送到 GitHub。

## 📋 前置準備

1. **GitHub 帳號**：如果還沒有，請前往 [GitHub](https://github.com) 註冊
2. **Git**：macOS 通常已預裝，可以在終端機執行 `git --version` 確認

## 🚀 步驟一：在 GitHub 建立新儲存庫

1. 登入 [GitHub](https://github.com)
2. 點擊右上角的「+」→「New repository」
3. 填寫資訊：
   - **Repository name**: `wifes-private-bank`（或您喜歡的名稱）
   - **Description**: `老婆專屬私人銀行系統`
   - **Visibility**: 選擇「Public」或「Private」
   - ⚠️ **不要**勾選「Initialize this repository with a README」（因為我們已有專案）
4. 點擊「Create repository」

## 📝 步驟二：在本地初始化 Git

在終端機執行以下命令：

```bash
# 進入專案目錄
cd /Users/ivan/Desktop/20251005

# 初始化 Git 儲存庫
git init

# 加入所有檔案
git add .

# 建立第一次提交
git commit -m "Initial commit: 老婆專屬私人銀行系統"
```

## 🔗 步驟三：連接 GitHub 儲存庫

在 GitHub 建立儲存庫後，您會看到一個網址，例如：
```
https://github.com/您的用戶名/wifes-private-bank.git
```

在終端機執行：

```bash
# 加入遠端儲存庫（將 YOUR_USERNAME 替換為您的 GitHub 用戶名）
git remote add origin https://github.com/YOUR_USERNAME/wifes-private-bank.git

# 確認遠端儲存庫已加入
git remote -v
```

## 📤 步驟四：推送到 GitHub

```bash
# 推送到 GitHub（首次推送）
git branch -M main
git push -u origin main
```

如果要求輸入帳號密碼：
- **用戶名**：您的 GitHub 用戶名
- **密碼**：使用 Personal Access Token（見下方說明）

## 🔑 步驟五：設定 Personal Access Token（如果需要）

GitHub 已不再支援密碼登入，需要使用 Personal Access Token：

1. 前往 GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. 點擊「Generate new token (classic)」
3. 填寫：
   - **Note**: `wifes-private-bank`
   - **Expiration**: 選擇過期時間（或選擇「No expiration」）
   - **Scopes**: 勾選 `repo`（完整儲存庫權限）
4. 點擊「Generate token」
5. **複製 token**（只會顯示一次！）
6. 在推送時，密碼欄位貼上這個 token

## ✅ 完成！

推送成功後，您可以在 GitHub 上看到您的專案了！

## 🔄 之後的更新

當您修改程式碼後，可以使用以下命令更新 GitHub：

```bash
# 查看變更
git status

# 加入變更的檔案
git add .

# 提交變更
git commit -m "描述您的變更"

# 推送到 GitHub
git push
```

## 📝 常用 Git 命令

```bash
# 查看狀態
git status

# 查看變更內容
git diff

# 查看提交歷史
git log

# 拉取最新變更（如果有多台電腦）
git pull
```

## ⚠️ 注意事項

1. **不要提交敏感資訊**：
   - `src/config.js` 中的 `GOOGLE_SCRIPT_URL` 可以提交（因為是公開的 Web App URL）
   - 如果 Google Apps Script 中有敏感資訊，請使用環境變數

2. **.gitignore 已設定**：
   - `node_modules/` 不會被提交
   - `build/` 不會被提交
   - `.DS_Store` 不會被提交

3. **如果推送失敗**：
   - 檢查網路連線
   - 確認 GitHub 儲存庫網址正確
   - 確認 Personal Access Token 有效

---

祝您推送順利！🎉
