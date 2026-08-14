import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Compass, QrCode, Lock, Ticket, CheckCircle2, Smartphone } from 'lucide-react';

export default function Header() {
  const { activeView, setActiveView, adminAuth, setAdminTab } = useApp();

  const isCheckoutStep = ['ticket-select', 'visitor-info', 'summary', 'payment', 'confirmation'].includes(activeView);

  const steps = [
    { id: 'ticket-select', name: 'Tickets', number: 1 },
    { id: 'visitor-info', name: 'Details', number: 2 },
    { id: 'summary', name: 'Review', number: 3 },
    { id: 'payment', name: 'Payment', number: 4 },
    { id: 'confirmation', name: 'Done', number: 5 }
  ];

  const getCurrentStepIndex = () => steps.findIndex(s => s.id === activeView);

  return (
    <header className="sticky top-0 z-40">
      {/* Main Nav */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* Brand */}
            <button
              onClick={() => setActiveView('landing')}
              className="flex items-center gap-3 group select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c85a32] to-[#d99b26] flex items-center justify-center shadow-md transform group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-[15px] font-bold tracking-tight text-slate-900 leading-none">Mutrah Fort</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">Muscat, Sultanate of Oman</div>
              </div>
            </button>

            {/* Center Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { id: 'landing', label: 'Home' },
                { id: 'ticket-select', label: 'Book Tickets', icon: Ticket },
                { id: 'mobile', label: 'Mobile App View', icon: Smartphone, highlight: true },
                { id: 'scanner', label: 'Gate Scanner', icon: QrCode, accent: true },
              ].map(({ id, label, icon: Icon, accent, highlight }) => {
                const active = activeView === id || (id === 'ticket-select' && isCheckoutStep);
                return (
                  <button
                    key={id}
                    onClick={() => setActiveView(id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold transition-all ${
                      active
                        ? accent ? 'bg-emerald-600 text-white' : 'bg-[#c85a32] text-white'
                        : accent
                        ? 'text-emerald-700 hover:bg-emerald-50'
                        : highlight
                        ? 'text-[#c85a32] bg-amber-50 hover:bg-amber-100 border border-amber-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {label}
                    {accent && (
                      <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: Admin CTA */}
            {adminAuth.isLoggedIn ? (
              <button
                onClick={() => { setActiveView('admin'); setAdminTab('dashboard'); }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold bg-[#1e3a5f] text-white hover:bg-[#0f233d] transition-colors shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-[#d99b26]" />
                <span className="hidden sm:inline">Admin Dashboard</span>
              </button>
            ) : (
              <button
                onClick={() => setActiveView('admin')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Staff Login</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Step Progress Bar */}
      {isCheckoutStep && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-2xl mx-auto px-4 py-4">
            <div className="flex items-center gap-0">
              {steps.map((step, idx) => {
                const currentIndex = getCurrentStepIndex();
                const isCompleted = idx < currentIndex;
                const isCurrent = idx === currentIndex;
                const isLast = idx === steps.length - 1;

                return (
                  <React.Fragment key={step.id}>
                    <div className="flex flex-col items-center gap-1.5 relative">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isCompleted
                          ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200'
                          : isCurrent
                          ? 'bg-[#c85a32] text-white shadow-md shadow-[#c85a32]/30 ring-4 ring-[#c85a32]/15'
                          : 'bg-slate-100 text-slate-400 border-2 border-slate-200'
                      }`}>
                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.number}
                      </div>
                      <span className={`text-[11px] font-semibold whitespace-nowrap hidden sm:block ${
                        isCurrent ? 'text-[#c85a32]' : isCompleted ? 'text-emerald-600' : 'text-slate-400'
                      }`}>
                        {step.name}
                      </span>
                    </div>
                    {!isLast && (
                      <div className="flex-1 h-0.5 mx-1 mb-5 rounded-full overflow-hidden bg-slate-200">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-[#c85a32] transition-all duration-500"
                          style={{ width: idx < currentIndex ? '100%' : '0%' }}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
