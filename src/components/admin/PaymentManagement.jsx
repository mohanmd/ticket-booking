import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  TrendingUp, 
  Filter
} from 'lucide-react';

export default function PaymentManagement() {
  const { bookings } = useApp();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = 
      b.visitorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.paymentReference.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || b.paymentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalSuccessRevenue = bookings
    .filter(b => b.paymentStatus === 'Success')
    .reduce((acc, b) => acc + b.totalAmount, 0);

  const successCount = bookings.filter(b => b.paymentStatus === 'Success').length;
  const failedCount = bookings.filter(b => b.paymentStatus === 'Failed').length;
  const totalCount = bookings.length;
  const conversionRate = totalCount > 0 ? ((successCount / totalCount) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      
      {/* Payment Summary Metrics Panel */}
      <div className="grid sm:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-semibold">Total Revenue Approved</span>
          <div className="text-2xl font-bold font-serif text-[#c85a32]">
            {totalSuccessRevenue.toFixed(2)} OMR
          </div>
          <p className="text-[11px] text-emerald-600 font-bold">Processed via Omani Gateway</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-semibold">Successful Transactions</span>
          <div className="text-2xl font-bold font-serif text-emerald-600">{successCount}</div>
          <p className="text-[11px] text-slate-500">Approved payments</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-semibold">Failed / Declined</span>
          <div className="text-2xl font-bold font-serif text-red-600">{failedCount}</div>
          <p className="text-[11px] text-red-600 font-semibold">Declined by bank</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-semibold">Gateway Conversion Rate</span>
          <div className="text-2xl font-bold font-serif text-slate-900">{conversionRate}%</div>
          <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> High approval rate
          </p>
        </div>

      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search reference or visitor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-medium"
            />
          </div>

          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-semibold"
            >
              <option value="ALL">All Payment Statuses</option>
              <option value="Success">Success Only</option>
              <option value="Failed">Failed Only</option>
              <option value="Cancelled">Cancelled Only</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-500 font-mono font-medium">
          Financial Ledger • Mutrah Fort
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-4">Payment Reference</th>
                <th className="p-4">Visitor</th>
                <th className="p-4">Date / Time</th>
                <th className="p-4">Ticket Type</th>
                <th className="p-4">Amount (OMR)</th>
                <th className="p-4">Gateway Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredBookings.map((b) => (
                <tr key={b.paymentReference} className="hover:bg-slate-50">
                  <td className="p-4 font-mono font-bold text-slate-900">{b.paymentReference}</td>
                  <td className="p-4 font-semibold text-slate-800">{b.visitorName}</td>
                  <td className="p-4 font-mono text-slate-500">{b.createdAt}</td>
                  <td className="p-4">{b.ticketType}</td>
                  <td className="p-4 font-mono font-extrabold text-[#c85a32]">
                    {b.totalAmount.toFixed(2)} OMR
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                      b.paymentStatus === 'Success' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                      b.paymentStatus === 'Failed' ? 'bg-red-100 text-red-800 border border-red-300' :
                      'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}>
                      {b.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
