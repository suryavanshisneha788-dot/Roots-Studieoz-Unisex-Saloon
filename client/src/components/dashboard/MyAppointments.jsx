import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  User,
  Scissors,
  CheckCircle2,
  AlertCircle,
  X,
  MapPin,
  FileText,
  CreditCard,
  Ban,
  Sparkles,
} from 'lucide-react';
import { customerApi } from '../../services/api.js';

export const MyAppointments = ({ onBookNew }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modals
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [cancelModalAppointment, setCancelModalAppointment] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelFeedback, setCancelFeedback] = useState('');

  const loadAppointments = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await customerApi.getAppointments({ filter: 'upcoming' });
      if (res && res.data) {
        setAppointments(res.data);
      }
    } catch (err) {
      setError(err.message || 'Unable to load your appointments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleCancelSubmit = async (e) => {
    e.preventDefault();
    if (!cancelModalAppointment) return;

    setCancelLoading(true);
    setCancelFeedback('');

    try {
      const res = await customerApi.cancelAppointment(
        cancelModalAppointment.bookingReference,
        cancelReason
      );

      if (res && res.success) {
        setCancelFeedback('Appointment cancelled successfully.');
        setTimeout(() => {
          setCancelModalAppointment(null);
          setCancelReason('');
          setCancelFeedback('');
          loadAppointments();
        }, 1000);
      }
    } catch (err) {
      setCancelFeedback(err.message || 'Could not cancel appointment.');
    } finally {
      setCancelLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      
      {/* Header bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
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
            ACTIVE &amp; UPCOMING SESSIONS
          </h3>
          <span style={{ fontSize: '0.78rem', color: '#8E887E' }}>
            Confirmed atelier bookings at ROOTS STUDIEOZ, Phaltan
          </span>
        </div>

        <button
          onClick={onBookNew}
          className="btn-outline-gold"
          style={{ padding: '8px 18px', fontSize: '0.78rem' }}
        >
          <Sparkles size={14} />
          <span>RESERVE ANOTHER EXPERIENCE</span>
        </button>
      </div>

      {/* Error notification */}
      {error && (
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(220, 53, 69, 0.15)',
            border: '1px solid #dc3545',
            borderRadius: '2px',
            color: '#ff8a8a',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#C6A15B' }}>
          <div style={{ fontSize: '0.9rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            Loading your active appointments from MySQL database...
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && appointments.length === 0 && (
        <div
          style={{
            padding: '60px 30px',
            backgroundColor: '#131313',
            border: '1px dashed rgba(198, 161, 91, 0.3)',
            borderRadius: '3px',
            textAlign: 'center',
          }}
        >
          <Calendar size={42} color="#C6A15B" style={{ opacity: 0.7, marginBottom: '14px' }} />
          <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.25rem', marginBottom: '8px' }}>
            NO UPCOMING APPOINTMENTS FOUND
          </h4>
          <p style={{ color: '#8E887E', fontSize: '0.85rem', maxWidth: '420px', margin: '0 auto 20px', lineHeight: 1.6 }}>
            You do not have any upcoming reservations scheduled. Treat yourself to our bespoke hair, skin, nail, or makeup services.
          </p>
          <button onClick={onBookNew} className="btn-gold" style={{ padding: '12px 28px', fontSize: '0.82rem' }}>
            <Sparkles size={16} />
            <span>BOOK AN APPOINTMENT</span>
          </button>
        </div>
      )}

      {/* Appointments Cards List */}
      {!loading && appointments.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {appointments.map((apt) => {
            const isPaid = apt.paymentStatus === 'paid';
            const isPayAtStudio = apt.paymentStatus === 'pay_at_studio';

            return (
              <div
                key={apt.bookingReference || apt.id}
                style={{
                  backgroundColor: '#141414',
                  border: '1px solid rgba(198, 161, 91, 0.22)',
                  borderRadius: '3px',
                  padding: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '20px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6)',
                  transition: 'border-color 0.3s ease',
                }}
              >
                {/* Left: Service & Stylist Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '240px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        backgroundColor: 'rgba(198, 161, 91, 0.12)',
                        border: '1px solid #C6A15B',
                        borderRadius: '2px',
                        fontSize: '0.66rem',
                        letterSpacing: '0.14em',
                        color: '#C6A15B',
                        textTransform: 'uppercase',
                        fontWeight: 700,
                      }}
                    >
                      {apt.category}
                    </span>

                    <span style={{ fontSize: '0.74rem', color: '#8E887E', letterSpacing: '0.1em' }}>
                      Ref: {apt.bookingReference}
                    </span>
                  </div>

                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: '#F8F6F0',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      marginTop: '2px',
                    }}
                  >
                    {apt.serviceName}
                  </h4>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#A6A097', fontSize: '0.8rem' }}>
                    <User size={13} color="#C6A15B" />
                    <span>Specialist: <strong>{apt.stylistName}</strong></span>
                  </div>
                </div>

                {/* Middle: Date & Time */}
                <div
                  style={{
                    backgroundColor: '#181818',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '2px',
                    padding: '12px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F8F6F0', fontWeight: 600, fontSize: '0.9rem' }}>
                    <Calendar size={14} color="#C6A15B" />
                    <span>{apt.appointmentDate}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C6A15B', fontSize: '0.82rem' }}>
                    <Clock size={14} />
                    <span>{apt.appointmentTime}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#8E887E', fontSize: '0.72rem', marginTop: '2px' }}>
                    <MapPin size={12} />
                    <span>ROOTS STUDIEOZ &bull; Phaltan</span>
                  </div>
                </div>

                {/* Right: Status Badges & CTAs */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {/* Booking Status Badge */}
                    <span
                      style={{
                        padding: '4px 10px',
                        backgroundColor: 'rgba(92, 219, 149, 0.1)',
                        border: '1px solid #5cdb95',
                        borderRadius: '2px',
                        color: '#5cdb95',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {apt.status}
                    </span>

                    {/* Payment Status Badge */}
                    <span
                      style={{
                        padding: '4px 10px',
                        backgroundColor: isPaid ? 'rgba(92, 219, 149, 0.1)' : 'rgba(198, 161, 91, 0.1)',
                        border: `1px solid ${isPaid ? '#5cdb95' : '#C6A15B'}`,
                        borderRadius: '2px',
                        color: isPaid ? '#5cdb95' : '#C6A15B',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {isPaid ? 'PAID & VERIFIED' : isPayAtStudio ? 'CASH AT STUDIO' : 'UNPAID'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => setSelectedAppointment(apt)}
                      className="btn-outline-gold"
                      style={{ padding: '7px 14px', fontSize: '0.74rem' }}
                    >
                      <span>DETAILS</span>
                    </button>

                    <button
                      onClick={() => setCancelModalAppointment(apt)}
                      style={{
                        backgroundColor: 'transparent',
                        border: '1px solid rgba(220, 53, 69, 0.4)',
                        color: '#ff8a8a',
                        padding: '7px 14px',
                        borderRadius: '2px',
                        fontSize: '0.74rem',
                        cursor: 'pointer',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span>CANCEL</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* APPOINTMENT DETAILS MODAL */}
      {selectedAppointment && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(6px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              maxWidth: '560px',
              width: '100%',
              backgroundColor: '#121212',
              border: '1px solid #C6A15B',
              borderRadius: '3px',
              padding: '30px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(198, 161, 91, 0.2)', paddingBottom: '12px' }}>
              <div>
                <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', color: '#C6A15B', textTransform: 'uppercase' }}>
                  RESERVATION VOUCHER DETAILS
                </span>
                <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.3rem', marginTop: '2px' }}>
                  {selectedAppointment.serviceName}
                </h4>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                style={{ background: 'transparent', border: 'none', color: '#8E887E', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '0.82rem', marginBottom: '24px' }}>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Booking Reference</span>
                <div style={{ color: '#C6A15B', fontWeight: 700 }}>{selectedAppointment.bookingReference}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Discipline &amp; Category</span>
                <div style={{ color: '#F8F6F0', textTransform: 'uppercase' }}>{selectedAppointment.category}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Scheduled Date</span>
                <div style={{ color: '#F8F6F0' }}>{selectedAppointment.appointmentDate}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Scheduled Time</span>
                <div style={{ color: '#C6A15B', fontWeight: 600 }}>{selectedAppointment.appointmentTime}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Assigned Specialist</span>
                <div style={{ color: '#F8F6F0' }}>{selectedAppointment.stylistName}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Payment Settlement</span>
                <div style={{ color: selectedAppointment.paymentStatus === 'paid' ? '#5cdb95' : '#C6A15B', textTransform: 'uppercase', fontWeight: 600 }}>
                  {selectedAppointment.paymentStatus.replace('_', ' ')}
                </div>
              </div>
            </div>

            {selectedAppointment.specialRequests && (
              <div style={{ padding: '12px 14px', backgroundColor: '#181818', borderRadius: '2px', marginBottom: '20px', fontSize: '0.8rem' }}>
                <span style={{ color: '#C6A15B', fontSize: '0.7rem', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Special Requests / Styling Notes</span>
                <div style={{ color: '#A6A097', fontStyle: 'italic' }}>&ldquo;{selectedAppointment.specialRequests}&rdquo;</div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#8E887E', fontSize: '0.78rem', marginBottom: '24px' }}>
              <MapPin size={14} color="#C6A15B" />
              <span>Location: ROOTS STUDIEOZ Atelier &bull; Phaltan, Maharashtra, India</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="btn-gold"
                style={{ padding: '10px 22px', fontSize: '0.8rem' }}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANCEL APPOINTMENT CONFIRMATION DIALOG */}
      {cancelModalAppointment && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(6px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              maxWidth: '480px',
              width: '100%',
              backgroundColor: '#121212',
              border: '1px solid rgba(220, 53, 69, 0.5)',
              borderRadius: '3px',
              padding: '28px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.95)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ff8a8a', marginBottom: '12px' }}>
              <Ban size={20} />
              <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.2rem', margin: 0 }}>
                CANCEL APPOINTMENT RESERVATION
              </h4>
            </div>

            <p style={{ color: '#A6A097', fontSize: '0.84rem', lineHeight: 1.6, marginBottom: '16px' }}>
              Are you sure you wish to cancel your reservation for <strong>{cancelModalAppointment.serviceName}</strong> on <strong>{cancelModalAppointment.appointmentDate} at {cancelModalAppointment.appointmentTime}</strong>?
            </p>

            {cancelFeedback && (
              <div style={{ padding: '10px', backgroundColor: 'rgba(220, 53, 69, 0.15)', color: '#ff8a8a', borderRadius: '2px', fontSize: '0.8rem', marginBottom: '14px' }}>
                {cancelFeedback}
              </div>
            )}

            <form onSubmit={handleCancelSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Reason for Cancellation (Optional)
                </label>
                <textarea
                  rows={2}
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="e.g. Schedule conflict, rescheduling..."
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#181818',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '2px',
                    color: '#F8F6F0',
                    fontSize: '0.82rem',
                    outline: 'none',
                    resize: 'none',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  disabled={cancelLoading}
                  onClick={() => setCancelModalAppointment(null)}
                  className="btn-outline-gold"
                  style={{ padding: '10px 18px', fontSize: '0.78rem' }}
                >
                  KEEP RESERVATION
                </button>

                <button
                  type="submit"
                  disabled={cancelLoading}
                  style={{
                    backgroundColor: '#dc3545',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '2px',
                    padding: '10px 18px',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                  }}
                >
                  {cancelLoading ? 'CANCELLING...' : 'CONFIRM CANCELLATION'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
