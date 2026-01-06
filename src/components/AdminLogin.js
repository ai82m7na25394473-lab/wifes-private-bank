import React, { useState } from 'react';
import { CONFIG } from '../config';

const AdminLogin = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === CONFIG.ADMIN_PASSWORD) {
      setError('');
      onLogin(true);
    } else {
      setError('密碼錯誤');
      setPassword('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-2xl font-bold text-bank-blue mb-4">管理員登入</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            密碼
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-bank-gold focus:outline-none"
            placeholder="請輸入管理員密碼"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-bank-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all"
        >
          登入
        </button>
        {error && (
          <p className="mt-4 text-center text-red-600">{error}</p>
        )}
      </form>
    </div>
  );
};

export default AdminLogin;
