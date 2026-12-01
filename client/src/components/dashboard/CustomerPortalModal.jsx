import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Calendar,
  Clock,
  CreditCard,
  Settings,
  LogOut,
  Sparkles,
  LayoutDashboard,
  History,
  ShieldCheck,
} from 'lucide-react';
import { CustomerAuth } from './CustomerAuth.jsx';
import { DashboardOverview } from './DashboardOverview.jsx';
import { MyAppointments } from './MyAppointments.jsx';
import { AppointmentHistory } from './AppointmentHistory.jsx';
import { PaymentHistory } from './PaymentHistory.jsx';
import { CustomerProfile } from './CustomerProfile.jsx';
import { customerApi } from '../../services/api.js';

export const CustomerPortalModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'appointments' | 'history' | 'payments' | 'profile'
  const [customer, setCustomer] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loadingMetrics, setLoadingMetrics] = useState(false);

  // Check auth state on mount and when modal opens
  useEffect(() => {
    if (!isOpen) return;

    const token = localStorage.getItem('roots_customer_token');
    const savedCustomer = localStorage.getItem('roots_customer_data');

    if (token && savedCustomer) {
      try {
        setCustomer(JSON.parse(savedCustomer));
      } catch (e) {
        setCustomer(null);
      }
    } else {
      setCustomer(null);
    }
  }, [isOpen]);

  // Load dashboard overview metrics when logged in
  const loadDashboardData = async () => {
    if (!customer) return;
    setLoadingMetrics(true);
    try {
      const res = await customerApi.getDashboard();
      if (res && res.data && res.data.metrics) {
        setMetrics(res.data.metrics);
      }
    } catch (err) {
      console.warn('[Dashboard Metrics Warning]', err.message);
    } finally {
      setLoadingMetrics(false);
    }
  };

  useEffect(() => {
    if (customer && isOpen) {
      loadDashboardData();
    }
  }, [customer, isOpen]);

  if (!isOpen) return null;

  const handleLogout = () => {
    localStorage.removeItem('roots_customer_token');
    localStorage.removeItem('roots_customer_data');
    setCustomer(null);
    setMetrics(null);
    setActiveTab('overview');
  };

  const handleBookNew = () => {
    onClose();
    setTimeout(() => {
      const target = document.querySelector('#book');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 200);
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'appointments', label: 'My Appointments', icon: <Calendar size={18} /> },
    { id: 'history', label: 'Appointment Archive', icon: <History size={18} /> },
    { id: 'payments', label: 'Payment Ledger', icon: <CreditCard size={18} /> },
    { id: 'profile', label: 'Profile & Notes', icon: <Settings size={18} /> },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.92)',
        backdropFilter: 'blur(10px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.25s ease-out',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1160px',
          height: '90vh',
          backgroundColor: '#0A0A0A',
          border: '1px solid #C6A15B',
          borderRadius: '4px',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.95), 0 0 50px rgba(198, 161, 91, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top Header Bar */}
        <div
          className="portal-header-bar"
          style={{
            padding: '16px 28px',
            backgroundColor: '#121212',
            borderBottom: '1px solid rgba(198, 161, 91, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand Insignia */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid #C6A15B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#C6A15B',
                backgroundColor: 'rgba(198, 161, 91, 0.1)',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.1rem',
              }}
            >
              R
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                ROOTS <span style={{ color: '#C6A15B' }}>STUDIEOZ</span> &bull; CLIENT LOUNGE
              </div>
              <div style={{ fontSize: '0.68rem', color: '#8E887E', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                CUSTOMER APPOINTMENT &amp; PAYMENT CONCIERGE &bull; PHALTAN
              </div>
            </div>
          </div>

          {/* Right Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {customer && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ textAlign: 'right', display: 'none', md: 'block' }} className="desktop-nav">
                  <div style={{ color: '#F8F6F0', fontSize: '0.82rem', fontWeight: 600 }}>{customer.name}</div>
                  <div style={{ color: '#C6A15B', fontSize: '0.7rem' }}>{customer.email}</div>
                </div>
                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    backgroundColor: 'rgba(220, 53, 69, 0.12)',
                    border: '1px solid rgba(220, 53, 69, 0.35)',
                    borderRadius: '2px',
                    color: '#ff8a8a',
                    cursor: 'pointer',
                    fontSize: '0.72rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  <LogOut size={13} />
                  <span>SIGN OUT</span>
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              aria-label="Close Dashboard"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#A6A097',
                cursor: 'pointer',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Dashboard Main Area */}
        <div className="portal-layout-container" style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          
          {/* If NOT logged in: Show Auth component */}
          {!customer ? (
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '30px',
              }}
            >
              <CustomerAuth
                onAuthSuccess={(userData) => {
                  setCustomer(userData);
                }}
              />
            </div>
          ) : (
            <>
              {/* Authenticated Left Navigation Sidebar */}
              <div
                className="portal-sidebar"
                style={{
                  width: '240px',
                  backgroundColor: '#101010',
                  borderRight: '1px solid rgba(198, 161, 91, 0.16)',
                  padding: '24px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span
                    style={{
                      fontSize: '0.66rem',
                      letterSpacing: '0.2em',
                      color: '#8E887E',
                      textTransform: 'uppercase',
                      padding: '0 12px 10px',
                    }}
                  >
                    DASHBOARD MENU
                  </span>

                  {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 14px',
                          backgroundColor: isActive ? 'rgba(198, 161, 91, 0.15)' : 'transparent',
                          color: isActive ? '#C6A15B' : '#EAE5D9',
                          border: isActive ? '1px solid rgba(198, 161, 91, 0.5)' : '1px solid transparent',
                          borderRadius: '2px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8rem',
                          fontWeight: isActive ? 600 : 400,
                          letterSpacing: '0.06em',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        <div style={{ color: isActive ? '#C6A15B' : '#8E887E' }}>{item.icon}</div>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Direct Booking Shortcut */}
                <div className="portal-sidebar-shortcut" style={{ padding: '16px 12px', backgroundColor: '#141414', border: '1px solid rgba(198, 161, 91, 0.2)', borderRadius: '2px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.68rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                    Need a touch-up?
                  </span>
                  <button
                    onClick={handleBookNew}
                    className="btn-gold"
                    style={{ width: '100%', padding: '10px', fontSize: '0.74rem' }}
                  >
                    <Sparkles size={13} />
                    <span>BOOK SESSION</span>
                  </button>
                </div>
              </div>

              {/* Authenticated Right Content View */}
              <div
                className="portal-content"
                style={{
                  flex: 1,
                  padding: '30px',
                  overflowY: 'auto',
                  backgroundColor: '#080808',
                }}
              >
                {activeTab === 'overview' && (
                  <DashboardOverview
                    metrics={metrics}
                    customer={customer}
                    onNavigateTab={(tab) => setActiveTab(tab)}
                    onBookNew={handleBookNew}
                  />
                )}

                {activeTab === 'appointments' && (
                  <MyAppointments onBookNew={handleBookNew} />
                )}

                {activeTab === 'history' && (
                  <AppointmentHistory />
                )}

                {activeTab === 'payments' && (
                  <PaymentHistory />
                )}

                {activeTab === 'profile' && (
                  <CustomerProfile
                    customer={customer}
                    onProfileUpdated={(updated) => setCustomer(updated)}
                  />
                )}
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};
