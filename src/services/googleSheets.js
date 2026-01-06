import { CONFIG } from '../config';

/**
 * Google Sheets API 服務
 * 所有與 Google Sheets 的互動都透過這個服務
 */

// 取得目前總餘額
export const getBalance = async () => {
  try {
    const response = await fetch(`${CONFIG.GOOGLE_SCRIPT_URL}?action=getBalance`);
    const data = await response.json();
    return data.balance || 0;
  } catch (error) {
    console.error('取得餘額失敗:', error);
    return 0;
  }
};

// 存入金額
export const deposit = async (amount) => {
  try {
    const response = await fetch(`${CONFIG.GOOGLE_SCRIPT_URL}?action=deposit&amount=${amount}`);
    const data = await response.json();
    return { success: data.success, balance: data.balance };
  } catch (error) {
    console.error('存入失敗:', error);
    return { success: false, balance: 0 };
  }
};

// 提交提款申請
export const submitWithdrawal = async (amount, reason) => {
  try {
    const response = await fetch(
      `${CONFIG.GOOGLE_SCRIPT_URL}?action=withdraw&amount=${amount}&reason=${encodeURIComponent(reason)}`
    );
    const data = await response.json();
    return { success: data.success, message: data.message };
  } catch (error) {
    console.error('提交提款申請失敗:', error);
    return { success: false, message: '提交失敗，請稍後再試' };
  }
};

// 取得所有待審核的提款申請
export const getPendingWithdrawals = async () => {
  try {
    const response = await fetch(`${CONFIG.GOOGLE_SCRIPT_URL}?action=getPending`);
    const data = await response.json();
    return data.withdrawals || [];
  } catch (error) {
    console.error('取得待審核申請失敗:', error);
    return [];
  }
};

// 核准提款申請
export const approveWithdrawal = async (id) => {
  try {
    const response = await fetch(`${CONFIG.GOOGLE_SCRIPT_URL}?action=approve&id=${id}`);
    const data = await response.json();
    return { success: data.success, balance: data.balance, message: data.message };
  } catch (error) {
    console.error('核准失敗:', error);
    return { success: false, balance: 0, message: '核准失敗，請稍後再試' };
  }
};
