import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass, Clock, MapPin, ShieldCheck, Sparkles, Ticket,
  ArrowRight, CheckCircle, HelpCircle, ChevronDown, Star
} from 'lucide-react';

export default function LandingPage() {
  const { setActiveView, ticketTypes, updateDraft } = useApp();

  const handleSelectTicketType = (typeId) => {
    updateDraft({ ticketTypeId: typeId });
    setActiveView('ticket-select');
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#0f233d] min-h-[92vh] flex items-center">

        {/* Background texture */}
        <div className="absolute inset-0">
          {/* Warm gradient base */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f233d] via-[#1e3a5f] to-[#0d1c31]" />
          {/* Terracotta glow top-right */}
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#c85a32]/20 blur-[120px]" />
          {/* Gold glow bottom-left */}
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#d99b26]/15 blur-[100px]" />
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: copy */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#d99b26]/30 bg-[#d99b26]/10 text-[#d99b26] text-[12px] font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                Oman's Iconic 16th-Century Heritage Landmark
              </div>

              <div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                  Mutrah Fort
                </h1>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{
                  background: 'linear-gradient(135deg, #d99b26 0%, #f5c842 40%, #c85a32 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Guardian of Muscat
                </div>
              </div>

              <p className="text-[17px] text-slate-300 leading-relaxed max-w-[520px]">
                Perched above the azure Gulf of Oman, Mutrah Fort has stood watch over Muscat's harbour since the 1580s.
                Explore restored ramparts, original brass cannons, and breathtaking panoramic vistas.
              </p>

              {/* Key stats */}
              <div className="flex gap-8 py-2">
                {[
                  { value: '1580s', label: 'Historic Origin' },
                  { value: '360°', label: 'Harbour Views' },
                  { value: '4 OMR', label: 'From / Person' },
                ].map(s => (
                  <div key={s.value}>
                    <div className="text-2xl font-bold text-white">{s.value}</div>
                    <div className="text-[12px] text-slate-400 font-medium mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setActiveView('ticket-select')}
                  className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-[15px] shadow-xl shadow-[#c85a32]/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Ticket className="w-5 h-5" />
                  Book Tickets Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => setActiveView('scanner')}
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/15 text-white font-semibold text-[15px] backdrop-blur-sm transition-colors"
                >
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  Gate Scanner Demo
                </button>
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="relative hidden lg:block">
              {/* Main visual card */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-[#1e3a5f] to-[#0f1e30] p-0">
                {/* Fort silhouette artwork */}
                <div className="relative h-96 flex items-end overflow-hidden p-8">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0f1e30]/80" />

                  {/* Architectural SVG fort */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 520 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Sky / moon */}
                    <circle cx="420" cy="70" r="40" fill="#d99b26" fillOpacity="0.15" />
                    <circle cx="420" cy="70" r="28" fill="#d99b26" fillOpacity="0.25" />
                    {/* Stars */}
                    {[[80,60],[150,40],[200,80],[310,35],[360,95],[460,50],[490,110]].map(([x,y],i)=>(
                      <circle key={i} cx={x} cy={y} r="1.5" fill="white" fillOpacity="0.6" />
                    ))}
                    {/* Fort wall */}
                    <rect x="60" y="200" width="400" height="200" fill="#1a3250" />
                    {/* Battlements */}
                    {[60,100,140,180,220,260,300,340,380,420].map((x,i)=>(
                      <rect key={i} x={x} y="180" width="25" height="30" rx="2" fill="#1a3250" />
                    ))}
                    {/* Main tower */}
                    <rect x="210" y="100" width="100" height="115" fill="#0d2540" />
                    {/* Tower battlements */}
                    {[210,235,260,285].map((x,i)=>(
                      <rect key={i} x={x} y="85" width="18" height="22" rx="2" fill="#0d2540" />
                    ))}
                    {/* Tower window */}
                    <path d="M250 135 Q260 120 270 135 L270 165 H250 Z" fill="#d99b26" fillOpacity="0.4" />
                    {/* Small towers */}
                    <rect x="120" y="140" width="60" height="70" fill="#132e4a" />
                    <rect x="340" y="145" width="60" height="65" fill="#132e4a" />
                    {/* Gate arch */}
                    <path d="M220 400 L220 270 Q260 240 300 270 L300 400 Z" fill="#0a1e30" />
                    {/* Cannon */}
                    <rect x="70" y="190" width="45" height="14" rx="7" fill="#c85a32" fillOpacity="0.8" transform="rotate(-8 70 197)" />
                    {/* Water/sea */}
                    <ellipse cx="260" cy="390" rx="280" ry="20" fill="#1e3a5f" fillOpacity="0.6" />
                  </svg>

                  <div className="relative z-10">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#d99b26] mb-1">Restored National Monument</div>
                    <div className="text-2xl font-bold text-white">Mutrah Fort Ramparts</div>
                    <div className="text-[13px] text-slate-400 mt-1">Mutrah Corniche, Muscat, Oman</div>
                  </div>
                </div>

                {/* Info strip */}
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
                  {[
                    { icon: Clock, label: 'Daily Hours', val: '8AM – 8PM' },
                    { icon: Star, label: 'Reviews', val: '4.9 / 5' },
                    { icon: ShieldCheck, label: 'QR Entry', val: 'Instant' },
                  ].map(({ icon: Icon, label, val }) => (
                    <div key={label} className="p-4 text-center">
                      <Icon className="w-4 h-4 text-[#d99b26] mx-auto mb-1.5" />
                      <div className="text-[11px] text-slate-400">{label}</div>
                      <div className="text-[14px] font-bold text-white mt-0.5">{val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating tag */}
              <div className="absolute -top-4 -right-4 bg-[#c85a32] text-white px-4 py-2 rounded-2xl font-bold text-[13px] shadow-xl shadow-[#c85a32]/40 rotate-3">
                Book in 2 minutes ✓
              </div>
            </div>

          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-[11px] font-medium">
          <ChevronDown className="w-5 h-5 animate-bounce" />
          Scroll to explore
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f7f1e5] border-y border-[#eee0cb]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e2cbab]">
            {[
              { icon: Clock, title: 'Opening Hours', body: 'Daily 08:00 AM – 08:00 PM\nLast entry 45 min before close' },
              { icon: MapPin, title: 'Location & Parking', body: 'Mutrah Corniche, Muscat\nDedicated visitor car park available' },
              { icon: ShieldCheck, title: 'Instant QR Access', body: 'Digital ticket on your phone\nFast-track through turnstile scanner' },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 p-6 sm:p-8">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#eee0cb] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Icon className="w-5 h-5 text-[#c85a32]" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-[14px]">{title}</div>
                  <div className="text-[13px] text-slate-600 mt-1 leading-relaxed whitespace-pre-line">{body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TICKET TYPES ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="max-w-xl mb-14">
            <div className="text-[12px] font-bold text-[#c85a32] uppercase tracking-widest mb-3">Admission Packages</div>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Choose Your Fort Experience
            </h2>
            <p className="text-[15px] text-slate-500 mt-4 leading-relaxed">
              From self-guided exploration to sunset views and guided heritage tours — select the experience that suits you.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ticketTypes.map((t, idx) => {
              const isFeatured = idx === 1; // Guided tour = featured
              return (
                <div
                  key={t.id}
                  className={`group relative rounded-3xl border flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isFeatured
                      ? 'border-[#c85a32] shadow-lg shadow-[#c85a32]/10'
                      : 'border-slate-200 shadow-sm hover:border-slate-300'
                  }`}
                >
                  {/* Top colour accent bar */}
                  <div className={`h-1.5 w-full ${isFeatured ? 'bg-gradient-to-r from-[#c85a32] to-[#d99b26]' : 'bg-slate-100'}`} />

                  <div className="p-6 flex flex-col flex-1">
                    {/* Badge */}
                    <div className="flex justify-between items-start mb-5">
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-[#c85a32]/10 text-[#c85a32]'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {t.badge}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-slate-900">{t.priceAdult.toFixed(2)}</span>
                        <span className="text-[15px] font-semibold text-slate-500">OMR</span>
                      </div>
                      {t.priceChild > 0 && t.id !== 'family' && (
                        <div className="text-[12px] text-slate-400 mt-0.5">Child: {t.priceChild.toFixed(2)} OMR</div>
                      )}
                    </div>

                    {/* Name + Description */}
                    <h3 className="text-[18px] font-bold text-slate-900 group-hover:text-[#c85a32] transition-colors">
                      {t.name}
                    </h3>
                    <p className="text-[13px] text-slate-500 mt-2 leading-relaxed">
                      {t.description}
                    </p>

                    {/* Includes */}
                    <ul className="mt-5 space-y-2.5 flex-1">
                      {t.includes.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] text-slate-700">
                          <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          {inc}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button
                      onClick={() => handleSelectTicketType(t.id)}
                      className={`w-full mt-6 py-3.5 rounded-2xl font-bold text-[14px] transition-all ${
                        isFeatured
                          ? 'bg-[#c85a32] hover:bg-[#a84320] text-white shadow-md shadow-[#c85a32]/25'
                          : 'bg-slate-900 hover:bg-[#c85a32] text-white'
                      }`}
                    >
                      Select {t.name}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HERITAGE FEATURE SECTION ── */}
      <section className="py-20 bg-[#f7f1e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: text */}
            <div className="space-y-6">
              <div className="text-[12px] font-bold text-[#c85a32] uppercase tracking-widest">Heritage & Architecture</div>
              <h2 className="text-4xl font-bold text-slate-900 leading-tight tracking-tight">
                Centuries of Omani Maritime Defence
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Constructed in the 1580s, Mutrah Fort has guarded Muscat's harbour for over four centuries. 
                Explore original brass cannons, restored observation towers, and the commanders' inner quarters.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  { emoji: '🌅', title: 'Sunset Terrace', desc: 'Prime golden-hour photography from the watchtower ramparts.' },
                  { emoji: '⚔️', title: 'Cannon Ramparts', desc: 'Original 16th & 17th-century artillery positions.' },
                  { emoji: '🏛️', title: 'Inner Chambers', desc: "Restored commanders' quarters open to guided tour visitors." },
                  { emoji: '🌊', title: 'Harbour Panorama', desc: '360° views of Mutrah Souq and the Gulf of Oman.' },
                ].map(({ emoji, title, desc }) => (
                  <div key={title} className="flex gap-3 p-4 rounded-2xl bg-white border border-[#eee0cb] shadow-sm">
                    <span className="text-2xl">{emoji}</span>
                    <div>
                      <div className="font-bold text-slate-900 text-[13px]">{title}</div>
                      <div className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActiveView('ticket-select')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0f233d] hover:bg-[#c85a32] text-white font-bold text-[14px] transition-colors shadow-sm"
              >
                Book Your Visit
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: visitor tips card */}
            <div className="bg-white rounded-3xl border border-[#eee0cb] shadow-xl p-8 space-y-6">
              <h3 className="text-[20px] font-bold text-[#0f233d]">Visitor Tips & Guidelines</h3>

              <div className="space-y-5">
                {[
                  { icon: '👟', title: 'Footwear', tip: 'Comfortable walking shoes are strongly recommended — the fort has historic stone steps and steep incline paths.' },
                  { icon: '♿', title: 'Accessibility', tip: 'Ground-floor exhibits are wheelchair accessible. Upper rampart viewing involves steep stairs.' },
                  { icon: '📷', title: 'Photography', tip: 'Personal photography is encouraged throughout all public fort areas.' },
                  { icon: '☀️', title: 'Best Time to Visit', tip: 'Late afternoon (4:30–7:30 PM) offers cooler temperatures and spectacular sunset views.' },
                ].map(({ icon, title, tip }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#f7f1e5] flex items-center justify-center text-xl flex-shrink-0">{icon}</div>
                    <div>
                      <div className="font-bold text-slate-900 text-[13px]">{title}</div>
                      <div className="text-[13px] text-slate-500 mt-0.5 leading-relaxed">{tip}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {[
              { q: 'Do I need to print my ticket?', a: 'No. Present the QR code on your smartphone screen at the entrance turnstile for instant scan-and-entry access.' },
              { q: 'Can I reschedule my visit date?', a: 'Yes. Tickets can be rescheduled via our admin support desk up to 2 hours before the original visit time.' },
              { q: 'Are children admitted free?', a: 'Children under 5 enter free. Ages 6–15 receive a reduced child rate. The Family Pass covers 2 Adults + up to 3 Children at a discounted flat rate.' },
              { q: 'How long does a typical visit take?', a: 'A self-guided visit takes 45–60 minutes. Guided Heritage Tours run approximately 1 hour and 15 minutes.' },
            ].map(({ q, a }) => (
              <details key={q} className="group bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden transition-colors cursor-pointer">
                <summary className="p-5 font-semibold text-slate-900 text-[14px] flex items-center justify-between gap-4 marker:content-none list-none">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[#c85a32] flex-shrink-0" />
                    {q}
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-5 pb-5 text-[13px] text-slate-600 leading-relaxed border-t border-slate-200 pt-4 ml-7">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0f233d] py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c85a32] to-[#d99b26] flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div className="text-white font-bold text-[14px]">Mutrah Fort</div>
          </div>
          <div className="text-[12px] text-slate-500 text-center">
            © 2026 Mutrah Fort Heritage & Tourism Authority, Sultanate of Oman
          </div>
          <div className="text-[12px] text-slate-500">Heritage Preservation · Visitor Excellence</div>
        </div>
      </footer>
    </div>
  );
}
