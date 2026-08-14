import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { jsPDF } from 'jspdf';
import { 
  CheckCircle2, 
  Download, 
  Mail, 
  QrCode, 
  Calendar, 
  User, 
  Phone, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Printer,
  X
} from 'lucide-react';

export default function BookingConfirmation() {
  const { lastConfirmedBooking, setActiveView, emailTemplate } = useApp();
  const [showEmailToast, setShowEmailToast] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  if (!lastConfirmedBooking) {
    return (
      <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border border-[#eee0cb] shadow-lg text-center max-w-md space-y-4">
          <h2 className="text-xl font-bold text-[#0f233d] font-serif">No Active Booking Found</h2>
          <p className="text-xs text-slate-600">Please start a new booking selection to generate an entry ticket.</p>
          <button
            onClick={() => setActiveView('ticket-select')}
            className="px-6 py-3 rounded-xl bg-[#c85a32] text-white text-xs font-bold uppercase tracking-wider"
          >
            Go to Ticket Selection
          </button>
        </div>
      </div>
    );
  }

  const b = lastConfirmedBooking;

  // Mock Email Trigger Action
  const handleEmailTicket = () => {
    setShowEmailToast(true);
    setTimeout(() => {
      setShowEmailToast(false);
    }, 4000);
  };

  // Generate & Download PDF Ticket
  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a5'
    });

    // Outer Header Band
    doc.setFillColor(15, 35, 61); // #0f233d
    doc.rect(0, 0, 148, 30, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('MUTRAH FORT - OMAN', 10, 14);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('OFFICIAL QR ACCESS TICKET', 10, 22);

    // Main Ticket Information Box
    doc.setDrawColor(226, 203, 171);
    doc.setFillColor(253, 251, 247);
    doc.roundedRect(10, 35, 128, 160, 4, 4, 'FD');

    doc.setTextColor(200, 90, 50); // #c85a32
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`TICKET NO: ${b.ticketNumber}`, 16, 46);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');

    let y = 56;
    doc.text(`Visitor Name: ${b.visitorName}`, 16, y); y += 7;
    doc.text(`Nationality: ${b.nationality}`, 16, y); y += 7;
    doc.text(`Visit Date: ${b.visitDate}`, 16, y); y += 7;
    doc.text(`Ticket Type: ${b.ticketType}`, 16, y); y += 7;
    doc.text(`Visitors: ${b.adults} Adult(s), ${b.children || 0} Child(ren)`, 16, y); y += 7;
    doc.text(`Total Paid: ${b.totalAmount.toFixed(2)} OMR`, 16, y); y += 7;
    doc.text(`Payment Ref: ${b.paymentReference}`, 16, y); y += 12;

    doc.setDrawColor(200, 200, 200);
    doc.line(16, y, 132, y); y += 10;

    doc.setFont('helvetica', 'bold');
    doc.text('GATE SCANNER CODE', 16, y); y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`Present code ${b.qrCode} at Mutrah Fort entrance gate turnstile.`, 16, y); y += 10;

    // Footer note
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(7);
    doc.text('Valid for specified date only. Opening hours: 08:00 AM - 08:00 PM Daily.', 16, 185);

    doc.save(`Mutrah_Fort_Ticket_${b.ticketNumber}.pdf`);
  };

  const formattedEmailBody = emailTemplate.body
    .replace('{{ticket_number}}', b.ticketNumber)
    .replace('{{visitor_name}}', b.visitorName)
    .replace('{{visit_date}}', b.visitDate)
    .replace('{{ticket_type}}', b.ticketType)
    .replace('{{adults}}', b.adults)
    .replace('{{children}}', b.children || 0)
    .replace('{{total_amount}}', b.totalAmount.toFixed(2))
    .replace('{{payment_ref}}', b.paymentReference);

  return (
    <div className="min-h-screen bg-[#fdfbf7] py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Email Toast Banner */}
      {showEmailToast && (
        <div className="fixed top-6 right-6 z-50 bg-[#10b981] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <Mail className="w-6 h-6 text-white" />
          <div>
            <h4 className="font-bold text-sm">Ticket Emailed Successfully!</h4>
            <p className="text-xs text-emerald-100">Sent digital pass to {b.email}</p>
          </div>
        </div>
      )}

      {/* Email Preview Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden border border-[#eee0cb]">
            <div className="bg-[#0f233d] text-white p-5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#d99b26]" />
                <h3 className="font-bold font-serif text-sm">Email Delivery Preview</h3>
              </div>
              <button 
                onClick={() => setShowEmailModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs font-mono bg-slate-50 border-b border-slate-200 text-slate-800 whitespace-pre-wrap max-h-96 overflow-y-auto">
              <div className="text-slate-500 font-sans border-b border-slate-200 pb-2">
                <strong>To:</strong> {b.email} <br />
                <strong>Subject:</strong> {emailTemplate.subject.replace('{{ticket_number}}', b.ticketNumber)}
              </div>
              {formattedEmailBody}
            </div>

            <div className="p-4 bg-white flex justify-between items-center">
              <span className="text-[11px] text-slate-500">Sent via Mutrah Fort Automated Notification System</span>
              <button
                onClick={() => {
                  setShowEmailModal(false);
                  handleEmailTicket();
                }}
                className="px-5 py-2 rounded-xl bg-[#10b981] hover:bg-emerald-600 text-white font-bold text-xs"
              >
                Send Email Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Success Header Banner */}
        <div className="bg-[#10b981] text-white p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>BOOKING CONFIRMED & APPROVED</span>
            </div>
            <h1 className="text-3xl font-extrabold font-serif">
              See You at Mutrah Fort!
            </h1>
            <p className="text-sm text-emerald-100">
              Booking Reference: <span className="font-mono font-bold text-white tracking-wide bg-emerald-900/40 px-2 py-0.5 rounded">{b.ticketNumber}</span>
            </p>
          </div>

          {/* Quick Demo Gate CTA */}
          <button
            onClick={() => setActiveView('scanner')}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f233d] hover:bg-[#1e3a5f] text-white font-bold text-xs shadow-lg uppercase tracking-wider transition-transform hover:scale-105 flex-shrink-0"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Test Scan at Gate (Demo)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Ticket Card */}
        <div className="bg-white rounded-3xl border-2 border-[#eee0cb] shadow-xl overflow-hidden grid lg:grid-cols-12">
          
          {/* Left QR Section */}
          <div className="lg:col-span-5 bg-[#0f233d] text-white p-8 flex flex-col items-center justify-center text-center space-y-6">
            <div className="p-4 bg-white rounded-2xl shadow-2xl border-4 border-[#d99b26]">
              <QRCodeSVG
                value={b.qrCode}
                size={180}
                level="H"
                includeMargin={true}
              />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#d99b26] font-bold">
                GATE ENTRANCE BARCODE
              </span>
              <div className="font-mono font-bold text-lg text-white tracking-widest">
                {b.qrCode}
              </div>
              <p className="text-[11px] text-slate-300">
                Scan this QR code at the turnstile gate for instant access.
              </p>
            </div>
          </div>

          {/* Right Ticket Details Section */}
          <div className="lg:col-span-7 p-8 space-y-6">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#c85a32] uppercase tracking-wider">OFFICIAL ADMISSION TICKET</span>
                <h3 className="text-xl font-bold text-slate-900 font-serif">{b.ticketType}</h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                Status: {b.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block mb-0.5">Visitor Name</span>
                <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#c85a32]" />
                  {b.visitorName}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">Visit Date</span>
                <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#1e3a5f]" />
                  {b.visitDate}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">Total Visitors</span>
                <span className="font-semibold text-slate-800">
                  {b.adults} Adult(s), {b.children || 0} Child(ren)
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">Payment Reference</span>
                <span className="font-mono font-semibold text-slate-800">{b.paymentReference}</span>
              </div>
            </div>

            {/* Delivery Action Buttons */}
            <div className="pt-6 border-t border-slate-100 grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => setShowEmailModal(true)}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1e3a5f] hover:bg-[#0f233d] text-white font-bold text-xs uppercase tracking-wide transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Email Ticket</span>
              </button>

              <button
                onClick={handleDownloadPDF}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#c85a32] hover:bg-[#a84320] text-white font-bold text-xs uppercase tracking-wide transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Ticket</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
