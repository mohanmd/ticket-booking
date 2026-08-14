import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { COUNTRIES, COUNTRY_CODES } from '../../data/mockData';
import {
  User, Mail, Phone, Globe, ArrowRight, ArrowLeft,
  CheckCircle, AlertCircle, Calendar, Ticket, Users,
  ShieldCheck, Info, Plus, Minus, Hash
} from 'lucide-react';

/* ── Tiny reusable components ─────────────────────────────────────── */

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1.5 mt-1.5 text-[12px] text-red-600 font-medium">
      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
      {message}
    </p>
  );
}

function Label({ children, required }) {
  return (
    <label className="block text-[12px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
      {children}
      {required && <span className="text-[#c85a32] ml-0.5">*</span>}
    </label>
  );
}

function FieldInput({ icon: Icon, error, className = '', ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon className="w-4 h-4 text-slate-400" />
        </div>
      )}
      <input
        {...props}
        className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 rounded-xl border-2 text-[14px] font-medium text-slate-900 placeholder-slate-300 bg-white focus:outline-none transition-all ${
          error
            ? 'border-red-400 bg-red-50/30 focus:border-red-400'
            : 'border-slate-200 focus:border-[#c85a32]'
        } ${className}`}
      />
    </div>
  );
}

function Stepper({ label, sublabel, icon: Icon, value, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between py-3.5 px-4 bg-slate-50 rounded-2xl border border-slate-200">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
          <Icon className="w-4 h-4 text-slate-600" />
        </div>
        <div>
          <div className="font-semibold text-[13px] text-slate-800">{label}</div>
          {sublabel && <div className="text-[11px] text-slate-400 mt-0.5">{sublabel}</div>}
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="w-9 h-9 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-slate-600 hover:border-slate-300 hover:bg-slate-100 disabled:opacity-30 transition-all"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-6 text-center font-bold text-[16px] text-slate-900 tabular-nums">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-9 h-9 rounded-full bg-[#c85a32] border-2 border-[#c85a32] flex items-center justify-center text-white hover:bg-[#a84320] disabled:opacity-30 transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ── Main Component ───────────────────────────────────────────────── */

export default function VisitorInfo() {
  const { bookingDraft, updateDraft, setActiveView, ticketTypes } = useApp();
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const selectedTicket = ticketTypes.find(t => t.id === bookingDraft.ticketTypeId) || ticketTypes[0];

  /* ── Field values (local or from draft) ── */
  const [form, setForm] = useState({
    visitorName:       bookingDraft.visitorName       || '',
    nationality:       bookingDraft.nationality       || 'Oman',
    email:             bookingDraft.email             || '',
    mobileCountryCode: bookingDraft.mobileCountryCode || '+968',
    mobileNumber:      bookingDraft.mobileNumber      || '',
    adults:            bookingDraft.adults            ?? 1,
    children:          bookingDraft.children          ?? 0,
    visitDate:         bookingDraft.visitDate         || new Date().toISOString().split('T')[0],
  });

  const set = (field) => (e) => {
    const val = e && e.target !== undefined ? e.target.value : e;
    setForm(prev => ({ ...prev, [field]: val }));
    setTouched(prev => ({ ...prev, [field]: true }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  /* ── Validation ── */
  const validate = () => {
    const errs = {};

    if (!form.visitorName.trim() || form.visitorName.trim().length < 2)
      errs.visitorName = 'Full name is required (at least 2 characters).';

    if (!form.nationality)
      errs.nationality = 'Please select your nationality.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim()))
      errs.email = 'A valid email address is required to receive your QR ticket.';

    if (!form.mobileNumber.trim() || form.mobileNumber.replace(/\D/g, '').length < 6)
      errs.mobileNumber = 'A valid mobile number is required (at least 6 digits).';

    if (form.adults < 1)
      errs.adults = 'At least 1 adult is required.';

    if (!form.visitDate)
      errs.visitDate = 'Please select a visit date.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ── Submit ── */
  const handleNext = (e) => {
    e.preventDefault();
    setTouched({ visitorName: true, nationality: true, email: true, mobileNumber: true, adults: true, visitDate: true });
    if (!validate()) {
      const firstErrEl = document.querySelector('[data-form-error]');
      firstErrEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    updateDraft({ ...form });
    setActiveView('summary');
  };

  /* ── Derived ── */
  const totalTickets = selectedTicket?.id === 'family'
    ? form.adults + form.children
    : form.adults + form.children;

  const subtotal = selectedTicket
    ? selectedTicket.id === 'family'
      ? selectedTicket.priceAdult
      : (selectedTicket.priceAdult * form.adults) + (selectedTicket.priceChild * form.children)
    : 0;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Visitor Details</h1>
          <p className="text-[14px] text-slate-500 mt-1">
            Please provide accurate information — this will appear on your digital ticket and QR entry pass.
          </p>
        </div>

        <form onSubmit={handleNext} noValidate>
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">

            {/* ── LEFT: Form sections ── */}
            <div className="space-y-6">

              {/* ── Section 1: Personal Information ── */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                  <div className="w-8 h-8 rounded-xl bg-[#c85a32]/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-[#c85a32]" />
                  </div>
                  <div>
                    <div className="font-bold text-[13px] text-slate-800">Personal Information</div>
                    <div className="text-[11px] text-slate-400">As shown on your passport or national ID</div>
                  </div>
                </div>

                <div className="p-6 grid sm:grid-cols-2 gap-5">

                  {/* Full Name */}
                  <div className="sm:col-span-2" data-form-error={errors.visitorName ? 'true' : undefined}>
                    <Label required>Full Name</Label>
                    <FieldInput
                      icon={User}
                      type="text"
                      placeholder="e.g. Tariq Khalid Al-Busaidi"
                      value={form.visitorName}
                      onChange={set('visitorName')}
                      error={errors.visitorName}
                      autoComplete="name"
                    />
                    {errors.visitorName
                      ? <FieldError message={errors.visitorName} />
                      : <p className="text-[11px] text-slate-400 mt-1.5 ml-0.5">Matches your official travel document</p>
                    }
                  </div>

                  {/* Nationality */}
                  <div data-form-error={errors.nationality ? 'true' : undefined}>
                    <Label required>Nationality</Label>
                    <div className="relative">
                      <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <select
                        value={form.nationality}
                        onChange={set('nationality')}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 text-[14px] font-medium text-slate-900 bg-white focus:outline-none transition-all appearance-none ${
                          errors.nationality ? 'border-red-400 bg-red-50/30' : 'border-slate-200 focus:border-[#c85a32]'
                        }`}
                      >
                        {COUNTRIES.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <FieldError message={errors.nationality} />
                  </div>

                  {/* Email */}
                  <div data-form-error={errors.email ? 'true' : undefined}>
                    <Label required>Email Address</Label>
                    <FieldInput
                      icon={Mail}
                      type="email"
                      placeholder="e.g. visitor@email.com"
                      value={form.email}
                      onChange={set('email')}
                      error={errors.email}
                      autoComplete="email"
                    />
                    {errors.email
                      ? <FieldError message={errors.email} />
                      : <p className="text-[11px] text-slate-400 mt-1.5 ml-0.5">Your QR ticket will be sent here</p>
                    }
                  </div>

                  {/* Mobile Number */}
                  <div className="sm:col-span-2" data-form-error={errors.mobileNumber ? 'true' : undefined}>
                    <Label required>Mobile Number</Label>
                    <div className="flex gap-2">
                      {/* Country code dropdown */}
                      <div className="flex-shrink-0 w-[140px]">
                        <select
                          value={form.mobileCountryCode}
                          onChange={set('mobileCountryCode')}
                          className="w-full px-3 py-3 rounded-xl border-2 border-slate-200 focus:border-[#c85a32] text-[13px] font-semibold text-slate-800 bg-white focus:outline-none appearance-none"
                        >
                          {COUNTRY_CODES.map(item => (
                            <option key={item.code} value={item.code}>
                              {item.code} {item.flag || ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      {/* Number input */}
                      <div className="flex-1">
                        <FieldInput
                          icon={Phone}
                          type="tel"
                          placeholder="9123 4567"
                          value={form.mobileNumber}
                          onChange={set('mobileNumber')}
                          error={errors.mobileNumber}
                          autoComplete="tel-national"
                        />
                      </div>
                    </div>
                    {errors.mobileNumber
                      ? <FieldError message={errors.mobileNumber} />
                      : <p className="text-[11px] text-slate-400 mt-1.5 ml-0.5">For entry confirmation and urgent notifications</p>
                    }
                  </div>
                </div>
              </div>

              {/* ── Section 2: Visit Details ── */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                  <div className="w-8 h-8 rounded-xl bg-[#1e3a5f]/10 flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <div className="font-bold text-[13px] text-slate-800">Visit Details</div>
                    <div className="text-[11px] text-slate-400">Date, ticket type, and visitor counts</div>
                  </div>
                </div>

                <div className="p-6 space-y-5">

                  {/* Ticket type read-only banner */}
                  <div>
                    <Label>Ticket Type</Label>
                    <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-slate-50 border-2 border-slate-200">
                      <div className="flex items-center gap-3">
                        <Ticket className="w-4 h-4 text-[#c85a32]" />
                        <span className="font-bold text-[14px] text-slate-900">{selectedTicket?.name}</span>
                        {selectedTicket?.badge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#c85a32]/10 text-[#c85a32] uppercase tracking-wide">{selectedTicket.badge}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveView('ticket-select')}
                        className="text-[12px] font-semibold text-[#c85a32] hover:underline"
                      >
                        Change
                      </button>
                    </div>
                  </div>

                  {/* Visit Date */}
                  <div data-form-error={errors.visitDate ? 'true' : undefined}>
                    <Label required>Visit Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="date"
                        min={today}
                        value={form.visitDate}
                        onChange={set('visitDate')}
                        className={`w-full sm:w-72 pl-10 pr-4 py-3 rounded-xl border-2 text-[14px] font-semibold text-slate-900 bg-white focus:outline-none transition-all ${
                          errors.visitDate ? 'border-red-400 bg-red-50/30' : 'border-slate-200 focus:border-[#c85a32]'
                        }`}
                      />
                    </div>
                    {errors.visitDate
                      ? <FieldError message={errors.visitDate} />
                      : form.visitDate && (
                          <p className="text-[11px] text-slate-400 mt-1.5 ml-0.5">
                            {new Date(form.visitDate + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                          </p>
                        )
                    }
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-100" />

                  {/* Adults stepper */}
                  <div data-form-error={errors.adults ? 'true' : undefined}>
                    <div className="flex items-center justify-between mb-2">
                      <Label required>Number of Adults</Label>
                      {errors.adults && <span className="text-[11px] text-red-600 font-medium">{errors.adults}</span>}
                    </div>
                    <Stepper
                      icon={User}
                      label="Adults"
                      sublabel="Age 16 and above"
                      value={form.adults}
                      min={1}
                      max={20}
                      onChange={(v) => {
                        setForm(prev => ({ ...prev, adults: v }));
                        if (errors.adults) setErrors(prev => ({ ...prev, adults: null }));
                      }}
                    />
                  </div>

                  {/* Children stepper — hidden for family pass (covered by flat rate) */}
                  {selectedTicket?.id !== 'family' ? (
                    <div>
                      <Label>Number of Children</Label>
                      <Stepper
                        icon={Users}
                        label="Children"
                        sublabel="Age 6–15 · Under 5 enter free"
                        value={form.children}
                        min={0}
                        max={15}
                        onChange={(v) => setForm(prev => ({ ...prev, children: v }))}
                      />
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                      <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-[12px] text-blue-700 font-medium leading-relaxed">
                        <strong>Family Pass</strong> covers 2 Adults + up to 3 Children at a flat rate of {selectedTicket?.priceAdult?.toFixed(2)} OMR.
                      </p>
                    </div>
                  )}

                  {/* Ticket quantity summary */}
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#f7f1e5] border border-[#e2cbab]">
                    <Hash className="w-4 h-4 text-[#c85a32]" />
                    <span className="text-[13px] font-semibold text-slate-700">
                      Total Ticket Quantity:&nbsp;
                      <strong className="text-[#c85a32]">
                        {totalTickets} {totalTickets === 1 ? 'Ticket' : 'Tickets'}
                      </strong>
                      &nbsp;·&nbsp;
                      {form.adults} Adult{form.adults !== 1 ? 's' : ''}
                      {form.children > 0 && `, ${form.children} Child${form.children !== 1 ? 'ren' : ''}`}
                    </span>
                  </div>

                </div>
              </div>

              {/* Privacy note */}
              <div className="flex items-start gap-3 px-4 py-3.5 rounded-2xl bg-slate-100 border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 leading-relaxed">
                  Your personal data is protected and used solely to generate your QR entry pass.
                  It is not shared with third parties and complies with Oman's PDPL.
                </p>
              </div>

              {/* Nav Buttons (mobile visible) */}
              <div className="flex items-center justify-between gap-4 lg:hidden">
                <button
                  type="button"
                  onClick={() => setActiveView('ticket-select')}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-[13px] font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-[14px] shadow-lg shadow-[#c85a32]/25 transition-all active:scale-95"
                >
                  Review Booking
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* ── RIGHT: Sticky summary panel ── */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sticky top-36 space-y-5">

                <div className="text-[12px] font-bold text-slate-500 uppercase tracking-widest">Booking Summary</div>

                {/* Ticket type */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="font-bold text-slate-900 text-[14px]">{selectedTicket?.name}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{selectedTicket?.badge}</div>
                  </div>
                  <Ticket className="w-5 h-5 text-[#c85a32] flex-shrink-0" />
                </div>

                {/* Date */}
                {form.visitDate && (
                  <div className="flex items-center gap-2.5 py-3 px-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <Calendar className="w-4 h-4 text-[#c85a32] flex-shrink-0" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-medium">Visit Date</div>
                      <div className="text-[13px] font-bold text-slate-800">
                        {new Date(form.visitDate + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Visitor breakdown */}
                <div className="space-y-2.5 text-[13px]">
                  {selectedTicket?.id === 'family' ? (
                    <div className="flex justify-between text-slate-700">
                      <span>Family Pass (flat rate)</span>
                      <span className="font-semibold">{selectedTicket.priceAdult.toFixed(2)} OMR</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between text-slate-700">
                        <span>Adults × {form.adults}</span>
                        <span className="font-semibold">{(selectedTicket?.priceAdult * form.adults).toFixed(2)} OMR</span>
                      </div>
                      {form.children > 0 && (
                        <div className="flex justify-between text-slate-700">
                          <span>Children × {form.children}</span>
                          <span className="font-semibold">{(selectedTicket?.priceChild * form.children).toFixed(2)} OMR</span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Total */}
                <div className="border-t-2 border-slate-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 text-[14px]">Subtotal</span>
                    <span className="text-[22px] font-bold text-[#c85a32]">
                      {subtotal.toFixed(2)} <span className="text-[13px] font-semibold text-slate-400">OMR</span>
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Final total (incl. taxes) shown at payment step</p>
                </div>

                {/* Desktop: action buttons */}
                <div className="hidden lg:flex flex-col gap-3 pt-2">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-[14px] shadow-lg shadow-[#c85a32]/25 transition-all hover:shadow-xl active:scale-[0.98]"
                  >
                    Review Booking
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('ticket-select')}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[13px] font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Tickets
                  </button>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  {[
                    { icon: ShieldCheck, text: 'Secure & encrypted' },
                    { icon: CheckCircle, text: 'Instant QR ticket' },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                      <Icon className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
