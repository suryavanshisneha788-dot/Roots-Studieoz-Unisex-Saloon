import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Search,
  Download,
  Printer,
  Sparkles,
  CheckCircle,
  Clock,
  Filter,
  RefreshCw,
  FileText,
  DollarSign,
  ShieldCheck,
} from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({
    totalRevenue: 0,
    onlineRevenue: 0,
    cashRevenue: 0,
    paidCount: 0,
    pendingCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Selected Invoice for modal & printing
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const fetchPaymentsLedger = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getPayments({
        search,
        method: methodFilter,
        status: statusFilter,
      });
      if (res && res.data) {
        setPayments(res.data);
        if (res.summary) setSummary(res.summary);
      }
    } catch (err) {
      setError(err.message || 'Failed to retrieve payment records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentsLedger();
  }, [methodFilter, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPaymentsLedger();
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const formatPrice = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Title & Refresh */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#F8F6F0', fontWeight: 700 }}>
            Payments & Saloon Revenue Ledger
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#A6A097', marginTop: '2px' }}>
            Comprehensive transaction settlement, payment gateway reconciliations, Cash at Studio records and GST tax invoices.
          </p>
        </div>

        <button
          onClick={fetchPaymentsLedger}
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

      {/* Financial Overview Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '14px',
        }}
      >
        <div style={{ padding: '18px', backgroundColor: 'rgba(18, 18, 18, 0.9)', border: '1px solid rgba(198, 161, 91, 0.25)', borderRadius: '10px' }}>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Gross Revenue</span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#F8F6F0', marginTop: '4px' }}>
            {formatPrice(summary.totalRevenue)}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#4ADE80', marginTop: '4px' }}>
            {summary.paidCount} confirmed settlements
          </div>
        </div>

        <div style={{ padding: '18px', backgroundColor: 'rgba(18, 18, 18, 0.9)', border: '1px solid rgba(198, 161, 91, 0.25)', borderRadius: '10px' }}>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Online (UPI & Cards)</span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#60A5FA', marginTop: '4px' }}>
            {formatPrice(summary.onlineRevenue)}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#93C5FD', marginTop: '4px' }}>
            Instant digital receipts
          </div>
        </div>

        <div style={{ padding: '18px', backgroundColor: 'rgba(18, 18, 18, 0.9)', border: '1px solid rgba(198, 161, 91, 0.25)', borderRadius: '10px' }}>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Cash at Studio</span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#E5C77A', marginTop: '4px' }}>
            {formatPrice(summary.cashRevenue)}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#C6A15B', marginTop: '4px' }}>
            In-saloon counter settlement
          </div>
        </div>

        <div style={{ padding: '18px', backgroundColor: 'rgba(18, 18, 18, 0.9)', border: '1px solid rgba(198, 161, 91, 0.25)', borderRadius: '10px' }}>
          <span style={{ fontSize: '0.72rem', color: '#8A8275', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Pending Transactions</span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: '#FBBF24', marginTop: '4px' }}>
            {summary.pendingCount}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#FCD34D', marginTop: '4px' }}>
            Awaiting checkout completion
          </div>
        </div>
      </div>

      {/* Search and Filters Toolbar */}
      <div
        style={{
          padding: '14px 18px',
          backgroundColor: 'rgba(18, 18, 18, 0.9)',
          border: '1px solid rgba(198, 161, 91, 0.2)',
          borderRadius: '10px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '8px', flex: '1 1 280px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#8A8275' }} />
            <input
              type="text"
              placeholder="Search by transaction reference, booking, client..."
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
            }}
          >
            Search
          </button>
        </form>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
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
            <option value="all">All Channels</option>
            <option value="upi">UPI (GPay / PhonePe / Paytm)</option>
            <option value="debit_card">Debit Card</option>
            <option value="credit_card">Credit Card</option>
            <option value="cash">Cash at Studio</option>
          </select>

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
            <option value="paid">Paid & Settled</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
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
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Transaction Ref</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Booking Ref</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Client & Service</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Payment Channel</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Amount</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Status</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Date</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Tax Invoice</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#A6A097' }}>
                    <Sparkles size={20} className="animate-spin" style={{ margin: '0 auto 8px', color: '#C6A15B' }} />
                    Loading financial settlement ledger...
                  </td>
                </tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#8A8275' }}>
                    No payment records match the specified filters.
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr
                    key={p.transactionReference}
                    style={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                      transition: 'background-color 0.15s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontWeight: 600, color: '#E5C77A' }}>
                      {p.transactionReference}
                    </td>

                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#A6A097' }}>
                      {p.bookingReference}
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, color: '#F8F6F0' }}>{p.customerName}</div>
                      <div style={{ fontSize: '0.74rem', color: '#C6A15B', marginTop: '2px' }}>{p.serviceName}</div>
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
                          backgroundColor:
                            p.paymentMethod === 'cash' ? 'rgba(198, 161, 91, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                          color: p.paymentMethod === 'cash' ? '#E5C77A' : '#60A5FA',
                        }}
                      >
                        {p.paymentMethod}
                      </span>
                    </td>

                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4ADE80', fontSize: '1rem' }}>
                      {formatPrice(p.amount)}
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          backgroundColor:
                            p.paymentStatus === 'paid' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(234, 179, 8, 0.15)',
                          color: p.paymentStatus === 'paid' ? '#4ADE80' : '#FBBF24',
                        }}
                      >
                        {p.paymentStatus}
                      </span>
                    </td>

                    <td style={{ padding: '14px 16px', color: '#8A8275', fontSize: '0.78rem' }}>
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>

                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <button
                        onClick={() => setSelectedInvoice(p)}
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
                        <FileText size={13} /> View Invoice
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tax Invoice Modal */}
      {selectedInvoice && (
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
          onClick={() => setSelectedInvoice(null)}
        >
          <div
            id="printable-invoice"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#1A1A1A',
              borderRadius: '12px',
              padding: '36px 40px',
              maxWidth: '620px',
              width: '100%',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
              fontFamily: 'var(--font-sans)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #C6A15B', paddingBottom: '18px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: '#080808', letterSpacing: '0.08em', margin: 0 }}>
                  ROOTS STUDIEOZ
                </h2>
                <div style={{ fontSize: '0.74rem', letterSpacing: '0.18em', color: '#C6A15B', textTransform: 'uppercase', fontWeight: 600 }}>
                  Unisex Saloon & Beauty Studio
                </div>
                <div style={{ fontSize: '0.74rem', color: '#666', marginTop: '4px', lineHeight: 1.3 }}>
                  Main Road, Phaltan, Maharashtra 415523<br />
                  GSTIN: 27AABCR9914M1Z8 &bull; Ph: +91 98223 34455
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#C6A15B', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                  Tax Invoice / Receipt
                </span>
                <div style={{ fontSize: '0.78rem', color: '#444', marginTop: '4px' }}>
                  <strong>Invoice No:</strong> {selectedInvoice.transactionReference}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#444', marginTop: '2px' }}>
                  <strong>Date:</strong> {new Date(selectedInvoice.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Billed To */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', margin: '20px 0', fontSize: '0.8rem' }}>
              <div>
                <strong style={{ color: '#888', textTransform: 'uppercase', fontSize: '0.7rem' }}>Billed To:</strong>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#000', marginTop: '2px' }}>
                  {selectedInvoice.customerName}
                </div>
                <div style={{ color: '#555' }}>{selectedInvoice.customerPhone}</div>
                <div style={{ color: '#555' }}>{selectedInvoice.customerEmail}</div>
              </div>

              <div>
                <strong style={{ color: '#888', textTransform: 'uppercase', fontSize: '0.7rem' }}>Booking & Settlement:</strong>
                <div style={{ marginTop: '2px', color: '#333' }}>
                  <strong>Booking Reference:</strong> {selectedInvoice.bookingReference}
                </div>
                <div style={{ color: '#333' }}>
                  <strong>Payment Channel:</strong> {selectedInvoice.paymentMethod.toUpperCase()}
                </div>
                <div style={{ color: '#16A34A', fontWeight: 700 }}>
                  <strong>Status:</strong> {selectedInvoice.paymentStatus.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '20px' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8F6F0', borderBottom: '1px solid #DDD' }}>
                  <th style={{ padding: '8px 12px', textAlign: 'left' }}>Description</th>
                  <th style={{ padding: '8px 12px', textAlign: 'center' }}>SAC Code</th>
                  <th style={{ padding: '8px 12px', textAlign: 'right' }}>Amount (INR)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #EEE' }}>
                  <td style={{ padding: '12px' }}>
                    <strong>{selectedInvoice.serviceName}</strong>
                    <div style={{ fontSize: '0.72rem', color: '#666' }}>Atelier Experience with {selectedInvoice.stylistName || 'Specialist'}</div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', color: '#666' }}>999721</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontWeight: 600 }}>
                    {formatPrice(Math.round((selectedInvoice.amount / 1.18)))}
                  </td>
                </tr>
                <tr>
                  <td colSpan="2" style={{ padding: '6px 12px', textAlign: 'right', color: '#666' }}>CGST (9%)</td>
                  <td style={{ padding: '6px 12px', textAlign: 'right' }}>
                    {formatPrice(Math.round((selectedInvoice.amount - selectedInvoice.amount / 1.18) / 2))}
                  </td>
                </tr>
                <tr>
                  <td colSpan="2" style={{ padding: '6px 12px', textAlign: 'right', color: '#666' }}>SGST (9%)</td>
                  <td style={{ padding: '6px 12px', textAlign: 'right' }}>
                    {formatPrice(Math.round((selectedInvoice.amount - selectedInvoice.amount / 1.18) / 2))}
                  </td>
                </tr>
                <tr style={{ borderTop: '2px solid #000', fontWeight: 700, fontSize: '0.92rem' }}>
                  <td colSpan="2" style={{ padding: '10px 12px', textAlign: 'right' }}>Total Amount Paid:</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', color: '#16A34A' }}>
                    {formatPrice(selectedInvoice.amount)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Signature & Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px dashed #DDD', paddingTop: '16px' }}>
              <div style={{ fontSize: '0.7rem', color: '#777', maxWidth: '320px', lineHeight: 1.4 }}>
                This is a computer-generated tax invoice. Thank you for choosing ROOTS STUDIEOZ Unisex Saloon, Phaltan.
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', color: '#C6A15B', fontWeight: 700 }}>
                  ROOTS STUDIEOZ
                </div>
                <div style={{ fontSize: '0.68rem', color: '#888', borderTop: '1px solid #AAA', paddingTop: '2px', marginTop: '16px' }}>
                  Authorized Signatory
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '24px' }}>
              <button
                onClick={handlePrintInvoice}
                style={{
                  padding: '9px 18px',
                  backgroundColor: '#C6A15B',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#080808',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  textTransform: 'uppercase',
                }}
              >
                <Printer size={15} /> Print / Save PDF
              </button>
              <button
                onClick={() => setSelectedInvoice(null)}
                style={{
                  padding: '9px 18px',
                  backgroundColor: '#222',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#FFF',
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
    </div>
  );
};
