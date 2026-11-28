import React, { useState, useEffect } from 'react';
import {
  X,
  LayoutDashboard,
  Calendar,
  Users,
  Scissors,
  Award,
  CreditCard,
  TrendingUp,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Clock,
  Sparkles,
} from 'lucide-react';
import { AdminAuth } from './AdminAuth.jsx';
import { AdminOverview } from './AdminOverview.jsx';
import { AdminAppointments } from './AdminAppointments.jsx';
import { AdminCustomers } from './AdminCustomers.jsx';
import { AdminServices } from './AdminServices.jsx';
import { AdminStylists } from './AdminStylists.jsx';
import { AdminPayments } from './AdminPayments.jsx';
import { AdminAnalytics } from './AdminAnalytics.jsx';
import { adminApi } from '../../services/api.js';

export const AdminPortalModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));

  // Check auth state
  useEffect(() => {
    if (!isOpen) return;

    const token = localStorage.getItem('roots_admin_token');
    const savedAdmin = localStorage.getItem('roots_admin_data');

    if (token && savedAdmin) {
      try {
        setAdmin(JSON.parse(savedAdmin));
      } catch (e) {
        setAdmin(null);
      }
    } else {
      setAdmin(null);
    }
  }, [isOpen]);

  // Clock ticker
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
    }, 15000);
    return () => clearInterval(interval);
  }, [isOpen]);

  // Load live dashboard stats
  const loadDashboardStats = async () => {
    if (!admin) return;
    setLoadingStats(true);
    try {
      const res = await adminApi.getDashboardStats();
      if (res && res.data) {
        setStats(res.data);
      }
    } catch (err) {
      console.warn('[Admin Dashboard Stats Error]', err.message);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (admin && isOpen) {
      loadDashboardStats();
    }
  }, [admin, isOpen]);

  if (!isOpen) return null;

  const handleLogout = () => {
    localStorage.removeItem('roots_admin_token');
    localStorage.removeItem('roots_admin_data');
    setAdmin(null);
    setStats(null);
    setActiveTab('overview');
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'appointments', label: 'Reservations', icon: Calendar },
    { id: 'customers', label: 'Clientele', icon: Users },
    { id: 'services', label: 'Service Menu', icon: Scissors },
    { id: 'stylists', label: 'Specialists', icon: Award },
    { id: 'payments', label: 'Revenue & Taxes', icon: CreditCard },
    { id: 'analytics', label: 'Business Reports', icon: TrendingUp },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(5, 5, 5, 0.96)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        flexDirection: 'column',
        color: '#F8F6F0',
        fontFamily: 'var(--font-sans)',
        overflow: 'hidden',
      }}
    >
      {/* Top Operations Header */}
      <header
        style={{
          height: '72px',
          borderBottom: '1px solid rgba(198, 161, 91, 0.25)',
          backgroundColor: '#0A0A0A',
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        {/* Brand & Crest */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid #C6A15B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(198, 161, 91, 0.2), rgba(8, 8, 8, 0.95))',
              color: '#C6A15B',
              fontWeight: 700,
              fontSize: '1.2rem',
              fontFamily: 'var(--font-display)',
              boxShadow: '0 0 15px rgba(198, 161, 91, 0.2)',
            }}
          >
            R
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  letterSpacing: '0.14em',
                  fontWeight: 700,
                  color: '#F8F6F0',
                }}
              >
                ROOTS <span style={{ color: '#C6A15B' }}>STUDIEOZ</span>
              </span>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(198, 161, 91, 0.18)',
                  color: '#E5C77A',
                  fontSize: '0.66rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Atelier Console
              </span>
            </div>
            <div
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: '#8A8275',
                textTransform: 'uppercase',
                marginTop: '1px',
              }}
            >
              Saloon Operations &bull; Phaltan, Maharashtra
            </div>
          </div>
        </div>

        {/* Right Admin Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {admin && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#A6A097', fontSize: '0.78rem' }}>
                <Clock size={14} style={{ color: '#C6A15B' }} />
                <span>{currentTime} IST</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(198, 161, 91, 0.2)',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                }}
              >
                <ShieldCheck size={15} style={{ color: '#4ADE80' }} />
                <span style={{ fontWeight: 600, color: '#F8F6F0' }}>{admin.name || 'Saloon Director'}</span>
              </div>

              <button
                onClick={loadDashboardStats}
                title="Refresh real-time statistics"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#A6A097',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C6A15B')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A6A097')}
              >
                <RefreshCw size={17} className={loadingStats ? 'animate-spin' : ''} />
              </button>

              <button
                onClick={handleLogout}
                title="Log out of atelier console"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#A6A097',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.78rem',
                  padding: '4px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F87171')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A6A097')}
              >
                <LogOut size={16} /> Exit
              </button>
            </div>
          )}

          {/* Close Modal Button */}
          <button
            onClick={onClose}
            aria-label="Close Admin Console"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(198, 161, 91, 0.3)',
              color: '#C6A15B',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(198, 161, 91, 0.2)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <X size={20} />
          </button>
        </div>
      </header>

      {/* Main Body */}
      {!admin ? (
        <div style={{ flex: 1, overflowY: 'auto', padding: '40px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AdminAuth onLoginSuccess={(adminUser) => setAdmin(adminUser)} />
        </div>
      ) : (
        <div className="portal-layout-container" style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Left Sidebar */}
          <aside
            className="portal-sidebar"
            style={{
              width: '240px',
              backgroundColor: '#0C0C0C',
              borderRight: '1px solid rgba(198, 161, 91, 0.15)',
              padding: '24px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              flexShrink: 0,
            }}
          >
            <div style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8A8275', padding: '0 12px 10px', fontWeight: 600 }}>
              Saloon Operations
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isActive ? 'rgba(198, 161, 91, 0.18)' : 'transparent',
                    color: isActive ? '#E5C77A' : '#A6A097',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                    boxShadow: isActive ? 'inset 3px 0 0 #C6A15B' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.color = '#F8F6F0';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#A6A097';
                    }
                  }}
                >
                  <Icon size={17} style={{ color: isActive ? '#C6A15B' : '#8A8275' }} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="portal-sidebar-shortcut" style={{ marginTop: 'auto', padding: '16px 12px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <div style={{ fontSize: '0.72rem', color: '#8A8275', lineHeight: 1.4 }}>
                <strong>ROOTS STUDIEOZ</strong><br />
                Phaltan, Maharashtra<br />
                <span style={{ color: '#4ADE80' }}>&bull; MySQL Synchronized</span>
              </div>
            </div>
          </aside>

          {/* Right Main Scrollable View */}
          <main
            className="portal-content"
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '30px 36px',
              backgroundColor: '#080808',
            }}
          >
            {activeTab === 'overview' && (
              <AdminOverview stats={stats} loading={loadingStats} onNavigateTab={setActiveTab} />
            )}
            {activeTab === 'appointments' && (
              <AdminAppointments onRefreshOverview={loadDashboardStats} />
            )}
            {activeTab === 'customers' && <AdminCustomers />}
            {activeTab === 'services' && <AdminServices />}
            {activeTab === 'stylists' && <AdminStylists />}
            {activeTab === 'payments' && <AdminPayments />}
            {activeTab === 'analytics' && <AdminAnalytics />}
          </main>
        </div>
      )}
    </div>
  );
};
