import React, { useState } from 'react';
import { deposit } from '../services/googleSheets';

const DepositForm = ({ onDepositSuccess }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const depositAmount = parseFloat(amount);
    
    if (isNaN(depositAmount) || depositAmount <= 0) {
      setMessage('請輸入有效的金額');
      return;
    }

    setLoading(true);
    setMessage('');

    const result = await deposit(depositAmount);
    
    if (result.success) {
      setMessage('存入成功！');
      setAmount('');
      onDepositSuccess(result.balance);
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage('存入失敗，請稍後再試');
    }
    
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-2xl font-bold text-bank-blue mb-4">存入金額</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            金額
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
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-bank-gold text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '處理中...' : '存入'}
        </button>
        {message && (
          <p className={`mt-4 text-center ${message.includes('成功') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default DepositForm;
