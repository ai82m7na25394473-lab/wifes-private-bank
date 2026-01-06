import React, { useState, useEffect } from 'react';
import { getPendingWithdrawals, approveWithdrawal } from '../services/googleSheets';
import confetti from 'canvas-confetti';

const AdminPanel = ({ isAuthenticated, onApprovalSuccess }) => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [approvingId, setApprovingId] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadPendingWithdrawals();
      // 每 5 秒自動重新載入
      const interval = setInterval(loadPendingWithdrawals, 5000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  const loadPendingWithdrawals = async () => {
    setLoading(true);
    const data = await getPendingWithdrawals();
    setWithdrawals(data);
    setLoading(false);
  };

  const handleApprove = async (id, amount) => {
    setApprovingId(id);
    const result = await approveWithdrawal(id);
    
    if (result.success) {
      // 觸發煙火特效
      triggerConfetti();
      
      // 重新載入待審核列表
      await loadPendingWithdrawals();
      
      // 通知父元件更新餘額
      onApprovalSuccess(result.balance);
    }
    
    setApprovingId(null);
  };

  const triggerConfetti = () => {
    // 專業的煙火特效
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // 使用金色和藍色主題
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    // 額外的金色彩帶效果
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#FFD700', '#FFA500']
      });
    }, 500);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
      <h3 className="text-2xl font-bold text-bank-blue mb-4">審批專區</h3>
      
      {loading && withdrawals.length === 0 ? (
        <p className="text-center text-gray-500 py-8">載入中...</p>
      ) : withdrawals.length === 0 ? (
        <p className="text-center text-gray-500 py-8">目前沒有待審核的申請</p>
      ) : (
        <div className="space-y-4">
          {withdrawals.map((withdrawal) => (
            <div
              key={withdrawal.id}
              className="border-2 border-gray-200 rounded-lg p-4 hover:border-bank-gold transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-lg font-semibold text-bank-blue">
                    金額：${parseFloat(withdrawal.amount).toLocaleString('zh-TW')}
                  </p>
                  <p className="text-gray-600 mt-1">
                    用途：{withdrawal.reason}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    申請時間：{new Date(withdrawal.timestamp).toLocaleString('zh-TW')}
                  </p>
                </div>
                <button
                  onClick={() => handleApprove(withdrawal.id, withdrawal.amount)}
                  disabled={approvingId === withdrawal.id}
                  className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {approvingId === withdrawal.id ? '處理中...' : '核准'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
