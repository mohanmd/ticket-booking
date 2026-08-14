import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import TicketSelection from './TicketSelection';
import VisitorInfo from './VisitorInfo';
import BookingSummary from './BookingSummary';
import PaymentPage from './PaymentPage';
import BookingConfirmation from './BookingConfirmation';
import { 
  Smartphone, 
  Home, 
  Ticket, 
  QrCode, 
  User, 
  Compass, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Bell, 
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Lock,
  ArrowLeft
} from 'lucide-react';

export default function MobileAppView() {
  const { bookings, ticketTypes, setActiveView, updateDraft, activeView } = useApp();
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'booking-flow' | 'tickets' | 'qr' | 'profile'
  const [selectedTicketTab, setSelectedTicketTab] = useState('active'); // 'active' | 'history'

  // Latest booking or mock ticket for digital pass
  const validTickets = bookings.filter(b => b.status === 'Valid' || b.status === 'Used');
  const activeTicket = validTickets[0] || {
    ticketNumber: 'MF-2026-8842',
    qrCode: 'MF-2026-8842-QR',
    visitorName: 'Tariq Al-Busaidi',
    ticketType: 'Guided Heritage Tour',
    visitDate: new Date().toISOString().split('T')[0],
    adults: 2,
    children: 1,
    status: 'Valid',
    paymentStatus: 'Success',
    totalAmount: 20.00
  };

  const handleStartBooking = (typeId) => {
    updateDraft({ ticketTypeId: typeId });
    setActiveView('ticket-select');
    setActiveTab('booking-flow');
  };

  const isCheckoutStep = ['ticket-select', 'visitor-info', 'summary', 'payment', 'confirmation'].includes(activeView);

  return (
    <div className="min-h-screen bg-slate-900 py-6 px-4 flex flex-col items-center justify-center font-sans">
      
      {/* Top Banner / Switch Back */}
      <div className="w-full max-w-sm mb-4 flex items-center justify-between text-slate-400 text-xs font-semibold">
        <button 
          onClick={() => setActiveView('landing')} 
          className="flex items-center gap-1.5 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Mobile View</span>
        </button>
        <div className="flex items-center gap-1.5 text-emerald-400">
          <Smartphone className="w-4 h-4" />
          <span>Oman Tourism App Simulator</span>
        </div>
      </div>

      {/* ── MOBILE PHONE FRAME ── */}
      <div className="w-full max-w-[410px] h-[830px] bg-white rounded-[48px] shadow-2xl ring-8 ring-slate-800 overflow-hidden relative flex flex-col border-4 border-slate-700">
        
        {/* Phone Notch & Status Bar */}
        <div className="bg-slate-900 text-white px-7 pt-3 pb-2 flex items-center justify-between text-[12px] font-bold select-none relative z-30 flex-shrink-0">
          <span>9:41</span>
          <div className="w-24 h-4 bg-slate-800 rounded-full absolute left-1/2 -translate-x-1/2 top-2" />
          <div className="flex items-center gap-1.5 text-[11px]">
            <span>5G</span>
            <div className="w-5 h-2.5 border border-white/80 rounded-sm p-0.5 flex items-center">
              <div className="w-full h-full bg-emerald-400 rounded-px" />
            </div>
          </div>
        </div>

        {/* Dynamic Header based on Tab */}
        <div className="bg-gradient-to-r from-[#0f233d] to-[#1e3a5f] text-white p-4 relative z-20 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {activeTab === 'booking-flow' ? (
                <button 
                  onClick={() => setActiveTab('home')}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              ) : (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#c85a32] to-[#d99b26] flex items-center justify-center shadow-sm">
                  <Compass className="w-5 h-5 text-white" />
                </div>
              )}
              <div>
                <h2 className="font-bold text-sm leading-tight text-white">
                  {activeTab === 'booking-flow' ? 'Book Mobile Ticket' : 'Mutrah Fort App'}
                </h2>
                <p className="text-[10px] text-slate-300">Muscat, Sultanate of Oman</p>
              </div>
            </div>

            <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center relative hover:bg-white/20 transition-colors">
              <Bell className="w-4 h-4 text-white" />
              <span className="w-2 h-2 rounded-full bg-[#c85a32] absolute top-1 right-1" />
            </button>
          </div>
        </div>

        {/* ── TAB CONTENT ── */}
        <div className="flex-1 overflow-y-auto bg-slate-50 relative pb-20">

          {/* TAB: MOBILE BOOKING FLOW INLINE */}
          {activeTab === 'booking-flow' && (
            <div className="mobile-checkout-container">
              {activeView === 'ticket-select' && <TicketSelection />}
              {activeView === 'visitor-info' && <VisitorInfo />}
              {activeView === 'summary' && <BookingSummary />}
              {activeView === 'payment' && <PaymentPage />}
              {activeView === 'confirmation' && <BookingConfirmation />}
            </div>
          )}

          {/* TAB 1: MOBILE HOME SCREEN */}
          {activeTab === 'home' && (
            <div className="p-4 space-y-5">
              
              {/* Quick Hero Banner */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#c85a32] to-[#a84320] text-white p-5 shadow-md space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-bold tracking-wider uppercase">
                  <Sparkles className="w-3 h-3 text-[#d99b26]" /> Official App Pass
                </div>
                <h3 className="text-xl font-bold leading-tight">Explore 16th Century Heritage Ramparts</h3>
                <p className="text-[12px] text-white/90 leading-relaxed">Book instant digital entry passes with fast-track QR scanner gate access.</p>
                <button
                  onClick={() => handleStartBooking('general')}
                  className="w-full py-3 rounded-2xl bg-white text-[#c85a32] font-bold text-xs shadow-md flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
                >
                  <Ticket className="w-4 h-4" />
                  Book Ticket Inside Mobile App
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Info Bar */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-[#d99b26]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Hours Today</div>
                    <div className="text-xs font-bold text-slate-800">8 AM – 8 PM</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Gate Entry</div>
                    <div className="text-xs font-bold text-slate-800">Instant QR</div>
                  </div>
                </div>
              </div>

              {/* Admission Passes Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">Select Admission Pass</h4>
                  <span className="text-[11px] font-semibold text-[#c85a32]">4 Passes</span>
                </div>

                <div className="space-y-2.5">
                  {ticketTypes.map(t => (
                    <div key={t.id} className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-slate-900">{t.name}</span>
                          {t.badge && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-[#d99b26] border border-amber-200">{t.badge}</span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{t.description}</p>
                        <div className="text-xs font-bold text-[#c85a32] mt-1">{t.priceAdult.toFixed(2)} OMR</div>
                      </div>

                      <button
                        onClick={() => handleStartBooking(t.id)}
                        className="px-3.5 py-2 rounded-xl bg-[#c85a32] text-white font-bold text-[11px] flex-shrink-0 hover:bg-[#a84320] transition-colors"
                      >
                        Book Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: MY TICKETS SCREEN */}
          {activeTab === 'tickets' && (
            <div className="p-4 space-y-4">
              
              {/* Ticket sub-tabs */}
              <div className="flex rounded-xl bg-slate-200 p-1 text-xs font-bold">
                <button
                  onClick={() => setSelectedTicketTab('active')}
                  className={`flex-1 py-1.5 rounded-lg transition-all ${selectedTicketTab === 'active' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
                >
                  Active Passes ({validTickets.length || 1})
                </button>
                <button
                  onClick={() => setSelectedTicketTab('history')}
                  className={`flex-1 py-1.5 rounded-lg transition-all ${selectedTicketTab === 'history' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
                >
                  History
                </button>
              </div>

              {selectedTicketTab === 'active' ? (
                <div className="space-y-4">
                  {/* Digital Ticket Card */}
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden relative">
                    <div className="bg-[#0f233d] p-4 text-white flex justify-between items-center">
                      <div>
                        <span className="text-[9px] uppercase font-bold text-[#d99b26] tracking-widest">Entry Pass</span>
                        <h4 className="font-bold text-sm">{activeTicket.ticketType}</h4>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-bold text-[10px]">
                        {activeTicket.status}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col items-center text-center space-y-3">
                      {/* Real QR */}
                      <div className="p-3 bg-white rounded-2xl border-2 border-slate-900 shadow-inner">
                        <QRCodeSVG value={activeTicket.qrCode} size={150} />
                      </div>

                      <div className="font-mono text-xs font-bold tracking-wider text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">
                        {activeTicket.ticketNumber}
                      </div>

                      <div className="w-full border-t border-slate-100 pt-3 grid grid-cols-2 gap-2 text-left text-[11px]">
                        <div>
                          <span className="text-slate-400 block">Visitor</span>
                          <span className="font-bold text-slate-800">{activeTicket.visitorName}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Visit Date</span>
                          <span className="font-bold text-slate-800">{activeTicket.visitDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex gap-2">
                      <button 
                        onClick={() => setActiveTab('qr')} 
                        className="flex-1 py-2 rounded-xl bg-[#c85a32] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                      >
                        <QrCode className="w-3.5 h-3.5" /> Scan at Gate
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs space-y-2">
                  <Clock className="w-8 h-8 mx-auto text-slate-300" />
                  <p>No past expired tickets found.</p>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: GATE SCANNER SCREEN */}
          {activeTab === 'qr' && (
            <div className="p-4 space-y-4 text-center">
              <div className="bg-[#0f233d] text-white p-4 rounded-2xl space-y-1">
                <h4 className="font-bold text-sm">Gate Scanner View</h4>
                <p className="text-[11px] text-slate-300">Hold phone near turnstile optical barcode reader</p>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-md space-y-4 flex flex-col items-center">
                <div className="p-4 bg-white rounded-2xl border-4 border-[#c85a32] shadow-lg relative">
                  <QRCodeSVG value={activeTicket.qrCode} size={180} />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#c85a32]/20 to-transparent pointer-events-none animate-pulse" />
                </div>

                <div className="space-y-1">
                  <div className="text-sm font-bold text-slate-900">{activeTicket.ticketNumber}</div>
                  <div className="text-xs text-emerald-600 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Ready for Entrance Turnstile
                  </div>
                </div>

                <div className="w-full text-left bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] space-y-1">
                  <div className="flex justify-between text-slate-600">
                    <span>Ticket Type:</span> <strong className="text-slate-900">{activeTicket.ticketType}</strong>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Visitors:</span> <strong className="text-slate-900">{activeTicket.adults} Adult(s)</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PROFILE SCREEN */}
          {activeTab === 'profile' && (
            <div className="p-4 space-y-4">
              <div className="p-4 bg-white rounded-3xl border border-slate-200 shadow-sm flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#c85a32] to-[#d99b26] flex items-center justify-center text-white font-bold text-base shadow-sm">
                  TA
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Tariq Al-Busaidi</h4>
                  <p className="text-[11px] text-slate-500">tariq@example.om · +968 9123 4567</p>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100 text-xs font-semibold text-slate-700">
                <button onClick={() => setActiveTab('tickets')} className="w-full p-4 flex items-center justify-between hover:bg-slate-50">
                  <span className="flex items-center gap-2.5"><Ticket className="w-4 h-4 text-[#c85a32]" /> My Purchased Tickets</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                <button onClick={() => setActiveView('scanner')} className="w-full p-4 flex items-center justify-between hover:bg-slate-50">
                  <span className="flex items-center gap-2.5"><QrCode className="w-4 h-4 text-emerald-600" /> Turnstile Scanner Demo</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                <button onClick={() => setActiveView('admin')} className="w-full p-4 flex items-center justify-between hover:bg-slate-50">
                  <span className="flex items-center gap-2.5"><Lock className="w-4 h-4 text-blue-600" /> Staff Admin Portal</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* ── MOBILE BOTTOM NAVIGATION TAB BAR ── */}
        <div className="absolute bottom-0 inset-x-0 bg-white border-t border-slate-200 px-6 py-2 flex items-center justify-between z-30 shadow-lg">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'tickets', label: 'My Tickets', icon: Ticket },
            { id: 'qr', label: 'Pass QR', icon: QrCode },
            { id: 'profile', label: 'Profile', icon: User },
          ].map(({ id, label, icon: Icon }) => {
            const active = activeTab === id || (activeTab === 'booking-flow' && id === 'home');
            return (
              <button
                key={id}
                onClick={() => {
                  if (id === 'home') setActiveTab('home');
                  else setActiveTab(id);
                }}
                className={`flex flex-col items-center gap-1 transition-all ${
                  active ? 'text-[#c85a32]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'scale-110' : ''} transition-transform`} />
                <span className="text-[10px] font-bold leading-none">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Home Indicator Bar */}
        <div className="bg-white pb-2 pt-1 flex justify-center z-30">
          <div className="w-32 h-1 bg-slate-300 rounded-full" />
        </div>

      </div>

    </div>
  );
}
