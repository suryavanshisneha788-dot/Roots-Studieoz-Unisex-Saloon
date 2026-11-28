import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  BarChart3,
  PieChart,
  Download,
  Printer,
  Sparkles,
  Calendar,
  CreditCard,
  Users,
  Award,
  RefreshCw,
} from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('30d');
  const [hoveredBarIndex, setHoveredBarIndex] = useState(null);

  const fetchAnalyticsData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getAnalytics(timeRange);
      if (res && res.data) {
        setAnalytics(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to aggregate business intelligence.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, [timeRange]);

  const formatPrice = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

  const handleExportCSV = () => {
    if (!analytics) return;

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'ROOTS STUDIEOZ - Saloon Business Intelligence Report\n';
    csvContent += `Generated On: ${new Date().toISOString()}\n\n`;

    // 1. Daily Trend
    csvContent += 'Date,Appointments,Revenue (INR)\n';
    analytics.dailyTrends.forEach((d) => {
      csvContent += `${d.date},${d.appointments},${d.revenue}\n`;
    });

    csvContent += '\nPopular Services,Category,Bookings,Revenue (INR)\n';
    analytics.popularServices.forEach((s) => {
      csvContent += `"${s.name}","${s.category || 'Saloon'}",${s.bookings},${s.revenue}\n`;
    });

    csvContent += '\nStylist Performance,Discipline,Title,Assigned,Completed,Revenue Generated (INR)\n';
    analytics.stylistPerformance.forEach((sp) => {
      csvContent += `"${sp.name}","${sp.category}","${sp.title}",${sp.totalAssigned},${sp.completed},${sp.revenueGenerated}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `roots_studieoz_analytics_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintReport = () => {
    window.print();
  };

  if (loading || !analytics) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px', color: '#A6A097' }}>
        <Sparkles size={32} className="animate-spin" style={{ color: '#C6A15B', margin: '0 auto 16px' }} />
        <p style={{ fontFamily: 'var(--font-sans)', letterSpacing: '0.1em' }}>
          Aggregating business performance metrics, revenue charts, and artist KPIs...
        </p>
      </div>
    );
  }

  const {
    totalRevenue,
    totalBookings,
    revenueByMethod,
    categoryStats,
    popularServices = [],
    stylistPerformance = [],
    dailyTrends = [],
  } = analytics;

  // Chart Calculations
  const maxRevenue = Math.max(...dailyTrends.map((d) => d.revenue), 1000);
  const totalMethodSum =
    (revenueByMethod.upi || 0) +
    (revenueByMethod.debit_card || 0) +
    (revenueByMethod.credit_card || 0) +
    (revenueByMethod.cash || 0) || 1;

  const upiPercent = Math.round(((revenueByMethod.upi || 0) / totalMethodSum) * 100);
  const cardPercent = Math.round(
    (((revenueByMethod.debit_card || 0) + (revenueByMethod.credit_card || 0)) / totalMethodSum) * 100
  );
  const cashPercent = Math.max(0, 100 - upiPercent - cardPercent);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
      {/* Title & Report Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#F8F6F0', fontWeight: 700 }}>
            Reports & Saloon Business Analytics
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#A6A097', marginTop: '2px' }}>
            Daily revenue trajectories, service discipline velocity, specialist efficiency and payment channel distribution.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleExportCSV}
            style={{
              padding: '9px 16px',
              backgroundColor: '#C6A15B',
              border: 'none',
              borderRadius: '6px',
              color: '#080808',
              fontWeight: 700,
              fontSize: '0.78rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(198, 161, 91, 0.25)',
            }}
          >
            <Download size={14} /> Export CSV
          </button>
          <button
            onClick={handlePrintReport}
            style={{
              padding: '9px 16px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(198, 161, 91, 0.3)',
              borderRadius: '6px',
              color: '#F8F6F0',
              fontWeight: 600,
              fontSize: '0.78rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Printer size={14} style={{ color: '#C6A15B' }} /> Print Report
          </button>
        </div>
      </div>

      {/* Interactive Visual SVG Chart: 7-Day Revenue & Appointments Trend */}
      <div
        style={{
          padding: '24px',
          backgroundColor: 'rgba(18, 18, 18, 0.9)',
          border: '1px solid rgba(198, 161, 91, 0.25)',
          borderRadius: '12px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#F8F6F0', fontWeight: 600 }}>
              Revenue & Appointments Velocity (Last 7 Days)
            </h3>
            <span style={{ fontSize: '0.76rem', color: '#A6A097' }}>
              Hover over bars to inspect daily revenue collections and bookings.
            </span>
          </div>

          <div style={{ display: 'flex', gap: '16px', fontSize: '0.74rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#E5C77A' }}>
              <span style={{ width: '12px', height: '12px', backgroundColor: '#C6A15B', borderRadius: '2px' }} />
              <span>Revenue (INR)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#60A5FA' }}>
              <span style={{ width: '12px', height: '12px', backgroundColor: '#3B82F6', borderRadius: '2px' }} />
              <span>Bookings</span>
            </div>
          </div>
        </div>

        {/* Responsive SVG Chart */}
        <div style={{ width: '100%', height: '220px', position: 'relative' }}>
          <svg viewBox="0 0 700 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            {/* Grid Lines */}
            {[0, 50, 100, 150].map((y) => (
              <line key={y} x1="30" y1={y} x2="680" y2={y} stroke="rgba(255, 255, 255, 0.06)" strokeDasharray="4 4" />
            ))}

            {dailyTrends.map((d, idx) => {
              const xBase = 60 + idx * 90;
              const barHeight = Math.max(10, (d.revenue / maxRevenue) * 140);
              const yPos = 170 - barHeight;
              const isHovered = hoveredBarIndex === idx;

              return (
                <g
                  key={d.date}
                  onMouseEnter={() => setHoveredBarIndex(idx)}
                  onMouseLeave={() => setHoveredBarIndex(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Revenue Bar */}
                  <rect
                    x={xBase - 16}
                    y={yPos}
                    width="32"
                    height={barHeight}
                    rx="4"
                    fill={isHovered ? '#E5C77A' : '#C6A15B'}
                    opacity={isHovered ? 1 : 0.85}
                    style={{ transition: 'all 0.2s ease' }}
                  />

                  {/* Appointments Pill */}
                  {d.appointments > 0 && (
                    <circle
                      cx={xBase}
                      cy={yPos - 10}
                      r="7"
                      fill="#3B82F6"
                    />
                  )}

                  {/* X-Axis Label */}
                  <text
                    x={xBase}
                    y="190"
                    fill="#A6A097"
                    fontSize="11"
                    textAnchor="middle"
                    fontFamily="var(--font-sans)"
                  >
                    {d.label.split(',')[0]}
                  </text>

                  {/* Tooltip on Hover */}
                  {isHovered && (
                    <g>
                      <rect
                        x={xBase - 65}
                        y={Math.max(10, yPos - 55)}
                        width="130"
                        height="44"
                        rx="6"
                        fill="#080808"
                        stroke="#C6A15B"
                        strokeWidth="1"
                      />
                      <text x={xBase} y={Math.max(10, yPos - 55) + 16} fill="#F8F6F0" fontSize="10" fontWeight="bold" textAnchor="middle">
                        {d.label}
                      </text>
                      <text x={xBase} y={Math.max(10, yPos - 55) + 32} fill="#4ADE80" fontSize="11" fontWeight="bold" textAnchor="middle">
                        {formatPrice(d.revenue)} ({d.appointments} apps)
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Two Columns: Category Breakdown & Payment Channel Share */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '22px',
        }}
      >
        {/* Category Breakdown */}
        <div
          style={{
            padding: '22px',
            backgroundColor: 'rgba(18, 18, 18, 0.9)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            borderRadius: '12px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#F8F6F0', fontWeight: 600, marginBottom: '16px' }}>
            Discipline Revenue Distribution
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {Object.entries(categoryStats).map(([catName, stats]) => {
              const percent = totalRevenue > 0 ? Math.round((stats.revenue / totalRevenue) * 100) : 25;
              return (
                <div key={catName}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                    <span style={{ color: '#F8F6F0', fontWeight: 600 }}>{catName}</span>
                    <span style={{ color: '#C6A15B', fontWeight: 700 }}>
                      {formatPrice(stats.revenue)} <span style={{ color: '#8A8275', fontWeight: 400 }}>({stats.count} bookings)</span>
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${Math.max(4, percent)}%`,
                        height: '100%',
                        backgroundColor: '#C6A15B',
                        borderRadius: '4px',
                        transition: 'width 0.4s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Channels Breakdown */}
        <div
          style={{
            padding: '22px',
            backgroundColor: 'rgba(18, 18, 18, 0.9)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            borderRadius: '12px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#F8F6F0', fontWeight: 600, marginBottom: '16px' }}>
            Payment Channel Distribution
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            {/* Donut representation */}
            <div style={{ width: '120px', height: '120px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="3" />
                {/* UPI Segment */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="3.5"
                  strokeDasharray={`${upiPercent} ${100 - upiPercent}`}
                  strokeDashoffset="0"
                />
                {/* Card Segment */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3.5"
                  strokeDasharray={`${cardPercent} ${100 - cardPercent}`}
                  strokeDashoffset={`-${upiPercent}`}
                />
                {/* Cash Segment */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#C6A15B"
                  strokeWidth="3.5"
                  strokeDasharray={`${cashPercent} ${100 - cashPercent}`}
                  strokeDashoffset={`-${upiPercent + cardPercent}`}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <CreditCard size={18} style={{ color: '#C6A15B' }} />
              </div>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#60A5FA' }}>
                  <span style={{ width: '10px', height: '10px', backgroundColor: '#3B82F6', borderRadius: '50%' }} />
                  UPI Payments
                </span>
                <span style={{ fontWeight: 700, color: '#F8F6F0' }}>{upiPercent}% ({formatPrice(revenueByMethod.upi)})</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#4ADE80' }}>
                  <span style={{ width: '10px', height: '10px', backgroundColor: '#10B981', borderRadius: '50%' }} />
                  Debit / Credit Cards
                </span>
                <span style={{ fontWeight: 700, color: '#F8F6F0' }}>
                  {cardPercent}% ({formatPrice((revenueByMethod.debit_card || 0) + (revenueByMethod.credit_card || 0))})
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#E5C77A' }}>
                  <span style={{ width: '10px', height: '10px', backgroundColor: '#C6A15B', borderRadius: '50%' }} />
                  Cash at Studio
                </span>
                <span style={{ fontWeight: 700, color: '#F8F6F0' }}>{cashPercent}% ({formatPrice(revenueByMethod.cash)})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Services Ranking & Stylist Performance */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '22px',
        }}
      >
        {/* Most Popular Services */}
        <div
          style={{
            padding: '22px',
            backgroundColor: 'rgba(18, 18, 18, 0.9)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            borderRadius: '12px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#F8F6F0', fontWeight: 600, marginBottom: '14px' }}>
            Top Requested Experiences
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {popularServices.length === 0 ? (
              <p style={{ color: '#8A8275', fontSize: '0.82rem' }}>No reservation data yet.</p>
            ) : (
              popularServices.map((s, idx) => (
                <div
                  key={s.name}
                  style={{
                    padding: '10px 12px',
                    backgroundColor: 'rgba(24, 24, 24, 0.7)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    borderRadius: '6px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.82rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'rgba(198, 161, 91, 0.2)', color: '#E5C77A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.74rem', fontWeight: 700 }}>
                      #{idx + 1}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#F8F6F0' }}>{s.name}</div>
                      <div style={{ fontSize: '0.7rem', color: '#8A8275' }}>{s.bookings} clients reserved</div>
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4ADE80' }}>
                    {formatPrice(s.revenue)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Stylist Performance */}
        <div
          style={{
            padding: '22px',
            backgroundColor: 'rgba(18, 18, 18, 0.9)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            borderRadius: '12px',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#F8F6F0', fontWeight: 600, marginBottom: '14px' }}>
            Specialist Productivity & Revenue
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {stylistPerformance.length === 0 ? (
              <p style={{ color: '#8A8275', fontSize: '0.82rem' }}>No specialist activity logged.</p>
            ) : (
              stylistPerformance.slice(0, 6).map((sp) => (
                <div
                  key={sp.id}
                  style={{
                    padding: '10px 12px',
                    backgroundColor: 'rgba(24, 24, 24, 0.7)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    borderRadius: '6px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.82rem',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#F8F6F0' }}>{sp.name}</div>
                    <div style={{ fontSize: '0.7rem', color: '#C6A15B' }}>
                      {sp.totalAssigned} assigned &bull; {sp.completed} completed
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4ADE80' }}>
                    {formatPrice(sp.revenueGenerated)}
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
