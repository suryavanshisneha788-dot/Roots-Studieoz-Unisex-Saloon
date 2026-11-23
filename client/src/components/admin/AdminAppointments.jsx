import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Search,
  Filter,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  RefreshCw,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminAppointments = ({ onRefreshOverview }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  // Selected Appointment for details modal
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Status Change Modal State
  const [statusModalApp, setStatusModalApp] = useState(null);
  const [newStatus, setNewStatus] = useState('confirmed');
  const [adminNote, setAdminNote] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchAppointmentsList = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getAppointments({
        search,
        status: statusFilter,
        category: categoryFilter,
        date: dateFilter,
      });
      if (res && res.data) {
        setAppointments(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to retrieve appointments from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointmentsList();
  }, [statusFilter, categoryFilter, dateFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchAppointmentsList();
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setCategoryFilter('all');
    setDateFilter('');
    setTimeout(fetchAppointmentsList, 50);
  };

  const handleOpenStatusModal = (app) => {
    setStatusModalApp(app);
    setNewStatus(app.status || 'confirmed');
    setAdminNote('');
  };

  const handleConfirmStatusChange = async (e) => {
    e.preventDefault();
    if (!statusModalApp) return;

    setUpdatingStatus(true);
    try {
      await adminApi.updateAppointmentStatus(statusModalApp.bookingReference, {
        status: newStatus,
        notes: adminNote,
      });

      setStatusModalApp(null);
      await fetchAppointmentsList();
      if (onRefreshOverview) onRefreshOverview();
    } catch (err) {
      alert(`Error updating appointment: ${err.message}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Title & Refresh */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#F8F6F0', fontWeight: 700 }}>
            Appointment Reservations Master Ledger
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#A6A097', marginTop: '2px' }}>
            Live synchronization with MySQL appointments table. Search, filter and manage client bookings.
          </p>
        </div>

        <button
          onClick={fetchAppointmentsList}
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
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh Ledger
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div
        style={{
          padding: '16px 18px',
          backgroundColor: 'rgba(18, 18, 18, 0.9)',
          border: '1px solid rgba(198, 161, 91, 0.2)',
          borderRadius: '10px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '14px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '8px', flex: '1 1 280px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#8A8275' }} />
            <input
              type="text"
              placeholder="Search by customer name, reference, phone, service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px 9px 34px',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(198, 161, 91, 0.25)',
                borderRadius: '6px',
                color: '#F8F6F0',
                fontSize: '0.84rem',
                outline: 'none',
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              padding: '9px 16px',
              backgroundColor: '#C6A15B',
              border: 'none',
              borderRadius: '6px',
              color: '#080808',
              fontWeight: 600,
              fontSize: '0.78rem',
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Search
          </button>
        </form>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: '9px 12px',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '6px',
              color: '#F8F6F0',
              fontSize: '0.82rem',
              outline: 'none',
            }}
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="pending">Pending</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              padding: '9px 12px',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '6px',
              color: '#F8F6F0',
              fontSize: '0.82rem',
              outline: 'none',
            }}
          >
            <option value="all">All Categories</option>
            <option value="hair">Hair Studio</option>
            <option value="skin">Skin Studio</option>
            <option value="nails">Nail Studio</option>
            <option value="makeup">Makeup Studio</option>
          </select>

          {/* Date Picker */}
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{
              padding: '8px 10px',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '6px',
              color: '#F8F6F0',
              fontSize: '0.82rem',
              outline: 'none',
            }}
          />

          {(search || statusFilter !== 'all' || categoryFilter !== 'all' || dateFilter) && (
            <button
              onClick={handleResetFilters}
              style={{
                padding: '8px 12px',
                backgroundColor: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '6px',
                color: '#A6A097',
                fontSize: '0.78rem',
                cursor: 'pointer',
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Appointments Master Table */}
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
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Reference</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Customer</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Experience / Service</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stylist Specialist</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Date & Time</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Status</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Payment</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#A6A097' }}>
                    <Sparkles size={20} className="animate-spin" style={{ margin: '0 auto 8px', color: '#C6A15B' }} />
                    Loading authentic appointment records...
                  </td>
                </tr>
              ) : appointments.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#8A8275' }}>
                    No matching appointments found for the specified filters.
                  </td>
                </tr>
              ) : (
                appointments.map((a) => (
                  <tr
                    key={a.bookingReference}
                    style={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                      transition: 'background-color 0.15s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontWeight: 600, color: '#E5C77A' }}>
                      {a.bookingReference}
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, color: '#F8F6F0' }}>{a.customerName}</div>
                      <div style={{ fontSize: '0.74rem', color: '#8A8275', marginTop: '2px' }}>
                        {a.customerPhone}
                      </div>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#F8F6F0', fontWeight: 500 }}>{a.serviceName}</div>
                      <div style={{ fontSize: '0.72rem', color: '#C6A15B', textTransform: 'uppercase', marginTop: '2px' }}>
                        {a.category}
                      </div>
                    </td>

                    <td style={{ padding: '14px 16px', color: '#EAE5D9' }}>
                      {a.stylistName}
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#F8F6F0' }}>{a.appointmentDate}</div>
                      <div style={{ fontSize: '0.74rem', color: '#A6A097', marginTop: '2px' }}>
                        {a.appointmentTime}
                      </div>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          backgroundColor:
                            a.status === 'completed'
                              ? 'rgba(34, 197, 94, 0.15)'
                              : a.status === 'cancelled'
                              ? 'rgba(239, 68, 68, 0.15)'
                              : 'rgba(198, 161, 91, 0.18)',
                          color:
                            a.status === 'completed'
                              ? '#4ADE80'
                              : a.status === 'cancelled'
                              ? '#F87171'
                              : '#E5C77A',
                        }}
                      >
                        {a.status}
                      </span>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '2px 7px',
                          borderRadius: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          backgroundColor:
                            a.paymentStatus === 'paid'
                              ? 'rgba(34, 197, 94, 0.15)'
                              : a.paymentStatus === 'pay_at_studio'
                              ? 'rgba(234, 179, 8, 0.15)'
                              : 'rgba(239, 68, 68, 0.12)',
                          color:
                            a.paymentStatus === 'paid'
                              ? '#4ADE80'
                              : a.paymentStatus === 'pay_at_studio'
                              ? '#FBBF24'
                              : '#F87171',
                        }}
                      >
                        {a.paymentStatus === 'pay_at_studio' ? 'Pay at Studio' : a.paymentStatus}
                      </span>
                      {a.paymentMethod && a.paymentMethod !== 'none' && (
                        <div style={{ fontSize: '0.7rem', color: '#8A8275', marginTop: '3px' }}>
                          via {a.paymentMethod.toUpperCase()}
                        </div>
                      )}
                    </td>

                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px' }}>
                        <button
                          onClick={() => setSelectedAppointment(a)}
                          title="View complete appointment reservation details"
                          style={{
                            padding: '6px 10px',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(198, 161, 91, 0.25)',
                            borderRadius: '5px',
                            color: '#E5C77A',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '0.74rem',
                          }}
                        >
                          <Eye size={13} /> View
                        </button>
                        <button
                          onClick={() => handleOpenStatusModal(a)}
                          title="Update booking status"
                          style={{
                            padding: '6px 10px',
                            backgroundColor: '#C6A15B',
                            border: 'none',
                            borderRadius: '5px',
                            color: '#080808',
                            cursor: 'pointer',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                          }}
                        >
                          Status
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            style={{
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.4)',
              borderRadius: '14px',
              padding: '28px',
              maxWidth: '560px',
              width: '100%',
              color: '#F8F6F0',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.2em', color: '#C6A15B', textTransform: 'uppercase' }}>
                  Reservation Dossier
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: '#F8F6F0', marginTop: '4px' }}>
                  {selectedAppointment.bookingReference}
                </h3>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.84rem' }}>
              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Customer Name</span>
                <div style={{ fontWeight: 600, color: '#F8F6F0', marginTop: '2px' }}>{selectedAppointment.customerName}</div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Contact Mobile</span>
                <div style={{ color: '#F8F6F0', marginTop: '2px' }}>{selectedAppointment.customerPhone}</div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Email Address</span>
                <div style={{ color: '#F8F6F0', marginTop: '2px' }}>{selectedAppointment.customerEmail}</div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Studio Discipline</span>
                <div style={{ color: '#C6A15B', marginTop: '2px', fontWeight: 600 }}>{selectedAppointment.category}</div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Requested Experience</span>
                <div style={{ color: '#F8F6F0', fontWeight: 600, marginTop: '2px' }}>{selectedAppointment.serviceName}</div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Assigned Specialist</span>
                <div style={{ color: '#EAE5D9', marginTop: '2px' }}>{selectedAppointment.stylistName}</div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Date & Slot</span>
                <div style={{ color: '#F8F6F0', marginTop: '2px' }}>
                  {selectedAppointment.appointmentDate} at {selectedAppointment.appointmentTime}
                </div>
              </div>

              <div>
                <span style={{ color: '#8A8275', fontSize: '0.74rem', textTransform: 'uppercase' }}>Payment Ledger</span>
                <div style={{ color: '#4ADE80', marginTop: '2px', fontWeight: 600 }}>
                  {selectedAppointment.paymentStatus.toUpperCase()} ({selectedAppointment.paymentMethod})
                </div>
              </div>
            </div>

            {selectedAppointment.transactionReference && (
              <div style={{ marginTop: '16px', padding: '10px 14px', backgroundColor: 'rgba(0, 0, 0, 0.4)', borderRadius: '6px', fontSize: '0.78rem' }}>
                <span style={{ color: '#8A8275' }}>Transaction Reference: </span>
                <span style={{ color: '#E5C77A', fontFamily: 'monospace' }}>{selectedAppointment.transactionReference}</span>
              </div>
            )}

            {selectedAppointment.specialRequests && (
              <div style={{ marginTop: '14px', padding: '12px', backgroundColor: 'rgba(198, 161, 91, 0.08)', borderRadius: '6px', fontSize: '0.8rem', color: '#EAE5D9' }}>
                <span style={{ fontWeight: 600, color: '#C6A15B', display: 'block', marginBottom: '4px' }}>Special Client Preferences / Notes:</span>
                {selectedAppointment.specialRequests}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', gap: '10px' }}>
              <button
                onClick={() => {
                  const target = selectedAppointment;
                  setSelectedAppointment(null);
                  handleOpenStatusModal(target);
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
                Change Status
              </button>
              <button
                onClick={() => setSelectedAppointment(null)}
                style={{
                  padding: '9px 18px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#F8F6F0',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Status Modal */}
      {statusModalApp && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setStatusModalApp(null)}
        >
          <form
            onSubmit={handleConfirmStatusChange}
            style={{
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.4)',
              borderRadius: '14px',
              padding: '28px',
              maxWidth: '460px',
              width: '100%',
              color: '#F8F6F0',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#F8F6F0', marginBottom: '8px' }}>
              Update Appointment Status
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#A6A097', marginBottom: '18px' }}>
              Booking: <strong style={{ color: '#E5C77A' }}>{statusModalApp.bookingReference}</strong> for {statusModalApp.customerName}
            </p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.74rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '6px', fontWeight: 600 }}>
                Select Status
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  border: '1px solid rgba(198, 161, 91, 0.3)',
                  borderRadius: '6px',
                  color: '#F8F6F0',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              >
                <option value="confirmed">Confirmed (Scheduled)</option>
                <option value="completed">Completed (Service Rendered)</option>
                <option value="cancelled">Cancelled (Slot Released)</option>
                <option value="pending">Pending (Awaiting Confirmation)</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.74rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '6px', fontWeight: 600 }}>
                Administrative Note (Optional)
              </label>
              <textarea
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                rows={3}
                placeholder="Reason for cancellation or operational details..."
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  border: '1px solid rgba(198, 161, 91, 0.3)',
                  borderRadius: '6px',
                  color: '#F8F6F0',
                  fontSize: '0.84rem',
                  outline: 'none',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setStatusModalApp(null)}
                style={{
                  padding: '9px 16px',
                  backgroundColor: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '6px',
                  color: '#A6A097',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updatingStatus}
                style={{
                  padding: '9px 18px',
                  backgroundColor: '#C6A15B',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#080808',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: updatingStatus ? 'not-allowed' : 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                {updatingStatus ? 'Updating Database...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
