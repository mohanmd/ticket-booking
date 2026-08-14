import React, { createContext, useContext, useState } from 'react';
import { 
  INITIAL_TICKET_TYPES, 
  INITIAL_BOOKINGS, 
  DEFAULT_SYSTEM_CONFIG, 
  INITIAL_HOLIDAYS,
  INITIAL_EMAIL_TEMPLATE 
} from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Main data collections
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [ticketTypes, setTicketTypes] = useState(INITIAL_TICKET_TYPES);
  const [systemConfig, setSystemConfig] = useState(DEFAULT_SYSTEM_CONFIG);
  const [holidays, setHolidays] = useState(INITIAL_HOLIDAYS);
  const [emailTemplate, setEmailTemplate] = useState(INITIAL_EMAIL_TEMPLATE);
  const [scanLogs, setScanLogs] = useState([
    {
      id: 1,
      ticketNumber: 'MF-2026-7420',
      visitorName: 'Sophie Muller',
      timestamp: '2026-08-13 08:30:12',
      outcome: 'Valid',
      message: 'Access Granted'
    }
  ]);

  // Current active view & navigation
  // views: 'landing', 'ticket-select', 'visitor-info', 'summary', 'payment', 'confirmation', 'scanner', 'admin'
  const [activeView, setActiveView] = useState('landing');
  const [adminTab, setAdminTab] = useState('dashboard'); // 'dashboard', 'tickets', 'visitors', 'payments', 'reports', 'config'

  // Admin authentication state
  const [adminAuth, setAdminAuth] = useState({
    isLoggedIn: false,
    username: '',
    role: 'Super Admin'
  });

  // Active Draft Booking Flow
  const [bookingDraft, setBookingDraft] = useState({
    ticketTypeId: 'general',
    visitDate: new Date().toISOString().split('T')[0],
    adults: 1,
    children: 0,
    visitorName: '',
    nationality: 'Oman',
    email: '',
    mobileCountryCode: '+968',
    mobileNumber: '',
    paymentOutcomeChoice: 'Success' // Simulation toggle for payment page: 'Success' | 'Failed' | 'Cancelled'
  });

  // Last confirmed booking object (shown in confirmation screen)
  const [lastConfirmedBooking, setLastConfirmedBooking] = useState(null);

  // Helper functions to update draft
  const updateDraft = (fields) => {
    setBookingDraft((prev) => ({ ...prev, ...fields }));
  };

  const resetDraft = () => {
    setBookingDraft({
      ticketTypeId: 'general',
      visitDate: new Date().toISOString().split('T')[0],
      adults: 1,
      children: 0,
      visitorName: '',
      nationality: 'Oman',
      email: '',
      mobileCountryCode: '+968',
      mobileNumber: '',
      paymentOutcomeChoice: 'Success'
    });
  };

  // Complete Payment & Create Booking
  const finalizeBooking = (forcedOutcome = null) => {
    const outcome = forcedOutcome || bookingDraft.paymentOutcomeChoice;
    const selectedTicket = ticketTypes.find(t => t.id === bookingDraft.ticketTypeId) || ticketTypes[0];
    
    // Calculate total price
    let subtotal = 0;
    if (selectedTicket.id === 'family') {
      subtotal = selectedTicket.priceAdult; // base family rate
    } else {
      subtotal = (selectedTicket.priceAdult * bookingDraft.adults) + (selectedTicket.priceChild * (bookingDraft.children || 0));
    }
    const taxAmount = (subtotal * (systemConfig.taxRatePercent / 100));
    const grandTotal = subtotal + taxAmount;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const ticketNum = `MF-2026-${randomSuffix}`;
    const payRef = `PAY-OMN-${Math.floor(10000 + Math.random() * 90000)}`;

    if (outcome === 'Success') {
      const newBooking = {
        ticketNumber: ticketNum,
        qrCode: `${ticketNum}-QR`,
        visitorName: bookingDraft.visitorName || 'Valued Visitor',
        nationality: bookingDraft.nationality || 'Oman',
        email: bookingDraft.email || 'visitor@example.com',
        mobile: `${bookingDraft.mobileCountryCode} ${bookingDraft.mobileNumber}`,
        adults: bookingDraft.adults,
        children: bookingDraft.children,
        visitDate: bookingDraft.visitDate,
        ticketType: selectedTicket.name,
        quantity: selectedTicket.id === 'family' ? (bookingDraft.adults + bookingDraft.children) : (bookingDraft.adults + bookingDraft.children),
        subtotal: subtotal,
        totalAmount: grandTotal,
        status: 'Valid',
        paymentStatus: 'Success',
        paymentReference: payRef,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };

      setBookings((prev) => [newBooking, ...prev]);
      setLastConfirmedBooking(newBooking);
      setActiveView('confirmation');
      return { success: true, booking: newBooking };
    } else if (outcome === 'Failed') {
      // Record failed transaction in history
      const failedRecord = {
        ticketNumber: ticketNum,
        qrCode: `${ticketNum}-FAIL`,
        visitorName: bookingDraft.visitorName || 'Valued Visitor',
        nationality: bookingDraft.nationality,
        email: bookingDraft.email,
        mobile: `${bookingDraft.mobileCountryCode} ${bookingDraft.mobileNumber}`,
        adults: bookingDraft.adults,
        children: bookingDraft.children,
        visitDate: bookingDraft.visitDate,
        ticketType: selectedTicket.name,
        quantity: bookingDraft.adults + bookingDraft.children,
        totalAmount: grandTotal,
        status: 'Cancelled',
        paymentStatus: 'Failed',
        paymentReference: `PAY-FAIL-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      setBookings((prev) => [failedRecord, ...prev]);
      return { success: false, reason: 'Failed', booking: failedRecord };
    } else {
      // Cancelled outcome
      return { success: false, reason: 'Cancelled' };
    }
  };

  // Gate Scanner Validation Engine
  const validateScanTicket = (inputCode) => {
    const cleanCode = (inputCode || '').trim();
    if (!cleanCode) {
      return { valid: false, code: 'EMPTY', message: 'Please enter or select a valid ticket number.' };
    }

    // Find booking matching ticketNumber or qrCode
    const target = bookings.find(
      b => b.ticketNumber.toLowerCase() === cleanCode.toLowerCase() ||
           b.qrCode.toLowerCase() === cleanCode.toLowerCase()
    );

    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    // 1. Existence check
    if (!target) {
      const result = { valid: false, code: 'NOT_FOUND', message: 'Ticket Not Found in System Database.' };
      logScan('Unknown', 'Invalid', result.message);
      return result;
    }

    // 2. Payment status check
    if (target.paymentStatus !== 'Success') {
      const result = { valid: false, code: 'UNPAID', message: 'Payment Not Completed / Transaction Failed.', ticket: target };
      logScan(target.ticketNumber, 'Invalid', result.message);
      return result;
    }

    // 3. Expiry / Date check
    const today = new Date().toISOString().split('T')[0];
    if (target.status === 'Expired' || target.visitDate < today) {
      const result = { valid: false, code: 'EXPIRED', message: `Ticket Expired. Valid for ${target.visitDate} only.`, ticket: target };
      logScan(target.ticketNumber, 'Invalid', result.message);
      return result;
    }

    // 4. Used status check
    if (target.status === 'Used') {
      const result = { valid: false, code: 'ALREADY_USED', message: 'Ticket Already Used at Gate Scanner.', ticket: target };
      logScan(target.ticketNumber, 'Invalid', result.message);
      return result;
    }

    // 5. Cancelled check
    if (target.status === 'Cancelled') {
      const result = { valid: false, code: 'CANCELLED', message: 'Ticket Has Been Cancelled.', ticket: target };
      logScan(target.ticketNumber, 'Invalid', result.message);
      return result;
    }

    // 6. VALID! Flip status to Used immediately in state
    setBookings((prev) =>
      prev.map(b => b.ticketNumber === target.ticketNumber ? { ...b, status: 'Used' } : b)
    );

    const updatedTarget = { ...target, status: 'Used' };
    logScan(target.ticketNumber, 'Valid', 'Entry Granted - Barrier Released');

    return {
      valid: true,
      code: 'GRANTED',
      message: 'Access Granted! Welcome to Mutrah Fort.',
      ticket: updatedTarget
    };
  };

  const logScan = (ticketNumber, outcome, message) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setScanLogs((prev) => [
      {
        id: Date.now(),
        ticketNumber,
        timestamp: `${new Date().toISOString().split('T')[0]} ${nowStr}`,
        outcome,
        message
      },
      ...prev
    ]);
  };

  // Admin Actions
  const cancelTicket = (ticketNum) => {
    setBookings((prev) =>
      prev.map(b => b.ticketNumber === ticketNum ? { ...b, status: 'Cancelled' } : b)
    );
  };

  const reissueTicket = (ticketNum) => {
    const newRef = `MF-2026-REISSUE-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookings((prev) =>
      prev.map(b => b.ticketNumber === ticketNum ? { 
        ...b, 
        status: 'Valid', 
        ticketNumber: newRef,
        qrCode: `${newRef}-QR`
      } : b)
    );
  };

  // Ticket Types Admin Config
  const addTicketType = (newType) => {
    setTicketTypes((prev) => [...prev, { ...newType, id: `type-${Date.now()}` }]);
  };

  const updateTicketType = (id, updatedFields) => {
    setTicketTypes((prev) =>
      prev.map(t => t.id === id ? { ...t, ...updatedFields } : t)
    );
  };

  const deleteTicketType = (id) => {
    setTicketTypes((prev) => prev.filter(t => t.id !== id));
  };

  // Admin Auth
  const loginAdmin = (username, password) => {
    if (username === 'admin' && password === 'fort2026') {
      setAdminAuth({
        isLoggedIn: true,
        username: 'Admin Staff',
        role: 'Super Admin'
      });
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setAdminAuth({
      isLoggedIn: false,
      username: '',
      role: ''
    });
  };

  return (
    <AppContext.Provider
      value={{
        bookings,
        ticketTypes,
        systemConfig,
        holidays,
        emailTemplate,
        scanLogs,
        activeView,
        setActiveView,
        adminTab,
        setAdminTab,
        adminAuth,
        bookingDraft,
        updateDraft,
        resetDraft,
        finalizeBooking,
        lastConfirmedBooking,
        setLastConfirmedBooking,
        validateScanTicket,
        cancelTicket,
        reissueTicket,
        addTicketType,
        updateTicketType,
        deleteTicketType,
        setSystemConfig,
        setHolidays,
        setEmailTemplate,
        loginAdmin,
        logoutAdmin
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
