import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Eye,
  Calendar,
  CreditCard,
  Mail,
  Phone,
  Sparkles,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  // Selected Customer for history dossier
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const fetchCustomerList = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getCustomers({ search });
      if (res && res.data) {
        setCustomers(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to retrieve registered customers from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerList();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCustomerList();
  };

  const handleOpenCustomerDetails = async (cust) => {
    setSelectedCustomer(cust);
    setLoadingDetails(true);
    try {
      const res = await adminApi.getCustomerDetails(cust.id);
      if (res && res.data) {
        setCustomerDetails(res.data);
      }
    } catch (err) {
      console.warn('Error fetching customer details:', err.message);
    } finally {
      setLoadingDetails(false);
    }
  };

  const formatPrice = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#F8F6F0', fontWeight: 700 }}>
            Registered Clientele Directory
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#A6A097', marginTop: '2px' }}>
            Comprehensive customer profiles, appointment records and lifetime revenue ledger. Sensitive hashes strictly secured.
          </p>
        </div>

        <button
          onClick={fetchCustomerList}
          style={{
            padding: '8px 14px',
            backgroundColor: 'rgba(198, 161, 91, 0.12)',
            border: '1px solid rgba(198, 161, 91, 0.3)',
            borderRadius: '6px',
            color: '#C6A15B',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh Directory
        </button>
      </div>

      {/* Search Toolbar */}
      <form
        onSubmit={handleSearchSubmit}
        style={{
          padding: '14px 18px',
          backgroundColor: 'rgba(18, 18, 18, 0.9)',
          border: '1px solid rgba(198, 161, 91, 0.2)',
          borderRadius: '10px',
          display: 'flex',
          gap: '10px',
        }}
      >
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#8A8275' }} />
          <input
            type="text"
            placeholder="Search by customer name, email address, or mobile number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '6px',
              color: '#F8F6F0',
              fontSize: '0.85rem',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '9px 18px',
            backgroundColor: '#C6A15B',
            border: 'none',
            borderRadius: '6px',
            color: '#080808',
            fontWeight: 700,
            fontSize: '0.78rem',
            cursor: 'pointer',
            textTransform: 'uppercase',
          }}
        >
          Search
        </button>
      </form>

      {/* Customers Table */}
      <div
        style={{
          backgroundColor: 'rgba(16, 16, 16, 0.85)',
          border: '1px solid rgba(198, 161, 91, 0.2)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'rgba(28, 28, 28, 0.9)', borderBottom: '1px solid rgba(198, 161, 91, 0.2)' }}>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Customer Profile</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Contact Information</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Preferred Discipline</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total Bookings</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total Spend</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Last Appointment</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#A6A097' }}>
                    <Sparkles size={20} className="animate-spin" style={{ margin: '0 auto 8px', color: '#C6A15B' }} />
                    Loading verified clientele records...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#8A8275' }}>
                    No registered customers match the query.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr
                    key={c.id}
                    style={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                      transition: 'background-color 0.15s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, color: '#F8F6F0' }}>{c.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#8A8275', marginTop: '2px' }}>
                        Client #{c.id} &bull; Joined {new Date(c.createdAt).toLocaleDateString()}
                      </div>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#EAE5D9', fontSize: '0.82rem' }}>{c.email}</div>
                      <div style={{ color: '#8A8275', fontSize: '0.76rem', marginTop: '2px' }}>{c.phone}</div>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          backgroundColor: 'rgba(198, 161, 91, 0.15)',
                          color: '#E5C77A',
                        }}
                      >
                        {c.preferredCategory}
                      </span>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontWeight: 700, color: '#F8F6F0', fontSize: '0.95rem' }}>{c.totalBookings}</span>
                      <span style={{ fontSize: '0.74rem', color: '#8A8275' }}> sessions</span>
                    </td>

                    <td style={{ padding: '14px 16px', color: '#4ADE80', fontWeight: 600 }}>
                      {formatPrice(c.totalSpend)}
                    </td>

                    <td style={{ padding: '14px 16px', color: '#A6A097', fontSize: '0.8rem' }}>
                      {c.lastAppointment || 'No bookings yet'}
                    </td>

                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <button
                        onClick={() => handleOpenCustomerDetails(c)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: 'rgba(198, 161, 91, 0.15)',
                          border: '1px solid rgba(198, 161, 91, 0.3)',
                          borderRadius: '5px',
                          color: '#E5C77A',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                        }}
                      >
                        <Eye size={13} /> View Dossier
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Dossier Modal */}
      {selectedCustomer && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => {
            setSelectedCustomer(null);
            setCustomerDetails(null);
          }}
        >
          <div
            style={{
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.4)',
              borderRadius: '14px',
              padding: '28px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              color: '#F8F6F0',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.2em', color: '#C6A15B', textTransform: 'uppercase' }}>
                  Client Dossier &bull; ROOTS STUDIEOZ
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#F8F6F0', marginTop: '2px' }}>
                  {selectedCustomer.name}
                </h3>
              </div>
              <button
                onClick={() => {
                  setSelectedCustomer(null);
                  setCustomerDetails(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8A8275',
                  cursor: 'pointer',
                  fontSize: '1.4rem',
                  padding: '4px',
                }}
              >
                &times;
              </button>
            </div>

            {/* Profile Overview Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '12px',
                padding: '16px',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(198, 161, 91, 0.2)',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '0.82rem',
              }}
            >
              <div>
                <span style={{ color: '#8A8275', fontSize: '0.7rem', textTransform: 'uppercase' }}>Email</span>
                <div style={{ color: '#F8F6F0', marginTop: '2px' }}>{selectedCustomer.email}</div>
              </div>
              <div>
                <span style={{ color: '#8A8275', fontSize: '0.7rem', textTransform: 'uppercase' }}>Phone</span>
                <div style={{ color: '#F8F6F0', marginTop: '2px' }}>{selectedCustomer.phone}</div>
              </div>
              <div>
                <span style={{ color: '#8A8275', fontSize: '0.7rem', textTransform: 'uppercase' }}>Total Spend</span>
                <div style={{ color: '#4ADE80', fontWeight: 700, marginTop: '2px' }}>
                  {formatPrice(selectedCustomer.totalSpend)}
                </div>
              </div>
              <div>
                <span style={{ color: '#8A8275', fontSize: '0.7rem', textTransform: 'uppercase' }}>Reservations</span>
                <div style={{ color: '#E5C77A', fontWeight: 700, marginTop: '2px' }}>
                  {selectedCustomer.totalBookings} Completed/Active
                </div>
              </div>
            </div>

            {selectedCustomer.notes && (
              <div style={{ marginBottom: '20px', padding: '12px 14px', backgroundColor: 'rgba(198, 161, 91, 0.08)', borderRadius: '8px', fontSize: '0.8rem', color: '#EAE5D9' }}>
                <strong style={{ color: '#C6A15B', display: 'block', marginBottom: '2px' }}>Client Preferences & Notes:</strong>
                {selectedCustomer.notes}
              </div>
            )}

            {/* Appointment History List */}
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#C6A15B', marginBottom: '10px' }}>
              Appointment Reservations History
            </h4>

            {loadingDetails ? (
              <p style={{ color: '#8A8275', fontSize: '0.82rem' }}>Loading customer history...</p>
            ) : !customerDetails || customerDetails.appointments.length === 0 ? (
              <p style={{ color: '#8A8275', fontSize: '0.82rem', marginBottom: '18px' }}>No appointment records found for this client.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                {customerDetails.appointments.map((app) => (
                  <div
                    key={app.bookingReference || app.booking_reference}
                    style={{
                      padding: '10px 14px',
                      backgroundColor: 'rgba(24, 24, 24, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '6px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: '#F8F6F0' }}>
                        {app.serviceName || app.service_name} &bull; <span style={{ color: '#C6A15B' }}>{app.category}</span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8A8275', marginTop: '2px' }}>
                        {app.appointmentDate || app.appointment_date} at {app.appointmentTime || app.appointment_time} &bull; {app.stylistName || app.stylist_name}
                      </div>
                    </div>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        backgroundColor:
                          app.status === 'completed'
                            ? 'rgba(34, 197, 94, 0.15)'
                            : app.status === 'cancelled'
                            ? 'rgba(239, 68, 68, 0.15)'
                            : 'rgba(198, 161, 91, 0.18)',
                        color:
                          app.status === 'completed'
                            ? '#4ADE80'
                            : app.status === 'cancelled'
                            ? '#F87171'
                            : '#E5C77A',
                      }}
                    >
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Payment History List */}
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#C6A15B', marginBottom: '10px' }}>
              Payment Ledger History
            </h4>

            {!customerDetails || customerDetails.payments.length === 0 ? (
              <p style={{ color: '#8A8275', fontSize: '0.82rem' }}>No payment records found.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {customerDetails.payments.map((p) => (
                  <div
                    key={p.transactionReference}
                    style={{
                      padding: '10px 14px',
                      backgroundColor: 'rgba(24, 24, 24, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '6px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'monospace', color: '#E5C77A', fontWeight: 600 }}>
                        {p.transactionReference}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8A8275', marginTop: '2px' }}>
                        Method: {p.paymentMethod.toUpperCase()} &bull; Date: {new Date(p.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: '#F8F6F0' }}>{formatPrice(p.amount)}</div>
                      <span
                        style={{
                          fontSize: '0.66rem',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                          color: p.paymentStatus === 'paid' ? '#4ADE80' : '#FBBF24',
                        }}
                      >
                        {p.paymentStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
              <button
                onClick={() => {
                  setSelectedCustomer(null);
                  setCustomerDetails(null);
                }}
                style={{
                  padding: '9px 18px',
                  backgroundColor: '#C6A15B',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#080808',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
