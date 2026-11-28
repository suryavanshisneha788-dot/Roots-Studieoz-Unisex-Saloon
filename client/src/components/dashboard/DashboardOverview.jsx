import React from 'react';
import {
  Calendar,
  Clock,
  User,
  Sparkles,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Scissors,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

export const DashboardOverview = ({ metrics, customer, onNavigateTab, onBookNew }) => {
  const m = metrics || {
    totalAppointments: 0,
    upcomingAppointments: 0,
    completedAppointments: 0,
    cancelledAppointments: 0,
    totalSpend: 0,
    pendingPayments: 0,
  };

  const formatINR = (amt) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amt || 0);

  const statCards = [
    {
      title: 'Total Reservations',
      value: m.totalAppointments,
      subtitle: 'All-time saloon experiences',
      icon: <Calendar size={20} color="#C6A15B" />,
      accent: '#C6A15B',
    },
    {
      title: 'Upcoming Sessions',
      value: m.upcomingAppointments,
      subtitle: 'Reserved at Phaltan Studio',
      icon: <Clock size={20} color="#E5C77A" />,
      accent: '#E5C77A',
    },
    {
      title: 'Completed Experiences',
      value: m.completedAppointments,
      subtitle: 'Transformed by our artisans',
      icon: <CheckCircle2 size={20} color="#5cdb95" />,
      accent: '#5cdb95',
    },
    {
      title: 'Total Investment',
      value: formatINR(m.totalSpend),
      subtitle: `${m.pendingPayments > 0 ? `${m.pendingPayments} pending settlement` : 'Fully reconciled'}`,
      icon: <CreditCard size={20} color="#C6A15B" />,
      accent: '#C6A15B',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Welcome Banner */}
      <div
        style={{
          padding: '24px 28px',
          backgroundColor: '#141414',
          border: '1px solid rgba(198, 161, 91, 0.28)',
          borderRadius: '3px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.22em', color: '#C6A15B', textTransform: 'uppercase', fontWeight: 600 }}>
            ATELIER CLIENT LOUNGE &bull; PHALTAN, MAHARASHTRA
          </span>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              color: '#F8F6F0',
              fontSize: '1.6rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginTop: '4px',
            }}
          >
            WELCOME, <span className="gold-gradient-text">{customer?.name || 'VALUED GUEST'}</span>
          </h3>
          <p style={{ color: '#A6A097', fontSize: '0.84rem', marginTop: '4px', margin: 0 }}>
            Track your appointment history, manage upcoming transformations, and download official payment receipts.
          </p>
        </div>

        <button
          onClick={onBookNew}
          className="btn-gold"
          style={{ padding: '12px 24px', fontSize: '0.82rem' }}
        >
          <Sparkles size={16} />
          <span>RESERVE NEW SERVICE</span>
        </button>
      </div>

      {/* 4 Metric Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
        }}
      >
        {statCards.map((card, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#131313',
              border: '1px solid rgba(198, 161, 91, 0.18)',
              borderRadius: '3px',
              padding: '22px 20px',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: '#8E887E', textTransform: 'uppercase' }}>
                {card.title}
              </span>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(198, 161, 91, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {card.icon}
              </div>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.8rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              {card.value}
            </div>

            <div style={{ fontSize: '0.74rem', color: '#A6A097' }}>
              {card.subtitle}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Navigation Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '18px',
        }}
      >
        {/* Appointments Direct Action */}
        <div
          onClick={() => onNavigateTab('appointments')}
          style={{
            backgroundColor: '#151515',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '3px',
            padding: '24px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C6A15B', marginBottom: '8px' }}>
              <Calendar size={18} />
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 700 }}>
                APPOINTMENT CONCIERGE
              </span>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.2rem', marginBottom: '6px' }}>
              Manage Active &amp; Upcoming Sessions
            </h4>
            <p style={{ color: '#8E887E', fontSize: '0.82rem', margin: 0 }}>
              View scheduled time slots, assigned studio specialists, and update or cancel bookings as needed.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#C6A15B', fontSize: '0.78rem', fontWeight: 600 }}>
            <span>VIEW MY APPOINTMENTS</span>
            <ArrowRight size={14} />
          </div>
        </div>

        {/* Payments Direct Action */}
        <div
          onClick={() => onNavigateTab('payments')}
          style={{
            backgroundColor: '#151515',
            border: '1px solid rgba(198, 161, 91, 0.25)',
            borderRadius: '3px',
            padding: '24px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C6A15B', marginBottom: '8px' }}>
              <CreditCard size={18} />
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 700 }}>
                PAYMENT ARCHIVE
              </span>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.2rem', marginBottom: '6px' }}>
              Payment History &amp; Official Receipts
            </h4>
            <p style={{ color: '#8E887E', fontSize: '0.82rem', margin: 0 }}>
              Access full transaction references, Razorpay receipts, tax breakdown invoices, and studio vouchers.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#C6A15B', fontSize: '0.78rem', fontWeight: 600 }}>
            <span>VIEW PAYMENT LEDGER</span>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>

    </div>
  );
};
