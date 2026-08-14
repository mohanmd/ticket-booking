import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CreditCard, 
  Banknote,
  Lock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  ArrowLeft, 
  ShieldCheck, 
  RefreshCw,
  Sparkles,
  Sliders
} from 'lucide-react';

export default function PaymentPage() {
  const { bookingDraft, updateDraft, ticketTypes, systemConfig, finalizeBooking, setActiveView } = useApp();

  // Local card states (visual only)
  const [cardName, setCardName] = useState(bookingDraft.visitorName || '');
  const [cardNumber, setCardNumber] = useState('4532 8812 9901 3420');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvv, setCardCvv] = useState('482');

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null); // null | { success: boolean, reason?: string, booking?: object }

  const selectedTicket = ticketTypes.find(t => t.id === bookingDraft.ticketTypeId) || ticketTypes[0];

  let subtotal = 0;
  if (selectedTicket.id === 'family') {
    subtotal = selectedTicket.priceAdult;
  } else {
    subtotal = (selectedTicket.priceAdult * bookingDraft.adults) + (selectedTicket.priceChild * (bookingDraft.children || 0));
  }
  const taxAmount = subtotal * (systemConfig.taxRatePercent / 100);
  const totalAmount = subtotal + taxAmount;

  const handlePayNow = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setPaymentResult(null);

    // Simulate 1 second payment gateway processing delay
    setTimeout(() => {
      setIsProcessing(false);
      const res = finalizeBooking();
      if (!res.success) {
        setPaymentResult(res);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#eee0cb] pb-6">
          <div>
            <span className="text-xs font-bold text-[#c85a32] uppercase tracking-wider">STEP 4 OF 4</span>
            <h1 className="text-3xl font-extrabold text-[#0f233d] font-serif mt-1">Payment Gateway</h1>
            <p className="text-slate-600 text-sm">Secure checkout processed via Omani Payment Network (Thawani / BenefitPay).</p>
          </div>

          <button
            onClick={() => setActiveView('summary')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-[#eee0cb] hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Summary</span>
          </button>
        </div>

        {/* DEMO PROMPT TOOLBAR: Interactive Simulation Outcome Switcher */}
        <div className="bg-[#0f233d] text-white p-5 rounded-2xl shadow-lg border border-[#2b4c7e] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#d99b26] font-bold text-xs uppercase tracking-wider">
              <Sliders className="w-4 h-4" />
              <span>Demo Gateway Controller</span>
            </div>
            <span className="text-[10px] bg-white/10 text-slate-300 px-2 py-0.5 rounded">
              Prototype Mode
            </span>
          </div>

          <p className="text-xs text-slate-300">
            Select the simulated outcome before clicking <strong>"Pay Now"</strong> to demonstrate all 3 required payment states:
          </p>

          <div className="grid sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                updateDraft({ paymentOutcomeChoice: 'Success' });
                setPaymentResult(null);
              }}
              className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                bookingDraft.paymentOutcomeChoice === 'Success'
                  ? 'bg-[#10b981] border-[#10b981] text-white ring-2 ring-emerald-300 shadow-md'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              1. Success (Approve)
            </button>

            <button
              type="button"
              onClick={() => {
                updateDraft({ paymentOutcomeChoice: 'Failed' });
                setPaymentResult(null);
              }}
              className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                bookingDraft.paymentOutcomeChoice === 'Failed'
                  ? 'bg-red-600 border-red-600 text-white ring-2 ring-red-300 shadow-md'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <XCircle className="w-4 h-4" />
              2. Failed (Declined)
            </button>

            <button
              type="button"
              onClick={() => {
                updateDraft({ paymentOutcomeChoice: 'Cancelled' });
                setPaymentResult(null);
              }}
              className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                bookingDraft.paymentOutcomeChoice === 'Cancelled'
                  ? 'bg-amber-600 border-amber-600 text-white ring-2 ring-amber-300 shadow-md'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              3. Cancelled (Abort)
            </button>
          </div>
        </div>

        {/* Payment Error / Cancellation States */}
        {paymentResult && paymentResult.reason === 'Failed' && (
          <div className="p-6 rounded-2xl bg-red-50 border-2 border-red-300 text-red-800 space-y-4 shadow-lg animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-red-900">Payment Transaction Declined</h3>
                <p className="text-xs text-red-700">Error Code: ERR_CARD_DECLINED_BANK_05</p>
              </div>
            </div>
            <p className="text-xs text-red-700 leading-relaxed">
              Your card issuer declined the charge of <strong>{totalAmount.toFixed(2)} OMR</strong>. Please verify your card details, ensure sufficient funds, or select a different payment card.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setPaymentResult(null)}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Retry Payment
              </button>

              <button
                onClick={() => setActiveView('summary')}
                className="px-5 py-2.5 rounded-xl bg-white border border-red-300 text-red-800 hover:bg-red-50 font-bold text-xs"
              >
                Return to Summary
              </button>
            </div>
          </div>
        )}

        {paymentResult && paymentResult.reason === 'Cancelled' && (
          <div className="p-6 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 space-y-4 shadow-lg animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-amber-950">Payment Session Cancelled</h3>
                <p className="text-xs text-amber-800">The user cancelled the checkout transaction.</p>
              </div>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              No charges were made to your account. You can return to your booking summary to review your ticket selection or try another payment method.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setActiveView('summary')}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs"
              >
                Return to Summary
              </button>
              
              <button
                onClick={() => setPaymentResult(null)}
                className="px-5 py-2.5 rounded-xl bg-white border border-amber-300 text-amber-900 font-bold text-xs"
              >
                Try Payment Again
              </button>
            </div>
          </div>
        )}

        {/* Main Mock Payment Form */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-7">
            <form onSubmit={handlePayNow} className="bg-white p-8 rounded-2xl border border-[#eee0cb] shadow-md space-y-6">
              
              {/* Payment Method Selector (Card / Cash) */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => updateDraft({ selectedPaymentMethod: 'Card' })}
                    className={`p-3.5 rounded-xl border-2 flex items-center justify-center gap-2.5 transition-all ${
                      (bookingDraft.selectedPaymentMethod || 'Card') === 'Card'
                        ? 'border-[#c85a32] bg-[#c85a32]/10 text-[#c85a32] font-bold shadow-sm'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span className="text-xs font-bold">Credit / Debit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateDraft({ selectedPaymentMethod: 'Cash' })}
                    className={`p-3.5 rounded-xl border-2 flex items-center justify-center gap-2.5 transition-all ${
                      bookingDraft.selectedPaymentMethod === 'Cash'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold shadow-sm'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <Banknote className="w-4 h-4" />
                    <span className="text-xs font-bold">Cash at Gate Counter</span>
                  </button>
                </div>
              </div>

              {(bookingDraft.selectedPaymentMethod || 'Card') === 'Card' ? (
                <>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 pt-2">
                    <h2 className="text-sm font-bold text-[#0f233d] flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#c85a32]" />
                      Card Payment Details
                    </h2>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Lock className="w-3.5 h-3.5 text-[#10b981]" />
                      <span>256-bit SSL Encrypted</span>
                    </div>
                  </div>

                  {/* Name on Card */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      required
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#c85a32] text-sm font-semibold text-slate-900"
                    />
                  </div>
                </>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                    <Banknote className="w-5 h-5 text-emerald-600" />
                    Pay Cash upon Arrival
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Your QR reservation ticket will be reserved immediately. Present your reference code at the Mutrah Fort main ticketing window to pay <strong>{totalAmount.toFixed(2)} OMR</strong> in Cash and receive instant turnstile entry pass.
                  </p>
                </div>
              )}

              {/* Card Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                  Card Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#c85a32] text-sm font-mono text-slate-900 tracking-wider"
                  />
                  <div className="absolute right-3 top-3 flex items-center gap-1">
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">VISA</span>
                    <span className="text-[10px] font-bold bg-orange-100 text-orange-800 px-2 py-0.5 rounded">MC</span>
                  </div>
                </div>
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                    Expiry Date (MM/YY)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#c85a32] text-sm font-mono text-slate-900 text-center"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                    Security Code (CVV)
                  </label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#c85a32] text-sm font-mono text-slate-900 text-center"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#c85a32] to-[#a84320] hover:from-[#a84320] hover:to-[#883418] text-white font-bold text-base tracking-wide uppercase transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin text-white" />
                      <span>Processing Gateway Authorization...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>Pay {totalAmount.toFixed(2)} OMR Now</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

          {/* Right Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-[#eee0cb] shadow-md space-y-4">
              <h3 className="font-bold text-[#0f233d] font-serif border-b border-slate-100 pb-3">
                Order Summary
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Visitor:</span>
                  <span className="font-semibold text-slate-900">{bookingDraft.visitorName}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Ticket:</span>
                  <span className="font-semibold text-slate-900">{selectedTicket.name}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Date:</span>
                  <span className="font-semibold text-slate-900">{bookingDraft.visitDate}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Visitors:</span>
                  <span className="font-semibold text-slate-900">{bookingDraft.adults} Adult(s), {bookingDraft.children || 0} Child(ren)</span>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-bold text-slate-900">Total Charge:</span>
                  <span className="text-2xl font-extrabold text-[#c85a32] font-serif">
                    {totalAmount.toFixed(2)} <span className="text-xs font-semibold text-slate-600">OMR</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
