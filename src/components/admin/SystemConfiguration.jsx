import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Settings, 
  Ticket, 
  Clock, 
  Calendar, 
  CreditCard, 
  Mail, 
  Plus, 
  Trash2, 
  Check
} from 'lucide-react';

export default function SystemConfiguration() {
  const { 
    ticketTypes, 
    addTicketType, 
    updateTicketType, 
    deleteTicketType,
    systemConfig, 
    setSystemConfig,
    holidays,
    setHolidays,
    emailTemplate,
    setEmailTemplate
  } = useApp();

  const [activeConfigTab, setActiveConfigTab] = useState('tickets');
  const [saveToast, setSaveToast] = useState(false);

  const [newTypeName, setNewTypeName] = useState('');
  const [newTypeDesc, setNewTypeDesc] = useState('');
  const [newTypePriceAdult, setNewTypePriceAdult] = useState('5.00');
  const [newTypePriceChild, setNewTypePriceChild] = useState('2.50');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newHolidayDate, setNewHolidayDate] = useState('');

  const triggerToast = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const handleAddTicketType = (e) => {
    e.preventDefault();
    if (!newTypeName) return;

    addTicketType({
      name: newTypeName,
      description: newTypeDesc || 'Custom fort access experience.',
      priceAdult: parseFloat(newTypePriceAdult) || 5.00,
      priceChild: parseFloat(newTypePriceChild) || 2.50,
      childEligible: true,
      badge: 'Custom',
      includes: ['Standard fort entry access', 'Self-guided tour']
    });

    setNewTypeName('');
    setNewTypeDesc('');
    setShowAddModal(false);
    triggerToast();
  };

  const handleAddHoliday = (e) => {
    e.preventDefault();
    if (!newHolidayDate || holidays.includes(newHolidayDate)) return;
    setHolidays(prev => [...prev, newHolidayDate]);
    setNewHolidayDate('');
    triggerToast();
  };

  const handleRemoveHoliday = (dateStr) => {
    setHolidays(prev => prev.filter(d => d !== dateStr));
    triggerToast();
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Banner */}
      {saveToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <Check className="w-4 h-4" />
          <span>System Settings Updated Successfully!</span>
        </div>
      )}

      {/* Header & Tabs */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl font-bold font-serif text-slate-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#c85a32]" />
            System Configuration & Administration
          </h2>
          <p className="text-xs text-slate-500">Configure ticket categories, pricing, fort rules, closure holidays, and email templates.</p>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
          {[
            { id: 'tickets', name: 'Ticket Types & Pricing', icon: Ticket },
            { id: 'rules', name: 'Booking Rules & Timings', icon: Clock },
            { id: 'holidays', name: 'Fort Closure Holidays', icon: Calendar },
            { id: 'gateway', name: 'Payment Gateway Config', icon: CreditCard },
            { id: 'email', name: 'Email Confirmation Templates', icon: Mail }
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveConfigTab(t.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeConfigTab === t.id
                    ? 'bg-[#c85a32] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Ticket Types Section */}
      {activeConfigTab === 'tickets' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 font-serif text-sm">Active Fort Ticket Packages</h3>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10b981] hover:bg-emerald-600 text-white font-bold text-xs shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Ticket Type</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {ticketTypes.map((t) => (
              <div key={t.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-900 font-serif">{t.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">{t.description}</p>
                  </div>
                  <button
                    onClick={() => {
                      deleteTicketType(t.id);
                      triggerToast();
                    }}
                    className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-slate-500 block">Adult Price (OMR)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={t.priceAdult}
                      onChange={(e) => {
                        updateTicketType(t.id, { priceAdult: parseFloat(e.target.value) || 0 });
                        triggerToast();
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-slate-900 font-mono font-bold mt-1"
                    />
                  </div>

                  <div>
                    <span className="text-slate-500 block">Child Price (OMR)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={t.priceChild}
                      onChange={(e) => {
                        updateTicketType(t.id, { priceChild: parseFloat(e.target.value) || 0 });
                        triggerToast();
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-slate-900 font-mono font-bold mt-1"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Rules & Timings Section */}
      {activeConfigTab === 'rules' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-3">
            Fort Operating Hours & Booking Limits
          </h3>

          <div className="grid sm:grid-cols-2 gap-6 text-xs text-slate-700">
            <div className="space-y-2">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Opening Time</label>
              <input
                type="time"
                value={systemConfig.openingTime}
                onChange={(e) => {
                  setSystemConfig(prev => ({ ...prev, openingTime: e.target.value }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-semibold"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Closing Time</label>
              <input
                type="time"
                value={systemConfig.closingTime}
                onChange={(e) => {
                  setSystemConfig(prev => ({ ...prev, closingTime: e.target.value }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-semibold"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Max Visitors Per Single Booking</label>
              <input
                type="number"
                value={systemConfig.maxVisitorsPerBooking}
                onChange={(e) => {
                  setSystemConfig(prev => ({ ...prev, maxVisitorsPerBooking: parseInt(e.target.value) || 10 }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-semibold"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Advance Booking Window (Days)</label>
              <input
                type="number"
                value={systemConfig.advanceBookingDays}
                onChange={(e) => {
                  setSystemConfig(prev => ({ ...prev, advanceBookingDays: parseInt(e.target.value) || 30 }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-semibold"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. Holidays Section */}
      {activeConfigTab === 'holidays' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-3">
            Fort Closure Calendar Configuration
          </h3>

          <form onSubmit={handleAddHoliday} className="flex gap-3 max-w-md">
            <input
              type="date"
              required
              value={newHolidayDate}
              onChange={(e) => setNewHolidayDate(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono font-semibold"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#c85a32] text-white font-bold text-xs shadow-sm"
            >
              Mark Closed Date
            </button>
          </form>

          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Configured Closed Dates:</h4>
            <div className="flex flex-wrap gap-2">
              {holidays.map((hDate) => (
                <div key={hDate} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-mono font-bold">
                  <span>{hDate}</span>
                  <button onClick={() => handleRemoveHoliday(hDate)} className="hover:text-red-950">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Payment Gateway Settings */}
      {activeConfigTab === 'gateway' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-3">
            Payment Gateway Credentials (OMR Currency)
          </h3>

          <div className="space-y-4 text-xs text-slate-700 max-w-lg">
            <div className="space-y-1.5">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Gateway Provider</label>
              <select
                value={systemConfig.gatewayProvider}
                onChange={(e) => {
                  setSystemConfig(prev => ({ ...prev, gatewayProvider: e.target.value }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-semibold"
              >
                <option value="Thawani Pay (Oman)">Thawani Pay (Oman)</option>
                <option value="BenefitPay Network">BenefitPay Network</option>
                <option value="Oman Net Direct">Oman Net Direct</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">API Secret Key</label>
              <input
                type="text"
                value={systemConfig.gatewayApiKey}
                onChange={(e) => {
                  setSystemConfig(prev => ({ ...prev, gatewayApiKey: e.target.value }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono text-xs font-semibold"
              />
            </div>
          </div>
        </div>
      )}

      {/* 5. Email Templates Section */}
      {activeConfigTab === 'email' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 font-serif text-sm">Automated Booking Confirmation Email</h3>
            <p className="text-xs text-slate-500 mt-1">Available placeholders: <code className="text-[#c85a32] bg-slate-100 px-1 py-0.5 rounded">{"{{visitor_name}}"}</code>, <code className="text-[#c85a32] bg-slate-100 px-1 py-0.5 rounded">{"{{ticket_number}}"}</code>, <code className="text-[#c85a32] bg-slate-100 px-1 py-0.5 rounded">{"{{visit_date}}"}</code>, <code className="text-[#c85a32] bg-slate-100 px-1 py-0.5 rounded">{"{{ticket_type}}"}</code>, <code className="text-[#c85a32] bg-slate-100 px-1 py-0.5 rounded">{"{{total_amount}}"}</code></p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Email Subject</label>
              <input
                type="text"
                value={emailTemplate.subject}
                onChange={(e) => {
                  setEmailTemplate(prev => ({ ...prev, subject: e.target.value }));
                  triggerToast();
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold text-slate-800 uppercase tracking-wide">Email Body Text</label>
              <textarea
                rows={12}
                value={emailTemplate.body}
                onChange={(e) => {
                  setEmailTemplate(prev => ({ ...prev, body: e.target.value }));
                  triggerToast();
                }}
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono text-xs leading-relaxed"
              />
            </div>
          </div>
        </div>
      )}

      {/* Add Ticket Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl border border-slate-200 p-6 space-y-4 shadow-2xl">
            <h3 className="font-bold font-serif text-slate-900 text-base">Add New Ticket Type</h3>
            <form onSubmit={handleAddTicketType} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-800 font-bold mb-1 uppercase tracking-wide">Ticket Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Night Photography Pass"
                  value={newTypeName}
                  onChange={(e) => setNewTypeName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-semibold"
                />
              </div>

              <div>
                <label className="block text-slate-800 font-bold mb-1 uppercase tracking-wide">Description</label>
                <input
                  type="text"
                  placeholder="Brief description..."
                  value={newTypeDesc}
                  onChange={(e) => setNewTypeDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-800 font-bold mb-1 uppercase tracking-wide">Adult Price (OMR)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newTypePriceAdult}
                    onChange={(e) => setNewTypePriceAdult(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-800 font-bold mb-1 uppercase tracking-wide">Child Price (OMR)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newTypePriceChild}
                    onChange={(e) => setNewTypePriceChild(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#c85a32] text-white font-bold shadow-sm"
                >
                  Save Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
