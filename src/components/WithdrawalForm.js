import React, { useState } from 'react';
import { submitWithdrawal } from '../services/googleSheets';
import { CONFIG } from '../config';

const WithdrawalForm = ({ onWithdrawalSubmitted }) => {
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const withdrawalAmount = parseFloat(amount);
    
    if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
      setMessage('請輸入有效的金額');
      return;
    }

    if (!reason.trim()) {
      setMessage('請輸入提款用途');
      return;
    }

    setLoading(true);
    setMessage('');

    // 先提交到 Google Sheets
    const result = await submitWithdrawal(withdrawalAmount, reason);
    
    if (result.success) {
      setMessage('提款申請已提交！');
      
      // 開啟 WhatsApp 並預填訊息
      const whatsappMessage = `提款申請\n金額：$${withdrawalAmount.toLocaleString('zh-TW')}\n用途：${reason}`;
      const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');
      
      setAmount('');
      setReason('');
      onWithdrawalSubmitted();
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(result.message || '提交失敗，請稍後再試');
    }
    
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-2xl font-bold text-bank-blue mb-4">提款申請</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            提取金額
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-bank-gold focus:outline-none text-lg"
            placeholder="請輸入金額"
            min="0"
            step="0.01"
            required
            disabled={loading}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            用途備註
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-bank-gold focus:outline-none text-lg"
            placeholder="請說明提款用途"
            rows="3"
            required
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-bank-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '處理中...' : '提交申請'}
        </button>
        {message && (
          <p className={`mt-4 text-center ${message.includes('成功') || message.includes('已提交') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default WithdrawalForm;
