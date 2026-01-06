/**
 * 老婆專屬私人銀行 - Google Apps Script 後端
 * 
 * 使用說明：
 * 1. 在 Google Sheets 建立一個新的試算表
 * 2. 建立兩個工作表：'Balance' 和 'Withdrawals'
 * 3. 在 'Balance' 工作表的 A1 輸入 "餘額"，B1 輸入初始餘額（例如 0）
 * 4. 在 'Withdrawals' 工作表的 A1:E1 輸入：ID, 金額, 用途, 狀態, 時間戳記
 * 5. 將此程式碼複製到 Google Apps Script 編輯器
 * 6. 部署為 Web App（執行身份：我，存取權限：所有人）
 * 7. 將部署後的 URL 複製到前端 config.js 的 GOOGLE_SCRIPT_URL
 */

// 請修改為您的 Google Sheets ID（在試算表網址中可以找到）
const SPREADSHEET_ID = '1lkGJRM2urtcqQaxGH_gZ0-1MXwpKXYQA8GHvgS7pI_4';
const BALANCE_SHEET_NAME = 'Balance';
const WITHDRAWALS_SHEET_NAME = 'Withdrawals';

/**
 * 處理所有 HTTP 請求
 */
function doGet(e) {
  // 安全地處理參數
  e = e || {};
  e.parameter = e.parameter || {};
  
  const action = e.parameter.action;
  
  try {
    switch(action) {
      case 'getBalance':
        return ContentService.createTextOutput(JSON.stringify({
          success: true,
          balance: getBalance()
        })).setMimeType(ContentService.MimeType.JSON);
        
      case 'deposit':
        const depositAmount = parseFloat(e.parameter.amount);
        return ContentService.createTextOutput(JSON.stringify(
          deposit(depositAmount)
        )).setMimeType(ContentService.MimeType.JSON);
        
      case 'withdraw':
        const withdrawAmount = parseFloat(e.parameter.amount);
        const reason = e.parameter.reason || '';
        return ContentService.createTextOutput(JSON.stringify(
          submitWithdrawal(withdrawAmount, reason)
        )).setMimeType(ContentService.MimeType.JSON);
        
      case 'getPending':
        return ContentService.createTextOutput(JSON.stringify({
          success: true,
          withdrawals: getPendingWithdrawals()
        })).setMimeType(ContentService.MimeType.JSON);
        
      case 'approve':
        const id = e.parameter.id;
        return ContentService.createTextOutput(JSON.stringify(
          approveWithdrawal(id)
        )).setMimeType(ContentService.MimeType.JSON);
        
      default:
        return ContentService.createTextOutput(JSON.stringify({
          success: false,
          message: '未知的操作或缺少 action 參數'
        })).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    Logger.log('doGet 錯誤: ' + error.toString());
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 取得或建立工作表
 */
function getOrCreateSheet(spreadsheet, sheetName) {
  if (!spreadsheet) {
    throw new Error('無法開啟試算表，請檢查 SPREADSHEET_ID 是否正確');
  }
  
  // 先嘗試取得現有工作表
  let sheet = spreadsheet.getSheetByName(sheetName);
  
  // 如果不存在，則建立新工作表
  if (!sheet) {
    try {
      Logger.log('工作表 ' + sheetName + ' 不存在，正在建立...');
      sheet = spreadsheet.insertSheet(sheetName);
      Logger.log('工作表 ' + sheetName + ' 已建立');
    } catch (error) {
      Logger.log('建立工作表失敗: ' + error.toString());
      throw new Error('無法建立工作表 ' + sheetName + ': ' + error.toString());
    }
    
    // 如果是 Balance 工作表，設定初始結構
    if (sheetName === BALANCE_SHEET_NAME) {
      try {
        sheet.getRange('A1').setValue('餘額');
        sheet.getRange('B1').setValue(0);
        Logger.log('Balance 工作表結構已設定');
      } catch (error) {
        Logger.log('設定 Balance 工作表結構失敗: ' + error.toString());
      }
    }
    // 如果是 Withdrawals 工作表，設定標題行
    if (sheetName === WITHDRAWALS_SHEET_NAME) {
      try {
        sheet.getRange('A1').setValue('ID');
        sheet.getRange('B1').setValue('金額');
        sheet.getRange('C1').setValue('用途');
        sheet.getRange('D1').setValue('狀態');
        sheet.getRange('E1').setValue('時間戳記');
        Logger.log('Withdrawals 工作表結構已設定');
      } catch (error) {
        Logger.log('設定 Withdrawals 工作表結構失敗: ' + error.toString());
      }
    }
  }
  
  // 再次確認工作表是否存在
  if (!sheet) {
    Logger.log('嚴重錯誤：工作表 ' + sheetName + ' 仍然不存在');
    throw new Error('無法建立或取得工作表: ' + sheetName);
  }
  
  Logger.log('成功取得工作表: ' + sheetName);
  return sheet;
}

/**
 * 取得目前餘額
 */
function getBalance() {
  try {
    // 檢查 SPREADSHEET_ID 是否已設定
    if (SPREADSHEET_ID === 'YOUR_SPREADSHEET_ID_HERE') {
      Logger.log('SPREADSHEET_ID 尚未設定');
      return 0;
    }
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    if (!spreadsheet) {
      Logger.log('無法開啟試算表');
      return 0;
    }
    
    const sheet = getOrCreateSheet(spreadsheet, BALANCE_SHEET_NAME);
    if (!sheet) {
      Logger.log('無法建立或取得 Balance 工作表');
      return 0;
    }
    
    const balance = sheet.getRange('B1').getValue();
    return parseFloat(balance) || 0;
  } catch (error) {
    Logger.log('取得餘額錯誤: ' + error.toString());
    return 0;
  }
}

/**
 * 更新餘額
 */
function updateBalance(newBalance) {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getOrCreateSheet(spreadsheet, BALANCE_SHEET_NAME);
    sheet.getRange('B1').setValue(newBalance);
  } catch (error) {
    Logger.log('更新餘額錯誤: ' + error.toString());
    throw error;
  }
}

/**
 * 存入金額
 */
function deposit(amount) {
  if (isNaN(amount) || amount <= 0) {
    return { success: false, balance: getBalance(), message: '無效的金額' };
  }
  
  const currentBalance = getBalance();
  const newBalance = currentBalance + amount;
  updateBalance(newBalance);
  
  return { success: true, balance: newBalance, message: '存入成功' };
}

/**
 * 提交提款申請
 */
function submitWithdrawal(amount, reason) {
  if (isNaN(amount) || amount <= 0) {
    return { success: false, message: '無效的金額' };
  }
  
  try {
    // 檢查 SPREADSHEET_ID 是否已設定
    if (SPREADSHEET_ID === 'YOUR_SPREADSHEET_ID_HERE') {
      return { success: false, message: '請先在 Google Apps Script 中設定 SPREADSHEET_ID' };
    }
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    if (!spreadsheet) {
      return { success: false, message: '無法開啟試算表，請檢查 SPREADSHEET_ID 是否正確' };
    }
    
    let sheet;
    try {
      sheet = getOrCreateSheet(spreadsheet, WITHDRAWALS_SHEET_NAME);
    } catch (error) {
      Logger.log('getOrCreateSheet 錯誤: ' + error.toString());
      return { success: false, message: '無法建立或取得 Withdrawals 工作表: ' + error.toString() };
    }
    
    if (!sheet) {
      Logger.log('sheet 為 null');
      return { success: false, message: '無法建立或取得 Withdrawals 工作表' };
    }
    
    // 取得最後一行的 ID（安全處理）
    let lastRow = 1;
    try {
      lastRow = sheet.getLastRow();
      Logger.log('最後一行: ' + lastRow);
      if (!lastRow || lastRow < 1 || isNaN(lastRow)) {
        lastRow = 1;
      }
    } catch (e) {
      Logger.log('getLastRow 錯誤: ' + e.toString());
      lastRow = 1;
    }
    
    let newId = 1;
    if (lastRow > 1) {
      try {
        // 如果有資料，找最大的 ID 並加 1
        const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        if (ids && ids.length > 0) {
          const validIds = ids.map(row => parseInt(row[0]) || 0).filter(id => id > 0);
          if (validIds.length > 0) {
            const maxId = Math.max(...validIds);
            newId = maxId + 1;
          }
        }
      } catch (e) {
        // 如果讀取 ID 失敗，使用預設值 1
        Logger.log('讀取 ID 錯誤: ' + e.toString());
      }
    }
    
    // 新增一筆待審核的提款申請
    const timestamp = new Date();
    sheet.appendRow([
      newId,
      amount,
      reason,
      '待審核',
      timestamp
    ]);
    
    return { success: true, message: '提款申請已提交', id: newId };
  } catch (error) {
    Logger.log('提交提款申請錯誤: ' + error.toString());
    return { success: false, message: '提交失敗: ' + error.toString() };
  }
}

/**
 * 取得所有待審核的提款申請
 */
function getPendingWithdrawals() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getOrCreateSheet(spreadsheet, WITHDRAWALS_SHEET_NAME);
    const data = sheet.getDataRange().getValues();
    
    // 跳過標題行
    const withdrawals = [];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (row[3] === '待審核') { // 狀態欄位
        withdrawals.push({
          id: row[0],
          amount: row[1],
          reason: row[2],
          status: row[3],
          timestamp: row[4]
        });
      }
    }
    
    return withdrawals;
  } catch (error) {
    Logger.log('取得待審核申請錯誤: ' + error.toString());
    return [];
  }
}

