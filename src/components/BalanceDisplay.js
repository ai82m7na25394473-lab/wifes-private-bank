import React from 'react';

const BalanceDisplay = ({ balance }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-gradient-to-br from-bank-blue to-bank-gold p-8 rounded-2xl shadow-2xl border-4 border-bank-gold">
        <div className="text-center">
          <h2 className="text-white text-2xl font-semibold mb-4">目前總餘額</h2>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
            <p className="text-6xl font-bold text-bank-gold mb-2">
              ${balance.toLocaleString('zh-TW')}
            </p>
            <p className="text-white/80 text-sm">新台幣</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceDisplay;
