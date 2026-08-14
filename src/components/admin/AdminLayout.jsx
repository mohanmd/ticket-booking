import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  CreditCard, 
  FileSpreadsheet, 
  Settings, 
  LogOut, 
  Compass, 
  ShieldCheck, 
  QrCode, 
  ExternalLink,
  Menu,
  X,
  ShoppingBag
} from 'lucide-react';

export default function AdminLayout({ children }) {
  const { adminTab, setAdminTab, adminAuth, logoutAdmin, setActiveView } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', name: 'Overview', icon: LayoutDashboard },
    { id: 'pos-booking', name: 'Sell Ticket', icon: ShoppingBag },
    { id: 'tickets', name: 'Tickets', icon: Ticket },
    { id: 'visitors', name: 'Visitors', icon: Users },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'reports', name: 'Reports', icon: FileSpreadsheet },
    { id: 'config', name: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar */}
      <aside className={`w-full md:w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-all shadow-sm ${
        sidebarOpen ? 'block' : 'hidden md:flex'
      }`}>
        <div className="p-4 space-y-6">
          
          {/* Admin Brand Badge */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c85a32] to-[#d99b26] flex items-center justify-center text-white shadow-md">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-bold text-sm font-serif text-slate-900">MUTRAH FORT</h2>
                <span className="text-[10px] text-[#c85a32] font-bold uppercase tracking-wider">
                  STAFF DASHBOARD
                </span>
              </div>
            </div>

            <button 
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Role Badge */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs">
            <div className="w-8 h-8 rounded-full bg-[#1e3a5f] text-white flex items-center justify-center font-bold">
              SA
            </div>
            <div>
              <div className="font-bold text-slate-900">{adminAuth.username || 'Admin Staff'}</div>
              <div className="text-[10px] text-emerald-700 font-mono font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                {adminAuth.role || 'Super Admin'}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = adminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setAdminTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all ${
                    isActive 
                      ? 'bg-[#c85a32] text-white shadow-md' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-4 border-t border-slate-100 space-y-2">
          <button
            onClick={() => setActiveView('scanner')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-colors"
          >
            <QrCode className="w-4 h-4 text-emerald-600" />
            <span>Open Gate Scanner</span>
          </button>

          <button
            onClick={() => setActiveView('landing')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Public Booking Website</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 text-xs font-bold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-slate-700 hover:text-slate-900 p-1"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-base font-bold text-slate-900 capitalize font-serif">
              {navItems.find(i => i.id === adminTab)?.name || 'Admin Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-500 font-mono hidden sm:inline">
              System Time: {new Date().toISOString().substring(0, 10)}
            </span>
            <div className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono font-bold text-[10px]">
              ONLINE • LIVE STATE
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
