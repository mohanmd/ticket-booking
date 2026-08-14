import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/public/Header';
import LandingPage from './components/public/LandingPage';
import TicketSelection from './components/public/TicketSelection';
import VisitorInfo from './components/public/VisitorInfo';
import BookingSummary from './components/public/BookingSummary';
import PaymentPage from './components/public/PaymentPage';
import BookingConfirmation from './components/public/BookingConfirmation';
import GateScannerDemo from './components/public/GateScannerDemo';
import MobileAppView from './components/public/MobileAppView';

import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/Dashboard';
import StaffBooking from './components/admin/StaffBooking';
import TicketManagement from './components/admin/TicketManagement';
import VisitorManagement from './components/admin/VisitorManagement';
import PaymentManagement from './components/admin/PaymentManagement';
import ReportsEngine from './components/admin/ReportsEngine';
import SystemConfiguration from './components/admin/SystemConfiguration';

function MainAppContent() {
  const { activeView, adminTab, adminAuth } = useApp();

  // Mobile App Dedicated View
  if (activeView === 'mobile') {
    return <MobileAppView />;
  }

  // Admin Portal View
  if (activeView === 'admin') {
    if (!adminAuth.isLoggedIn) {
      return <AdminLogin />;
    }

    return (
      <AdminLayout>
        {adminTab === 'dashboard' && <Dashboard />}
        {adminTab === 'pos-booking' && <StaffBooking />}
        {adminTab === 'tickets' && <TicketManagement />}
        {adminTab === 'visitors' && <VisitorManagement />}
        {adminTab === 'payments' && <PaymentManagement />}
        {adminTab === 'reports' && <ReportsEngine />}
        {adminTab === 'config' && <SystemConfiguration />}
      </AdminLayout>
    );
  }

  // Gate Scanner Demo View
  if (activeView === 'scanner') {
    return (
      <div>
        <Header />
        <GateScannerDemo />
      </div>
    );
  }

  // Public Booking Portal Views
  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col justify-between">
      <div>
        <Header />

        <main>
          {activeView === 'landing' && <LandingPage />}
          {activeView === 'ticket-select' && <TicketSelection />}
          {activeView === 'visitor-info' && <VisitorInfo />}
          {activeView === 'summary' && <BookingSummary />}
          {activeView === 'payment' && <PaymentPage />}
          {activeView === 'confirmation' && <BookingConfirmation />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
