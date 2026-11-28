import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  CreditCard,
  MapPin,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { customerApi } from '../../services/api.js';

export const AppointmentHistory = () => {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'upcoming' | 'completed' | 'cancelled'
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await customerApi.getAppointments({
        filter,
        search: searchTerm,
      });
      if (res && res.data) {
        setAppointments(res.data);
      }
    } catch (err) {
      setError(err.message || 'Unable to retrieve appointment history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchHistory();
    }, 250);
    return () => clearTimeout(timer);
  }, [filter, searchTerm]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title */}
      <div>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            color: '#F8F6F0',
            fontSize: '1.4rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          APPOINTMENT ARCHIVE &amp; HISTORY
        </h3>
        <span style={{ fontSize: '0.78rem', color: '#8E887E' }}>
          Complete record of your past and scheduled visits to ROOTS STUDIEOZ
        </span>
      </div>

      {/* Filter and Search Controls */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          backgroundColor: '#141414',
          padding: '16px 20px',
          borderRadius: '3px',
          border: '1px solid rgba(198, 161, 91, 0.18)',
        }}
      >
        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'All Records' },
            { id: 'upcoming', label: 'Upcoming' },
            { id: 'completed', label: 'Completed' },
            { id: 'cancelled', label: 'Cancelled' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              style={{
                padding: '6px 14px',
                backgroundColor: filter === tab.id ? '#C6A15B' : '#1C1C1C',
                color: filter === tab.id ? '#080808' : '#A6A097',
                border: filter === tab.id ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '2px',
                fontSize: '0.74rem',
                fontWeight: filter === tab.id ? 700 : 500,
                letterSpacing: '0.08em',
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.2s',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div style={{ position: 'relative', minWidth: '240px' }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search service, stylist, ref..."
            style={{
              width: '100%',
              padding: '8px 12px 8px 34px',
              backgroundColor: '#1A1A1A',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '2px',
              color: '#F8F6F0',
              fontSize: '0.8rem',
              outline: 'none',
            }}
          />
          <Search size={14} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* Loading & Error notifications */}
      {error && (
        <div style={{ padding: '12px', backgroundColor: 'rgba(220, 53, 69, 0.15)', color: '#ff8a8a', fontSize: '0.82rem', borderRadius: '2px' }}>
          {error}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#C6A15B', fontSize: '0.85rem' }}>
          Filtering appointment records from database...
        </div>
      )}

      {/* Empty State */}
      {!loading && appointments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px 20px', backgroundColor: '#131313', border: '1px dashed rgba(255, 255, 255, 0.1)', borderRadius: '3px' }}>
          <Calendar size={36} color="#8E887E" style={{ marginBottom: '10px' }} />
          <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.1rem' }}>No matching records found</h4>
          <p style={{ color: '#8E887E', fontSize: '0.8rem', marginTop: '4px' }}>Try switching filters or clearing your search term.</p>
        </div>
      )}

      {/* Table / List View */}
      {!loading && appointments.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {appointments.map((apt) => {
            const isExpanded = expandedId === (apt.bookingReference || apt.id);
            const isCompleted = apt.status === 'completed';
            const isCancelled = apt.status === 'cancelled';

            const statusColor = isCompleted ? '#5cdb95' : isCancelled ? '#dc3545' : '#C6A15B';

            return (
              <div
                key={apt.bookingReference || apt.id}
                style={{
                  backgroundColor: '#141414',
                  border: isExpanded ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '3px',
                  transition: 'all 0.25s',
                  overflow: 'hidden',
                }}
              >
                {/* Header row */}
                <div
                  onClick={() => toggleExpand(apt.bookingReference || apt.id)}
                  style={{
                    padding: '18px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '14px',
                    cursor: 'pointer',
                    backgroundColor: isExpanded ? 'rgba(198, 161, 91, 0.05)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: statusColor,
                      }}
                    />
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.1rem', fontWeight: 700 }}>
                        {apt.serviceName}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#8E887E', marginTop: '2px' }}>
                        Ref: {apt.bookingReference} &bull; {apt.category}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ color: '#F8F6F0', fontSize: '0.85rem', fontWeight: 600 }}>
                        {apt.appointmentDate}
                      </div>
                      <div style={{ color: '#C6A15B', fontSize: '0.76rem' }}>
                        {apt.appointmentTime}
                      </div>
                    </div>

                    <span
                      style={{
                        padding: '4px 10px',
                        backgroundColor: `${statusColor}18`,
                        border: `1px solid ${statusColor}`,
                        color: statusColor,
                        borderRadius: '2px',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {apt.status}
                    </span>

                    <div style={{ color: '#8E887E' }}>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div
                    style={{
                      padding: '20px 22px 24px',
                      borderTop: '1px solid rgba(198, 161, 91, 0.16)',
                      backgroundColor: '#111111',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '16px',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div>
                      <span style={{ color: '#8E887E', fontSize: '0.68rem', textTransform: 'uppercase' }}>Studio Specialist</span>
                      <div style={{ color: '#F8F6F0', fontWeight: 600 }}>{apt.stylistName}</div>
                    </div>

                    <div>
                      <span style={{ color: '#8E887E', fontSize: '0.68rem', textTransform: 'uppercase' }}>Location</span>
                      <div style={{ color: '#C6A15B', fontWeight: 600 }}>ROOTS STUDIEOZ &bull; Phaltan</div>
                    </div>

                    <div>
                      <span style={{ color: '#8E887E', fontSize: '0.68rem', textTransform: 'uppercase' }}>Payment Settlement</span>
                      <div style={{ color: apt.paymentStatus === 'paid' ? '#5cdb95' : '#C6A15B', fontWeight: 700, textTransform: 'uppercase' }}>
                        {apt.paymentStatus.replace('_', ' ')}
                      </div>
                    </div>

                    <div>
                      <span style={{ color: '#8E887E', fontSize: '0.68rem', textTransform: 'uppercase' }}>Booking Timestamp</span>
                      <div style={{ color: '#A6A097' }}>{new Date(apt.createdAt).toLocaleString()}</div>
                    </div>

                    {apt.specialRequests && (
                      <div style={{ gridColumn: '1 / -1', padding: '10px 14px', backgroundColor: '#161616', borderRadius: '2px' }}>
                        <span style={{ color: '#C6A15B', fontSize: '0.68rem', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Customer Notes</span>
                        <div style={{ color: '#A6A097', fontStyle: 'italic' }}>&ldquo;{apt.specialRequests}&rdquo;</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
