import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  ShieldCheck, 
  RefreshCw, 
  Lock, 
  Unlock, 
  Search,
  UserCheck,
  Building2
} from 'lucide-react';

export default function GateScannerDemo() {
  const { bookings, validateScanTicket, scanLogs, setActiveView } = useApp();

  const [scannedInput, setScannedInput] = useState('');
  const [selectedTicketPreset, setSelectedTicketPreset] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleSelectPreset = (e) => {
    const val = e.target.value;
    setSelectedTicketPreset(val);
    setScannedInput(val);
    setScanResult(null);
  };

  const handleTriggerScan = (e) => {
    e?.preventDefault();
    const codeToScan = scannedInput || selectedTicketPreset;
    if (!codeToScan) return;

    setIsScanning(true);
    setScanResult(null);

    // Simulate 800ms laser hardware beam scan
    setTimeout(() => {
      setIsScanning(false);
      const res = validateScanTicket(codeToScan);
      setScanResult(res);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
              <QrCode className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-serif text-slate-900">MUTRAH FORT GATE SCANNER</h1>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded">
                  PHYSICAL TURNSTILE
                </span>
              </div>
              <p className="text-xs text-slate-600">Simulates the hardware access control gate scanner at Mutrah Fort entrance.</p>
            </div>
          </div>

          <button
            onClick={() => setActiveView('landing')}
            className="text-xs px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-sm font-semibold"
          >
            Exit Scanner
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Scanner Hardware Screen */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Terminal Frame */}
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-xl space-y-6 relative overflow-hidden">
              
              {/* Top Hardware Indicator Light */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-3.5 h-3.5 rounded-full animate-ping ${
                    scanResult?.valid ? 'bg-emerald-500' : scanResult ? 'bg-red-500' : 'bg-[#d99b26]'
                  }`} />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                    GATE TURNSTILE #01 - EAST RAMPART
                  </span>
                </div>
                <div className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  SYSTEM READY
                </div>
              </div>

              {/* Laser Scanning Viewport */}
              <div className="relative h-64 bg-slate-50 rounded-2xl border-2 border-slate-200 flex flex-col items-center justify-center overflow-hidden p-6 text-center shadow-inner">
                
                {/* Laser Animation Bar */}
                {isScanning && (
                  <div className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-red-500 to-emerald-500 shadow-[0_0_15px_#10b981] animate-scan-laser-light z-20" />
                )}

                {/* Outcome Display Overlay */}
                {scanResult ? (
                  scanResult.valid ? (
                    <div className="space-y-4 animate-scale-up">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 border-2 border-emerald-500 flex items-center justify-center mx-auto shadow-md">
                        <ShieldCheck className="w-10 h-10" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-emerald-700 font-serif">ACCESS GRANTED</h2>
                        <p className="text-xs text-slate-600 font-medium mt-1">{scanResult.message}</p>
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold">
                        <Unlock className="w-4 h-4 text-emerald-600" />
                        <span>Turnstile Barrier Released</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-scale-up">
                      <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 border-2 border-red-500 flex items-center justify-center mx-auto shadow-md">
                        <ShieldAlert className="w-10 h-10" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-red-600 font-serif">ENTRY REJECTED</h2>
                        <p className="text-xs text-slate-600 font-medium mt-1">{scanResult.message}</p>
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-800 border border-red-300 text-xs font-bold">
                        <Lock className="w-4 h-4 text-red-600" />
                        <span>Barrier Locked</span>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="space-y-3">
                    <QrCode className="w-16 h-16 text-slate-400 mx-auto animate-pulse" />
                    <p className="text-xs text-slate-600 font-mono font-medium">
                      Align QR Code or Ticket Number under laser scanner...
                    </p>
                  </div>
                )}
              </div>

              {/* Interactive Scan Controls */}
              <form onSubmit={handleTriggerScan} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    1. Select Ticket Preset to Demo:
                  </label>
                  <select
                    value={selectedTicketPreset}
                    onChange={handleSelectPreset}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-[#c85a32]"
                  >
                    <option value="">-- Choose System Ticket to Test --</option>
                    {bookings.map((b) => (
                      <option key={b.ticketNumber} value={b.ticketNumber}>
                        {b.ticketNumber} — {b.visitorName} ({b.ticketType}) [{b.status}] [{b.paymentStatus}]
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    2. Or Type Custom Ticket Code / QR:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. MF-2026-8819"
                      value={scannedInput}
                      onChange={(e) => {
                        setScannedInput(e.target.value);
                        setScanResult(null);
                      }}
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono text-sm uppercase"
                    />
                    <button
                      type="submit"
                      disabled={isScanning || (!scannedInput && !selectedTicketPreset)}
                      className="px-6 py-3 rounded-xl bg-[#10b981] hover:bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 disabled:opacity-50"
                    >
                      {isScanning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <QrCode className="w-4 h-4" />}
                      <span>SCAN TICKET</span>
                    </button>
                  </div>
                </div>
              </form>

            </div>

          </div>

          {/* Right Live Entry Scan Audit Logs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xl">
              <h3 className="font-bold text-slate-900 font-serif flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  Real-time Scan Audit Logs
                </span>
                <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-bold">
                  Live Sync
                </span>
              </h3>

              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {scanLogs.map((log) => (
                  <div 
                    key={log.id}
                    className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                      log.outcome === 'Valid' 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                        : 'bg-red-50 border-red-200 text-red-900'
                    }`}
                  >
                    <div className="flex justify-between font-mono font-bold text-[11px]">
                      <span>{log.ticketNumber}</span>
                      <span className={log.outcome === 'Valid' ? 'text-emerald-700' : 'text-red-700'}>
                        {log.outcome}
                      </span>
                    </div>
                    <p className="text-[11px] opacity-90">{log.message}</p>
                    <div className="text-[10px] text-slate-500 font-mono text-right">{log.timestamp}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#d99b26]" />
                <span>Status changes to <strong>Used</strong> reflect instantly in Admin Portal.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
