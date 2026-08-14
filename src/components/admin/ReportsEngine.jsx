import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { jsPDF } from 'jspdf';
import { 
  FileSpreadsheet, 
  Download, 
  FileText
} from 'lucide-react';

export default function ReportsEngine() {
  const { bookings, scanLogs } = useApp();
  const [activeReport, setActiveReport] = useState('daily');

  const reportTabs = [
    { id: 'daily', name: '1. Daily Sales Report' },
    { id: 'monthly', name: '2. Monthly Sales Report' },
    { id: 'annual', name: '3. Annual Sales Report' },
    { id: 'visitor-stats', name: '4. Visitor Statistics' },
    { id: 'ticket-usage', name: '5. Ticket Usage Report' },
    { id: 'payment-report', name: '6. Payment Report' },
    { id: 'entry-logs', name: '7. Entry Logs' },
    { id: 'cancelled-tickets', name: '8. Cancelled Tickets' }
  ];

  const handleExportCSV = () => {
    let csvContent = `data:text/csv;charset=utf-8,Mutrah Fort Report: ${activeReport.toUpperCase()}\n\n`;

    if (activeReport === 'entry-logs') {
      csvContent += "Timestamp,Ticket Number,Outcome,Message\n";
      scanLogs.forEach(l => {
        csvContent += `"${l.timestamp}","${l.ticketNumber}","${l.outcome}","${l.message}"\n`;
      });
    } else {
      csvContent += "Ticket Number,Visitor Name,Date,Ticket Type,Amount (OMR),Status,Payment Status\n";
      bookings.forEach(b => {
        csvContent += `"${b.ticketNumber}","${b.visitorName}","${b.visitDate}","${b.ticketType}",${b.totalAmount.toFixed(2)},"${b.status}","${b.paymentStatus}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Mutrah_Fort_Report_${activeReport}_${new Date().toISOString().substring(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    doc.setFillColor(15, 35, 61);
    doc.rect(0, 0, 210, 25, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`MUTRAH FORT HERITAGE REPORT: ${activeReport.toUpperCase()}`, 10, 15);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated on: ${new Date().toISOString().replace('T', ' ').substring(0, 16)}`, 10, 32);

    let y = 42;
    doc.setFont('helvetica', 'bold');
    doc.text('SUMMARY DATA RECORDS', 10, y); y += 8;

    doc.setFont('helvetica', 'normal');
    bookings.slice(0, 15).forEach((b) => {
      doc.text(`${b.ticketNumber} | ${b.visitorName} | ${b.visitDate} | ${b.ticketType} | ${b.totalAmount.toFixed(2)} OMR | Status: ${b.status}`, 10, y);
      y += 6;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save(`Mutrah_Fort_Report_${activeReport}.pdf`);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Selector & Action Buttons Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold font-serif text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-[#c85a32]" />
              Executive Reports & Audit Logs Engine
            </h2>
            <p className="text-xs text-slate-500">Generate, view, and export official heritage site compliance reports.</p>
          </div>

          {/* Export Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold shadow-xs transition-colors"
            >
              <FileText className="w-4 h-4 text-red-600" />
              <span>Export PDF</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold shadow-xs transition-colors"
            >
              <Download className="w-4 h-4 text-emerald-600" />
              <span>Export Excel (.CSV)</span>
            </button>
          </div>
        </div>

        {/* Report Selector Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          {reportTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveReport(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeReport === tab.id
                  ? 'bg-[#c85a32] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Report Table Container */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h3 className="font-bold text-slate-900 font-serif text-sm capitalize">
            Report Data Output: {activeReport.replace('-', ' ')}
          </h3>
          <span className="text-[10px] text-slate-500 font-mono font-bold">
            {activeReport === 'entry-logs' ? `${scanLogs.length} Log Entries` : `${bookings.length} Booking Records`}
          </span>
        </div>

        {activeReport === 'entry-logs' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Ticket Number</th>
                  <th className="p-3">Scan Outcome</th>
                  <th className="p-3">System Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scanLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono text-slate-500">{log.timestamp}</td>
                    <td className="p-3 font-mono font-bold text-slate-900">{log.ticketNumber}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.outcome === 'Valid' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {log.outcome}
                      </span>
                    </td>
                    <td className="p-3">{log.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-3">Ticket #</th>
                  <th className="p-3">Visitor Name</th>
                  <th className="p-3">Visit Date</th>
                  <th className="p-3">Ticket Type</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.ticketNumber} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-slate-900">{b.ticketNumber}</td>
                    <td className="p-3 font-semibold text-slate-800">{b.visitorName}</td>
                    <td className="p-3 font-mono">{b.visitDate}</td>
                    <td className="p-3">{b.ticketType}</td>
                    <td className="p-3 font-mono font-extrabold text-[#c85a32]">
                      {b.totalAmount.toFixed(2)} OMR
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 border border-slate-200">
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 font-mono font-bold text-emerald-700">{b.paymentStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}
