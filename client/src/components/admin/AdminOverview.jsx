import React from 'react';
import {
  Calendar,
  CreditCard,
  Users,
  Scissors,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronRight,
  ArrowUpRight,
  Shield,
  Activity,
} from 'lucide-react';

export const AdminOverview = ({ stats, loading, onNavigateTab }) => {
  if (loading || !stats) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px', color: '#A6A097' }}>
        <Sparkles size={32} className="animate-spin" style={{ color: '#C6A15B', margin: '0 auto 16px' }} />
        <p style={{ fontFamily: 'var(--font-sans)', letterSpacing: '0.1em' }}>
          Aggregating real-time saloon operations from database...
        </p>
      </div>
    );
  }

  const { overview, recentBookings = [], recentPayments = [] } = stats;

  const formatPrice = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Welcome Banner */}
      <div
        style={{
          padding: '24px 28px',
          background: 'linear-gradient(135deg, rgba(198, 161, 91, 0.12), rgba(18, 18, 18, 0.95))',
          border: '1px solid rgba(198, 161, 91, 0.3)',
          borderRadius: '14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C6A15B', marginBottom: '4px' }}>
            <Activity size={16} />
            <span style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
              Live Saloon Operations &bull; Phaltan Atelier
            </span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: '#F8F6F0', fontWeight: 700 }}>
            Executive Operations Overview
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#A6A097', marginTop: '4px' }}>
            Real-time business performance synchronized across reservations, clientele, and revenue ledgers.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => onNavigateTab('appointments')}
            style={{
              padding: '10px 18px',
              backgroundColor: '#C6A15B',
              border: 'none',
              borderRadius: '8px',
              color: '#080808',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(198, 161, 91, 0.25)',
            }}
          >
            <Calendar size={15} /> Manage Bookings
          </button>
          <button
            onClick={() => onNavigateTab('analytics')}
            style={{
              padding: '10px 18px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(198, 161, 91, 0.3)',
              borderRadius: '8px',
              color: '#F8F6F0',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <TrendingUp size={15} style={{ color: '#C6A15B' }} /> View Analytics
          </button>
        </div>
      </div>

      {/* Top 4 Core Metrics Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '18px',
        }}
      >
        {/* Total Appointments */}
        <div
          onClick={() => onNavigateTab('appointments')}
          style={{
            padding: '22px',
            background: 'rgba(18, 18, 18, 0.85)',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'transform 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C6A15B';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198, 161, 91, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: '#A6A097', textTransform: 'uppercase' }}>
              Total Appointments
            </span>
            <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(198, 161, 91, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C6A15B' }}>
              <Calendar size={18} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 700, color: '#F8F6F0', marginTop: '10px' }}>
            {overview.totalAppointments}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '0.78rem', color: '#E5C77A' }}>
            <Clock size={13} />
            <span><strong>{overview.todayAppointments}</strong> booked for today</span>
          </div>
        </div>

        {/* Total Revenue */}
        <div
          onClick={() => onNavigateTab('payments')}
          style={{
            padding: '22px',
            background: 'rgba(18, 18, 18, 0.85)',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'transform 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C6A15B';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198, 161, 91, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: '#A6A097', textTransform: 'uppercase' }}>
              Gross Revenue
            </span>
            <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(34, 197, 94, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4ADE80' }}>
              <CreditCard size={18} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 700, color: '#F8F6F0', marginTop: '10px' }}>
            {formatPrice(overview.totalRevenue)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '0.78rem', color: '#4ADE80' }}>
            <CheckCircle2 size={13} />
            <span>{overview.successfulPaymentsCount} paid transactions</span>
          </div>
        </div>

        {/* Registered Clientele */}
        <div
          onClick={() => onNavigateTab('customers')}
          style={{
            padding: '22px',
            background: 'rgba(18, 18, 18, 0.85)',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'transform 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C6A15B';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198, 161, 91, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: '#A6A097', textTransform: 'uppercase' }}>
              Registered Clientele
            </span>
            <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60A5FA' }}>
              <Users size={18} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 700, color: '#F8F6F0', marginTop: '10px' }}>
            {overview.totalCustomers}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '0.78rem', color: '#93C5FD' }}>
            <Sparkles size={13} />
            <span>Verified luxury profiles</span>
          </div>
        </div>

        {/* Active Catalog & Team */}
        <div
          onClick={() => onNavigateTab('services')}
          style={{
            padding: '22px',
            background: 'rgba(18, 18, 18, 0.85)',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'transform 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#C6A15B';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198, 161, 91, 0.25)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: '#A6A097', textTransform: 'uppercase' }}>
              Services & Artists
            </span>
            <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(198, 161, 91, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C6A15B' }}>
              <Scissors size={18} />
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 700, color: '#F8F6F0', marginTop: '10px' }}>
            {overview.totalActiveServices} <span style={{ fontSize: '1rem', color: '#8A8275', fontWeight: 400 }}>/ {overview.totalStylists} Artists</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '0.78rem', color: '#E5C77A' }}>
            <Shield size={13} />
            <span>Hair, Skin, Nails & Makeup</span>
          </div>
        </div>
      </div>

      {/* Secondary Status Counts */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px',
          padding: '16px 20px',
          backgroundColor: 'rgba(14, 14, 14, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '10px',
        }}
      >
        <div>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Upcoming Confirmed
          </span>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#E5C77A', marginTop: '2px' }}>
            {overview.upcomingAppointments}
          </div>
        </div>

        <div>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Completed Experiences
          </span>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#4ADE80', marginTop: '2px' }}>
            {overview.completedAppointments}
          </div>
        </div>

        <div>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Cancelled Appointments
          </span>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#F87171', marginTop: '2px' }}>
            {overview.cancelledAppointments}
          </div>
        </div>

        <div>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Pending Collections
          </span>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#FBBF24', marginTop: '2px' }}>
            {formatPrice(overview.pendingRevenue)}
          </div>
        </div>
      </div>

      {/* Two Columns: Recent Bookings & Recent Transactions */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
          gap: '24px',
        }}
      >
        {/* Recent Bookings Feed */}
        <div
          style={{
            background: 'rgba(16, 16, 16, 0.9)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            borderRadius: '12px',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#F8F6F0', fontWeight: 600 }}>
              Recent Booking Activities
            </h3>
            <button
              onClick={() => onNavigateTab('appointments')}
              style={{
                background: 'none',
                border: 'none',
                color: '#C6A15B',
                fontSize: '0.78rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              View all <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentBookings.length === 0 ? (
              <p style={{ color: '#8A8275', fontSize: '0.85rem' }}>No recent booking records.</p>
            ) : (
              recentBookings.map((b) => (
                <div
                  key={b.bookingReference}
                  style={{
                    padding: '12px 14px',
                    backgroundColor: 'rgba(24, 24, 24, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#F8F6F0', fontSize: '0.88rem' }}>
                      {b.customerName}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#C6A15B', marginTop: '2px' }}>
                      {b.serviceName} &bull; <span style={{ color: '#A6A097' }}>{b.stylistName}</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#8A8275', marginTop: '3px' }}>
                      {b.appointmentDate} at {b.appointmentTime} &bull; Ref: {b.bookingReference}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        backgroundColor:
                          b.status === 'completed'
                            ? 'rgba(34, 197, 94, 0.15)'
                            : b.status === 'cancelled'
                            ? 'rgba(239, 68, 68, 0.15)'
                            : 'rgba(198, 161, 91, 0.18)',
                        color:
                          b.status === 'completed'
                            ? '#4ADE80'
                            : b.status === 'cancelled'
                            ? '#F87171'
                            : '#E5C77A',
                      }}
                    >
                      {b.status}
                    </span>
                    <div style={{ fontSize: '0.7rem', color: '#8A8275', marginTop: '4px' }}>
                      Pay: {b.paymentStatus}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Payment Transactions Feed */}
        <div
          style={{
            background: 'rgba(16, 16, 16, 0.9)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            borderRadius: '12px',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#F8F6F0', fontWeight: 600 }}>
              Recent Payment Transactions
            </h3>
            <button
              onClick={() => onNavigateTab('payments')}
              style={{
                background: 'none',
                border: 'none',
                color: '#C6A15B',
                fontSize: '0.78rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              View all <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentPayments.length === 0 ? (
              <p style={{ color: '#8A8275', fontSize: '0.85rem' }}>No recent payment records.</p>
            ) : (
              recentPayments.map((p) => (
                <div
                  key={p.transactionReference}
                  style={{
                    padding: '12px 14px',
                    backgroundColor: 'rgba(24, 24, 24, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#F8F6F0', fontSize: '0.88rem' }}>
                      {p.customerName}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#A6A097', marginTop: '2px' }}>
                      {p.serviceName}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#8A8275', marginTop: '3px', fontFamily: 'monospace' }}>
                      {p.transactionReference} &bull; {p.paymentMethod.toUpperCase()}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#F8F6F0', fontSize: '1rem' }}>
                      {formatPrice(p.amount)}
                    </div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        fontSize: '0.66rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        marginTop: '4px',
                        backgroundColor: p.paymentStatus === 'paid' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(234, 179, 8, 0.15)',
                        color: p.paymentStatus === 'paid' ? '#4ADE80' : '#FBBF24',
                      }}
                    >
                      {p.paymentStatus}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
