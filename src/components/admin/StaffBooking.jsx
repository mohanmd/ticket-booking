import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Ticket, 
  Calendar, 
  User, 
  Users, 
  Plus, 
  Minus, 
  CheckCircle2, 
  AlertCircle,
  CreditCard,
  Banknote,
  Printer,
  Sparkles,
  QrCode,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function StaffBooking() {
  const { ticketTypes, systemConfig, closedDates, finalizeBooking } = useApp();

  const [selectedTypeId, setSelectedTypeId] = useState(ticketTypes[0]?.id || 'general');
  const [visitorName, setVisitorName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [nationality, setNationality] = useState('Oman');
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Card'); // 'Card' | 'Cash'
  const [cashTendered, setCashTendered] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);
  const [error, setError] = useState('');

  const selectedTicket = ticketTypes.find(t => t.id === selectedTypeId) || ticketTypes[0];

  let subtotal = 0;
  if (selectedTicket.id === 'family') {
    subtotal = selectedTicket.priceAdult;
  } else {
    subtotal = (selectedTicket.priceAdult * adults) + (selectedTicket.priceChild * children);
  }
  const taxAmount = subtotal * (systemConfig.taxRatePercent / 100);
  const totalAmount = subtotal + taxAmount;

  const changeDue = paymentMethod === 'Cash' && parseFloat(cashTendered) > totalAmount
    ? (parseFloat(cashTendered) - totalAmount).toFixed(2)
    : '0.00';

  const handleIssueTicket = (e) => {
    e.preventDefault();
    setError('');

    if (!visitorName.trim()) {
      setError('Please enter visitor name.');
      return;
    }
    if (paymentMethod === 'Cash' && (parseFloat(cashTendered) || 0) < totalAmount) {
      setError(`Cash tendered must be at least ${totalAmount.toFixed(2)} OMR.`);
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);

      // Create booking directly into state via finalizeBooking
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const ticketNum = `MF-POS-${randomSuffix}`;
      const payRef = paymentMethod === 'Cash' ? `POS-CASH-${Date.now().toString().slice(-6)}` : `POS-CARD-${Date.now().toString().slice(-6)}`;

      const newBooking = {
        ticketNumber: ticketNum,
        qrCode: `${ticketNum}-QR`,
        visitorName: visitorName || 'Walk-in Visitor',
        nationality: nationality || 'Oman',
        email: email || 'pos-counter@mutrahfort.om',
        mobile: mobileNumber ? `+968 ${mobileNumber}` : '+968 Counter',
        adults: adults,
        children: children,
        visitDate: visitDate,
        ticketType: selectedTicket.name,
        quantity: adults + children,
        subtotal: subtotal,
        totalAmount: totalAmount,
        status: 'Valid',
        paymentStatus: 'Success',
        paymentMethod: paymentMethod, // 'Card' or 'Cash'
        paymentReference: payRef,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };

      setCreatedBooking(newBooking);
    }, 600);
  };

  const handleResetForm = () => {
    setCreatedBooking(null);
    setVisitorName('');
    setEmail('');
    setMobileNumber('');
    setAdults(1);
    setChildren(0);
    setCashTendered('');
    setError('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Counter Ticket Sale</h1>
          <p className="text-xs text-slate-500">Sell instant entrance tickets for visitors at the gate.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Counter Ready
          </span>
        </div>
      </div>

      {createdBooking ? (
        /* Success POS Receipt Card */
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-6 animate-fade-in">
          {/* Step Progress Bar - Complete */}
          <div className="flex items-center justify-between px-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</div>
              <span>1. Ticket Package</span>
            </div>
            <div className="h-0.5 flex-1 mx-2 bg-emerald-500"></div>
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</div>
              <span>2. Visitor Details</span>
            </div>
            <div className="h-0.5 flex-1 mx-2 bg-emerald-500"></div>
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</div>
              <span>3. Payment & Issue</span>
            </div>
          </div>
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Ticket Issued Successfully</h2>
            <p className="text-xs text-slate-500">POS Reference: <span className="font-mono font-bold text-slate-800">{createdBooking.paymentReference}</span></p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-xs">
              <span className="text-slate-500">Ticket Number</span>
              <span className="font-mono font-bold text-[#c85a32] text-sm">{createdBooking.ticketNumber}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Visitor</span>
              <span className="font-semibold text-slate-900">{createdBooking.visitorName}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Ticket Package</span>
              <span className="font-semibold text-slate-900">{createdBooking.ticketType}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">
                {createdBooking.paymentMethod} Payment
              </span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-200 font-bold">
              <span className="text-slate-900">Total Collected</span>
              <span className="text-base text-slate-900">{createdBooking.totalAmount.toFixed(2)} OMR</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="flex-1 py-3.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
            >
              <Printer className="w-4 h-4" /> Print Thermal Receipt
            </button>
            <button
              onClick={handleResetForm}
              className="flex-1 py-3.5 rounded-xl bg-[#c85a32] text-white font-bold text-xs hover:bg-[#a84320] transition-colors"
            >
              Issue Another Ticket
            </button>
          </div>
        </div>
      ) : (
        /* Staff POS Booking Form */
        <div className="space-y-6">
          {/* Step Progress Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#c85a32] text-white flex items-center justify-center font-bold text-sm shadow-sm">1</div>
              <div>
                <div className="text-xs font-bold text-slate-900">Step 1: Choose Ticket</div>
                <div className="text-[11px] text-slate-500">Pick ticket type & group size</div>
              </div>
            </div>
            <div className="hidden md:block h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm">2</div>
              <div>
                <div className="text-xs font-bold text-slate-900">Step 2: Visitor Details</div>
                <div className="text-[11px] text-slate-500">Enter name and phone</div>
              </div>
            </div>
            <div className="hidden md:block h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm">3</div>
              <div>
                <div className="text-xs font-bold text-slate-900">Step 3: Pay & Print</div>
                <div className="text-[11px] text-slate-500">Choose Cash or Card</div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">

          {/* Left Form */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
            <h2 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3">Walk-in Visitor Information</h2>

            <form onSubmit={handleIssueTicket} className="space-y-4">
              {/* Ticket Type Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Select Ticket Package</label>
                <div className="grid grid-cols-2 gap-2">
                  {ticketTypes.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTypeId(t.id)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        selectedTypeId === t.id
                          ? 'border-[#c85a32] bg-[#c85a32]/5 ring-2 ring-[#c85a32]/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-xs text-slate-900">{t.name}</div>
                      <div className="text-[11px] font-bold text-[#c85a32] mt-0.5">{t.priceAdult.toFixed(2)} OMR</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Visitor Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Visitor Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Salim Al-Harthy / Walk-in Visitor"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#c85a32] text-xs font-semibold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Contact Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="visitor@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#c85a32] text-xs font-semibold text-slate-900"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Mobile (Optional)</label>
                  <input
                    type="tel"
                    placeholder="9123 4567"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#c85a32] text-xs font-semibold text-slate-900"
                  />
                </div>
              </div>

              {/* Visitor Quantity Steppers */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-xs text-slate-900">Adults</div>
                    <div className="text-[10px] text-slate-400">16+ yrs</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setAdults(Math.max(1, adults - 1))} className="w-7 h-7 rounded-full bg-white border border-slate-300 font-bold">-</button>
                    <span className="font-bold text-xs">{adults}</span>
                    <button type="button" onClick={() => setAdults(adults + 1)} className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold">+</button>
                  </div>
                </div>

                {selectedTicket.id !== 'family' && (
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-xs text-slate-900">Children</div>
                      <div className="text-[10px] text-slate-400">6–15 yrs</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setChildren(Math.max(0, children - 1))} className="w-7 h-7 rounded-full bg-white border border-slate-300 font-bold">-</button>
                      <span className="font-bold text-xs">{children}</span>
                      <button type="button" onClick={() => setChildren(children + 1)} className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold">+</button>
                    </div>
                  </div>
                )}
              </div>

              {/* PAYMENT METHOD SELECTION: CASH vs CARD */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Payment Method *</label>
                <div className="grid grid-cols-2 gap-3">
                  {/* Card Payment Method */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Card')}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                      paymentMethod === 'Card'
                        ? 'border-[#c85a32] bg-[#c85a32]/10 ring-2 ring-[#c85a32]/20 font-bold text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${paymentMethod === 'Card' ? 'bg-[#c85a32] text-white' : 'bg-slate-100 text-slate-500'}`}>
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold">Card Payment</div>
                      <div className="text-[10px] text-slate-400">POS Terminal</div>
                    </div>
                  </button>

                  {/* Cash Payment Method */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash')}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                      paymentMethod === 'Cash'
                        ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/20 font-bold text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${paymentMethod === 'Cash' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      <Banknote className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold">Cash Payment</div>
                      <div className="text-[10px] text-slate-400">Physical OMR</div>
                    </div>
                  </button>
                </div>

                {/* Cash Tendered Input if Cash selected */}
                {paymentMethod === 'Cash' && (
                  <div className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-emerald-900">Cash Tendered (OMR)</label>
                      <span className="text-[11px] font-bold text-emerald-700">Change Due: {changeDue} OMR</span>
                    </div>
                    <input
                      type="number"
                      step="0.5"
                      placeholder={`e.g. ${(totalAmount + 2).toFixed(2)}`}
                      value={cashTendered}
                      onChange={(e) => setCashTendered(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-emerald-300 text-sm font-bold font-mono text-emerald-950 bg-white"
                    />
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-600 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 rounded-2xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? 'Issuing Ticket...' : `Complete Sale (${totalAmount.toFixed(2)} OMR)`}
              </button>
            </form>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 sticky top-4">
              <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">POS Sale Summary</h3>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Package</span>
                  <span className="font-bold text-slate-900">{selectedTicket.name}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Adults ({adults})</span>
                  <span className="font-semibold">{(selectedTicket.priceAdult * adults).toFixed(2)} OMR</span>
                </div>
                {children > 0 && selectedTicket.id !== 'family' && (
                  <div className="flex justify-between text-slate-600">
                    <span>Children ({children})</span>
                    <span className="font-semibold">{(selectedTicket.priceChild * children).toFixed(2)} OMR</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Tax ({systemConfig.taxRatePercent}%)</span>
                  <span className="font-semibold">{taxAmount.toFixed(2)} OMR</span>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-bold text-slate-900">Total Due</span>
                  <span className="text-2xl font-bold text-[#c85a32]">{totalAmount.toFixed(2)} <span className="text-xs text-slate-500 font-normal">OMR</span></span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600">
                  Selected Method: <strong className="text-slate-900">{paymentMethod} Payment</strong>
                </div>
              </div>
            </div>
          </div>

          </div>
        </div>
      )}

    </div>
  );
}