/**
 * 診斷函數 - 檢查所有設定是否正確
 * 可以在 Apps Script 編輯器中執行此函數來檢查設定
 */
function diagnose() {
  const results = {
    spreadsheetId: SPREADSHEET_ID,
    spreadsheetIdSet: SPREADSHEET_ID !== 'YOUR_SPREADSHEET_ID_HERE',
    canOpenSpreadsheet: false,
    balanceSheetExists: false,
    withdrawalsSheetExists: false,
    errors: []
  };
  
  try {
    if (!results.spreadsheetIdSet) {
      results.errors.push('SPREADSHEET_ID 尚未設定');
      Logger.log('❌ SPREADSHEET_ID 尚未設定');
      return results;
    }
    
    Logger.log('正在嘗試開啟試算表: ' + SPREADSHEET_ID);
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    
    if (spreadsheet) {
      results.canOpenSpreadsheet = true;
      Logger.log('✅ 成功開啟試算表');
      
      // 檢查所有工作表
      const allSheets = spreadsheet.getSheets();
      Logger.log('試算表中的所有工作表:');
      allSheets.forEach(sheet => {
        Logger.log('  - ' + sheet.getName());
      });
      
      // 檢查 Balance 工作表
      const balanceSheet = spreadsheet.getSheetByName(BALANCE_SHEET_NAME);
      if (balanceSheet) {
        results.balanceSheetExists = true;
        Logger.log('✅ Balance 工作表存在');
      } else {
        results.errors.push('Balance 工作表不存在');
        Logger.log('❌ Balance 工作表不存在');
      }
      
      // 檢查 Withdrawals 工作表
      const withdrawalsSheet = spreadsheet.getSheetByName(WITHDRAWALS_SHEET_NAME);
      if (withdrawalsSheet) {
        results.withdrawalsSheetExists = true;
        Logger.log('✅ Withdrawals 工作表存在');
      } else {
        results.errors.push('Withdrawals 工作表不存在');
        Logger.log('❌ Withdrawals 工作表不存在');
      }
      
      // 測試 getOrCreateSheet
      try {
        const testSheet = getOrCreateSheet(spreadsheet, BALANCE_SHEET_NAME);
        if (testSheet) {
          Logger.log('✅ getOrCreateSheet 測試成功 (Balance)');
        }
      } catch (error) {
        results.errors.push('getOrCreateSheet 測試失敗: ' + error.toString());
        Logger.log('❌ getOrCreateSheet 測試失敗: ' + error.toString());
      }
      
    } else {
      results.errors.push('無法開啟試算表');
      Logger.log('❌ 無法開啟試算表');
    }
  } catch (error) {
    results.errors.push('診斷過程發生錯誤: ' + error.toString());
    Logger.log('❌ 診斷錯誤: ' + error.toString());
  }
  
  Logger.log('診斷結果: ' + JSON.stringify(results, null, 2));
  return results;
}

/**
 * 核准提款申請
 */
function approveWithdrawal(id) {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getOrCreateSheet(spreadsheet, WITHDRAWALS_SHEET_NAME);
    const data = sheet.getDataRange().getValues();
    
    // 找到對應的申請
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == id && data[i][3] === '待審核') {
        const amount = parseFloat(data[i][1]);
        const currentBalance = getBalance();
        
        if (currentBalance < amount) {
          return { success: false, balance: currentBalance, message: '餘額不足' };
        }
        
        // 更新狀態為已完成
        sheet.getRange(i + 1, 4).setValue('已完成');
        
        // 扣除餘額
        const newBalance = currentBalance - amount;
        updateBalance(newBalance);
        
        return { success: true, balance: newBalance, message: '核准成功' };
      }
    }
    
    return { success: false, balance: getBalance(), message: '找不到該申請' };
  } catch (error) {
    Logger.log('核准提款申請錯誤: ' + error.toString());
    return { success: false, balance: getBalance(), message: '核准失敗: ' + error.toString() };
  }
}
