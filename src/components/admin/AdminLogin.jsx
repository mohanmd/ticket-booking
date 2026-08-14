import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Lock, User, Key, AlertCircle, Compass } from 'lucide-react';

export default function AdminLogin() {
  const { loginAdmin, setAdminTab } = useApp();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('fort2026');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const success = loginAdmin(username, password);
    if (success) {
      setAdminTab('dashboard');
    } else {
      setError('Invalid staff credentials. Use admin / fort2026 for demo access.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 space-y-6">
        
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#c85a32] to-[#d99b26] flex items-center justify-center mx-auto shadow-lg">
            <Compass className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-2xl font-bold font-serif text-slate-900">MUTRAH FORT ADMIN</h1>
          <p className="text-xs text-slate-500 font-medium">Staff Portal & Access Control Administration</p>
        </div>

        {/* Demo Credentials Helper Pill */}
        <div className="p-4 rounded-2xl bg-[#f7f1e5] border border-[#eee0cb] text-xs text-slate-800 space-y-1">
          <div className="font-bold text-[#c85a32] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Prototype Demo Credentials:</span>
          </div>
          <div className="font-mono text-slate-700">
            Username: <strong className="text-slate-900">admin</strong> | Password: <strong className="text-slate-900">fort2026</strong>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Username</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:ring-2 focus:ring-[#c85a32]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Password</label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:ring-2 focus:ring-[#c85a32]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#c85a32] to-[#a84320] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 hover:opacity-90"
          >
            <Lock className="w-4 h-4" />
            <span>Sign In to Admin Portal</span>
          </button>
        </form>

      </div>
    </div>
  );
}
