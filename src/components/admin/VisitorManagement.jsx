import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Download, 
  User, 
  History, 
  X
} from 'lucide-react';

export default function VisitorManagement() {
  const { bookings } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVisitor, setSelectedVisitor] = useState(null);

  const visitorProfilesMap = bookings.reduce((acc, b) => {
    const key = (b.email || b.visitorName).toLowerCase();
    if (!acc[key]) {
      acc[key] = {
        name: b.visitorName,
        email: b.email,
        mobile: b.mobile,
        nationality: b.nationality,
        bookings: [b]
      };
    } else {
      acc[key].bookings.push(b);
    }
    return acc;
  }, {});

  const visitorList = Object.values(visitorProfilesMap);

  const filteredVisitors = visitorList.filter(v =>
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.nationality.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,Visitor Name,Email,Mobile,Nationality,Total Visits\n";
    visitorList.forEach(v => {
      csvContent += `"${v.name}","${v.email}","${v.mobile}","${v.nationality}",${v.bookings.length}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Mutrah_Fort_Visitors_${new Date().toISOString().substring(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-serif text-slate-900">Visitor Management</h2>
          <p className="text-xs text-slate-500">Registered visitor logs, lifetime visit counts, and historical bookings.</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search visitor name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs"
            />
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-xs shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Visitors Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-4">Visitor Name</th>
                <th className="p-4">Nationality</th>
                <th className="p-4">Email</th>
                <th className="p-4">Mobile</th>
                <th className="p-4">Total Visits</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVisitors.map((v, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#c85a32]" />
                    {v.name}
                  </td>
                  <td className="p-4">{v.nationality}</td>
                  <td className="p-4 font-mono text-slate-600">{v.email}</td>
                  <td className="p-4 font-mono text-slate-600">{v.mobile}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 font-bold text-slate-800">
                      {v.bookings.length} Visit(s)
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedVisitor(v)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#1e3a5f] hover:bg-[#0f233d] text-white text-xs font-bold flex items-center gap-1.5 ml-auto shadow-xs"
                    >
                      <History className="w-3.5 h-3.5" />
                      <span>Visit History</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Visitor History Drawer */}
      {selectedVisitor && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold font-serif text-slate-900">{selectedVisitor.name}</h3>
                <p className="text-xs text-slate-500">{selectedVisitor.email} • {selectedVisitor.nationality}</p>
              </div>
              <button onClick={() => setSelectedVisitor(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Past Bookings Log</h4>
              {selectedVisitor.bookings.map((b) => (
                <div key={b.ticketNumber} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                  <div className="flex justify-between font-mono font-bold">
                    <span className="text-slate-900">{b.ticketNumber}</span>
                    <span className="text-[#c85a32]">{b.totalAmount.toFixed(2)} OMR</span>
                  </div>
                  <div className="flex justify-between text-slate-600 text-[11px]">
                    <span>{b.ticketType}</span>
                    <span>Visit Date: {b.visitDate}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-slate-200">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      b.status === 'Valid' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      Status: {b.status}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Ref: {b.paymentReference}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedVisitor(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs hover:bg-slate-200"
              >
                Close History
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
