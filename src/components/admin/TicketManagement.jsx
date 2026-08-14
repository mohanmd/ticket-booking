import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Search, 
  Filter, 
  Eye, 
  XCircle, 
  RefreshCw, 
  X,
  ShieldAlert
} from 'lucide-react';

export default function TicketManagement() {
  const { bookings, cancelTicket, reissueTicket, ticketTypes } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [reissueConfirmTicket, setReissueConfirmTicket] = useState(null);

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = 
      b.visitorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    const matchesType = typeFilter === 'ALL' || b.ticketType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Header & Filter Controls Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold font-serif text-slate-900">Ticket Management</h2>
            <p className="text-xs text-slate-500">Search, filter, view details, cancel or reissue fort tickets.</p>
          </div>

          <div className="text-xs text-slate-500 font-mono">
            Showing <strong>{filteredBookings.length}</strong> of <strong>{bookings.length}</strong> total bookings
          </div>
        </div>

        {/* Search & Filter Dropdowns */}
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search name, ticket #, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-medium focus:ring-2 focus:ring-[#c85a32]"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-medium focus:ring-2 focus:ring-[#c85a32]"
            >
              <option value="ALL">All Statuses</option>
              <option value="Valid">Valid</option>
              <option value="Used">Used</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Expired">Expired</option>
            </select>
          </div>

          {/* Ticket Type Filter */}
          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-medium focus:ring-2 focus:ring-[#c85a32]"
            >
              <option value="ALL">All Ticket Types</option>
              {ticketTypes.map(t => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Main Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-4">Ticket Number</th>
                <th className="p-4">Visitor Name</th>
                <th className="p-4">Visit Date</th>
                <th className="p-4">Ticket Type</th>
                <th className="p-4">Visitors</th>
                <th className="p-4">Status</th>
                <th className="p-4">Payment</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500 text-xs">
                    No tickets found matching your query filters.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.ticketNumber} className="hover:bg-slate-50">
                    <td className="p-4 font-mono font-bold text-slate-900">{b.ticketNumber}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{b.visitorName}</div>
                      <div className="text-[10px] text-slate-500">{b.email}</div>
                    </td>
                    <td className="p-4 font-mono">{b.visitDate}</td>
                    <td className="p-4 font-medium text-slate-800">{b.ticketType}</td>
                    <td className="p-4 font-medium">
                      {b.adults} Ad / {b.children || 0} Ch
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                        b.status === 'Valid' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                        b.status === 'Used' ? 'bg-blue-100 text-blue-800 border border-blue-300' :
                        b.status === 'Cancelled' ? 'bg-red-100 text-red-800 border border-red-300' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`text-[11px] font-mono font-bold ${
                        b.paymentStatus === 'Success' ? 'text-emerald-700' : 'text-red-600'
                      }`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedBooking(b)}
                          title="View Details"
                          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {b.status === 'Valid' && (
                          <button
                            onClick={() => cancelTicket(b.ticketNumber)}
                            title="Cancel Ticket"
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          onClick={() => setReissueConfirmTicket(b)}
                          title="Reissue Ticket"
                          className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ticket Detail Drawer Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold font-serif text-slate-900">Ticket & QR Details</h3>
              <button onClick={() => setSelectedBooking(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col items-center bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 text-center">
              <div className="p-3 bg-white rounded-xl shadow-md border border-slate-200">
                <QRCodeSVG value={selectedBooking.qrCode} size={150} />
              </div>
              <div className="font-mono text-sm font-bold text-slate-900">{selectedBooking.ticketNumber}</div>
              <div className="text-xs text-slate-500 font-mono">QR String: {selectedBooking.qrCode}</div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs text-slate-700">
              <div>
                <span className="text-slate-500 block">Visitor Name</span>
                <strong className="text-slate-900 text-sm">{selectedBooking.visitorName}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Visit Date</span>
                <strong className="text-slate-900 text-sm">{selectedBooking.visitDate}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Ticket Type</span>
                <span>{selectedBooking.ticketType}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Visitors</span>
                <span>{selectedBooking.adults} Adults, {selectedBooking.children || 0} Children</span>
              </div>
              <div>
                <span className="text-slate-500 block">Status</span>
                <span className="text-emerald-700 font-bold">{selectedBooking.status}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Payment Ref</span>
                <span className="font-mono">{selectedBooking.paymentReference}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs hover:bg-slate-200"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reissue Confirmation Modal */}
      {reissueConfirmTicket && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-amber-600">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="font-bold text-base font-serif text-slate-900">Reissue Ticket Authorization</h3>
            </div>
            
            <p className="text-xs text-slate-600">
              You are reissuing ticket <strong>{reissueConfirmTicket.ticketNumber}</strong> for visitor <strong>{reissueConfirmTicket.visitorName}</strong>. 
              This will generate a fresh QR code and set status back to Valid.
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setReissueConfirmTicket(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  reissueTicket(reissueConfirmTicket.ticketNumber);
                  setReissueConfirmTicket(null);
                }}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm"
              >
                Confirm Reissue
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
