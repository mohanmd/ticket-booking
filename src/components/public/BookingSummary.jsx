import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Ticket, 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Edit3, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft,
  Info
} from 'lucide-react';

export default function BookingSummary() {
  const { bookingDraft, ticketTypes, systemConfig, setActiveView } = useApp();

  const selectedTicket = ticketTypes.find(t => t.id === bookingDraft.ticketTypeId) || ticketTypes[0];

  let subtotal = 0;
  if (selectedTicket.id === 'family') {
    subtotal = selectedTicket.priceAdult;
  } else {
    subtotal = (selectedTicket.priceAdult * bookingDraft.adults) + (selectedTicket.priceChild * (bookingDraft.children || 0));
  }

  const taxAmount = subtotal * (systemConfig.taxRatePercent / 100);
  const totalAmount = subtotal + taxAmount;

  return (
    <div className="min-h-screen bg-[#fdfbf7] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#eee0cb] pb-6">
          <div>
            <span className="text-xs font-bold text-[#c85a32] uppercase tracking-wider">STEP 3 OF 4</span>
            <h1 className="text-3xl font-extrabold text-[#0f233d] font-serif mt-1">Review Booking Summary</h1>
            <p className="text-slate-600 text-sm">Please verify your ticket details and visitor information before payment.</p>
          </div>

          <button
            onClick={() => setActiveView('visitor-info')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-[#eee0cb] hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Edit Visitor Info</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Recap Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Ticket & Visit Details Card */}
            <div className="bg-white p-6 rounded-2xl border border-[#eee0cb] shadow-md space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <h3 className="font-bold text-[#0f233d] font-serif flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-[#c85a32]" />
                  Ticket Selection Details
                </h3>
                <button
                  onClick={() => setActiveView('ticket-select')}
                  className="text-xs font-semibold text-[#c85a32] hover:underline flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block mb-0.5">Ticket Type</span>
                  <span className="font-bold text-slate-900 text-sm">{selectedTicket.name}</span>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">Visit Date</span>
                  <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#1e3a5f]" />
                    {bookingDraft.visitDate}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">Adult Visitors</span>
                  <span className="font-semibold text-slate-800">{bookingDraft.adults} Person(s)</span>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">Child Visitors</span>
                  <span className="font-semibold text-slate-800">{bookingDraft.children || 0} Person(s)</span>
                </div>
              </div>
            </div>

            {/* Visitor Details Card */}
            <div className="bg-white p-6 rounded-2xl border border-[#eee0cb] shadow-md space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <h3 className="font-bold text-[#0f233d] font-serif flex items-center gap-2">
                  <User className="w-5 h-5 text-[#c85a32]" />
                  Primary Visitor Information
                </h3>
                <button
                  onClick={() => setActiveView('visitor-info')}
                  className="text-xs font-semibold text-[#c85a32] hover:underline flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block mb-0.5">Full Name</span>
                  <span className="font-bold text-slate-900 text-sm">{bookingDraft.visitorName}</span>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">Nationality</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-slate-400" />
                    {bookingDraft.nationality}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">Email Address</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {bookingDraft.email}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 block mb-0.5">Mobile Contact</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {bookingDraft.mobileCountryCode} {bookingDraft.mobileNumber}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#f7f1e5] border border-[#eee0cb] text-xs text-slate-700 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#c85a32] flex-shrink-0 mt-0.5" />
              <span>
                By proceeding to payment, you confirm that your visit details are accurate. Entry QR passes will be generated immediately after payment approval.
              </span>
            </div>

          </div>

          {/* Right Price Breakdown & Action Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-[#eee0cb] shadow-lg sticky top-28 space-y-6">
              <h3 className="text-lg font-bold text-[#0f233d] font-serif border-b border-slate-100 pb-3">
                Final Payment Breakdown
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>{selectedTicket.name} (Base)</span>
                  <span className="font-semibold text-slate-900">{subtotal.toFixed(2)} OMR</span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Heritage Fee & VAT ({systemConfig.taxRatePercent}%)</span>
                  <span className="font-semibold text-slate-900">{taxAmount.toFixed(2)} OMR</span>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-[#0f233d]">Total Payable:</span>
                  <span className="text-3xl font-extrabold text-[#c85a32] font-serif">
                    {totalAmount.toFixed(2)} <span className="text-xs font-semibold text-slate-600">OMR</span>
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setActiveView('payment')}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#c85a32] to-[#a84320] hover:from-[#a84320] hover:to-[#883418] text-white font-bold text-sm tracking-wide uppercase transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
