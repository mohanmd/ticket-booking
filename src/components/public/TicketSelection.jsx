import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Ticket, Calendar, User, Users, Plus, Minus,
  ArrowRight, CheckCircle, AlertCircle, Clock, Info
} from 'lucide-react';

function Stepper({ value, min, max, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-200 disabled:opacity-30 transition-colors"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-8 text-center font-bold text-[17px] text-slate-900">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="w-10 h-10 rounded-full bg-[#c85a32] border border-[#c85a32] flex items-center justify-center text-white hover:bg-[#a84320] disabled:opacity-30 transition-colors"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function TicketSelection() {
  const { bookingDraft, updateDraft, setActiveView, ticketTypes, systemConfig, closedDates } = useApp();

  const [selectedType, setSelectedType] = useState(bookingDraft?.ticketTypeId || ticketTypes[0]?.id || 'general');
  const [visitDate, setVisitDate] = useState(bookingDraft?.visitDate || '');
  const [adults, setAdults] = useState(bookingDraft?.adults || 1);
  const [children, setChildren] = useState(bookingDraft?.children || 0);
  const [error, setError] = useState('');

  const chosenType = ticketTypes.find(t => t.id === selectedType);
  const today = new Date().toISOString().split('T')[0];

  const isDateClosed = (dateStr) => {
    if (!dateStr) return false;
    const day = new Date(dateStr).getDay();
    if (systemConfig.closedDays?.includes(day)) return true;
    return closedDates?.includes(dateStr);
  };

  const totalPrice = chosenType
    ? (chosenType.priceAdult * adults) + (chosenType.priceChild * children)
    : 0;

  const handleContinue = () => {
    if (!visitDate) { setError('Please select a visit date.'); return; }
    if (isDateClosed(visitDate)) { setError('Mutrah Fort is closed on the selected date.'); return; }
    if (adults < 1) { setError('Please add at least 1 adult visitor.'); return; }
    setError('');
    updateDraft({ ticketTypeId: selectedType, visitDate, adults, children });
    setActiveView('visitor-info');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Select Your Tickets</h1>
          <p className="text-[14px] text-slate-500 mt-1">Choose a ticket type, pick your visit date, and set visitor numbers.</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8">

          {/* ── LEFT: Ticket type cards ── */}
          <div className="space-y-6">

            {/* Ticket type selector */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center gap-2.5 text-[13px] font-bold text-slate-700 uppercase tracking-wider">
                  <Ticket className="w-4 h-4 text-[#c85a32]" />
                  Ticket Type
                </div>
              </div>
              <div className="p-4 space-y-3">
                {ticketTypes.map(t => {
                  const isActive = selectedType === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedType(t.id)}
                      className={`w-full text-left rounded-2xl border-2 p-4 transition-all ${
                        isActive
                          ? 'border-[#c85a32] bg-[#c85a32]/5 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {/* Radio dot */}
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            isActive ? 'border-[#c85a32] bg-[#c85a32]' : 'border-slate-300'
                          }`}>
                            {isActive && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`font-bold text-[15px] ${isActive ? 'text-[#c85a32]' : 'text-slate-900'}`}>
                                {t.name}
                              </span>
                              {t.badge && (
                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wide ${
                                  isActive ? 'bg-[#c85a32]/15 text-[#c85a32]' : 'bg-slate-100 text-slate-500'
                                }`}>{t.badge}</span>
                              )}
                            </div>
                            <div className="text-[12px] text-slate-500 mt-0.5">{t.description.slice(0, 75)}…</div>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className={`text-[20px] font-bold ${isActive ? 'text-[#c85a32]' : 'text-slate-900'}`}>
                            {t.priceAdult.toFixed(2)}
                          </div>
                          <div className="text-[11px] text-slate-400 font-medium">OMR / adult</div>
                        </div>
                      </div>

                      {/* Expanded includes */}
                      {isActive && (
                        <ul className="mt-4 ml-8 grid sm:grid-cols-2 gap-2">
                          {t.includes.map((inc, i) => (
                            <li key={i} className="flex items-start gap-2 text-[12px] text-slate-600">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                              {inc}
                            </li>
                          ))}
                        </ul>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date + Visitors */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center gap-2.5 text-[13px] font-bold text-slate-700 uppercase tracking-wider">
                  <Calendar className="w-4 h-4 text-[#c85a32]" />
                  Visit Date & Visitors
                </div>
              </div>
              <div className="p-6 space-y-6">

                {/* Date */}
                <div>
                  <label className="block text-[13px] font-semibold text-slate-700 mb-2">
                    Select Visit Date <span className="text-[#c85a32]">*</span>
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={visitDate}
                    onChange={e => setVisitDate(e.target.value)}
                    className={`w-full max-w-xs border-2 rounded-xl px-4 py-3 text-[14px] font-semibold text-slate-900 focus:outline-none transition-colors ${
                      visitDate && isDateClosed(visitDate)
                        ? 'border-red-400 bg-red-50'
                        : visitDate
                        ? 'border-emerald-400 bg-emerald-50'
                        : 'border-slate-200 bg-slate-50 focus:border-[#c85a32]'
                    }`}
                  />
                  {visitDate && isDateClosed(visitDate) && (
                    <div className="flex items-center gap-1.5 mt-2 text-[12px] text-red-600 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Fort is closed on this date.
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    Open daily 8:00 AM – 8:00 PM
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-100" />

                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-[14px] text-slate-900">Adults</div>
                      <div className="text-[11px] text-slate-400">Age 16 and above</div>
                    </div>
                  </div>
                  <Stepper value={adults} min={1} max={20} onChange={setAdults} />
                </div>

                {/* Children */}
                {chosenType?.id !== 'family' && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                        <Users className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-[14px] text-slate-900">Children</div>
                        <div className="text-[11px] text-slate-400">Age 6–15 · Under 5 free</div>
                      </div>
                    </div>
                    <Stepper value={children} min={0} max={10} onChange={setChildren} />
                  </div>
                )}

                {chosenType?.id === 'family' && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50 border border-blue-200 text-[12px] text-blue-700 font-medium">
                    <Info className="w-4 h-4 flex-shrink-0" />
                    Family Pass covers 2 Adults + up to 3 Children at a flat rate.
                  </div>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2.5 p-4 rounded-2xl bg-red-50 border border-red-200 text-[13px] text-red-700 font-medium">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}
          </div>

          {/* ── RIGHT: Order summary ── */}
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sticky top-32">
              <div className="text-[13px] font-bold text-slate-700 uppercase tracking-wider mb-5">Order Summary</div>

              {chosenType ? (
                <div className="space-y-4">
                  {/* Ticket type */}
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-slate-900 text-[14px]">{chosenType.name}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{chosenType.badge}</div>
                    </div>
                    <div className="text-[13px] font-semibold text-slate-600">{chosenType.priceAdult.toFixed(2)} OMR</div>
                  </div>

                  {visitDate && !isDateClosed(visitDate) && (
                    <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-slate-50 border border-slate-100">
                      <Calendar className="w-4 h-4 text-[#c85a32]" />
                      <span className="text-[13px] font-medium text-slate-700">
                        {new Date(visitDate + 'T00:00:00').toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-slate-100 pt-4 space-y-2.5 text-[13px]">
                    <div className="flex justify-between text-slate-600">
                      <span>Adults × {adults}</span>
                      <span className="font-semibold">{(chosenType.priceAdult * adults).toFixed(2)} OMR</span>
                    </div>
                    {children > 0 && chosenType.id !== 'family' && (
                      <div className="flex justify-between text-slate-600">
                        <span>Children × {children}</span>
                        <span className="font-semibold">{(chosenType.priceChild * children).toFixed(2)} OMR</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t-2 border-slate-200 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900 text-[15px]">Total</span>
                      <span className="text-2xl font-bold text-[#c85a32]">{totalPrice.toFixed(2)} <span className="text-base font-semibold text-slate-500">OMR</span></span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">Inclusive of all fees and taxes</div>
                  </div>
                </div>
              ) : (
                <div className="text-[13px] text-slate-400 text-center py-6">Select a ticket type to see pricing</div>
              )}

              {/* Continue button */}
              <button
                onClick={handleContinue}
                className="w-full mt-6 flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-[15px] shadow-lg shadow-[#c85a32]/25 transition-all hover:shadow-xl active:scale-95"
              >
                Continue
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-slate-400">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                Secure booking · Free cancellation within 24h
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
