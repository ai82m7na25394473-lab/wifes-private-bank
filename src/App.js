import React, { useState, useEffect } from 'react';
import BalanceDisplay from './components/BalanceDisplay';
import DepositForm from './components/DepositForm';
import WithdrawalForm from './components/WithdrawalForm';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import { getBalance } from './services/googleSheets';

function App() {
  const [balance, setBalance] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBalance();
  }, []);

  const loadBalance = async () => {
    setLoading(true);
    const currentBalance = await getBalance();
    setBalance(currentBalance);
    setLoading(false);
  };

  const handleDepositSuccess = (newBalance) => {
    setBalance(newBalance);
  };

  const handleWithdrawalSubmitted = () => {
    // 提款申請提交後，不需要立即更新餘額（因為還在待審核狀態）
    // 但可以選擇重新載入以確保數據同步
    loadBalance();
  };

  const handleApprovalSuccess = (newBalance) => {
    setBalance(newBalance);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="w-full max-w-4xl mx-auto">
        {/* 標題 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">老婆專屬私人銀行</h1>
          <p className="text-white/80">Private Bank System</p>
        </div>

        {/* 餘額顯示 */}
        {loading ? (
          <div className="text-center text-white py-8">載入中...</div>
        ) : (
          <BalanceDisplay balance={balance} />
        )}

        {/* 主要功能區 */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <DepositForm onDepositSuccess={handleDepositSuccess} />
          <WithdrawalForm onWithdrawalSubmitted={handleWithdrawalSubmitted} />
        </div>

        {/* 管理員專區 */}
        {!isAdmin ? (
          <AdminLogin onLogin={setIsAdmin} />
        ) : (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">管理員專區</h2>
              <button
                onClick={() => setIsAdmin(false)}
                className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-all"
              >
                登出
              </button>
            </div>
            <AdminPanel
              isAuthenticated={isAdmin}
              onApprovalSuccess={handleApprovalSuccess}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
