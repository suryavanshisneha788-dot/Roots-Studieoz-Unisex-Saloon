import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Download,
  Printer,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Smartphone,
  Banknote,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { customerApi } from '../../services/api.js';

export const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPayments = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await customerApi.getPayments();
      if (res && res.data) {
        setPayments(res.data);
      }
    } catch (err) {
      setError(err.message || 'Unable to retrieve payment records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const formatINR = (amt) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amt || 0);

  const getMethodIcon = (method) => {
    switch (method?.toLowerCase()) {
      case 'upi':
        return <Smartphone size={16} color="#C6A15B" />;
      case 'cash':
        return <Banknote size={16} color="#C6A15B" />;
      default:
        return <CreditCard size={16} color="#C6A15B" />;
    }
  };

  const handleDownloadInvoice = (payment) => {
    const invoiceHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Payment Tax Invoice – ROOTS STUDIEOZ (${payment.transactionReference})</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap');
    body { background-color: #080808; color: #EAE5D9; font-family: 'Montserrat', sans-serif; padding: 40px; margin: 0; }
    .container { max-width: 650px; margin: 0 auto; background: #121212; border: 1px solid #C6A15B; border-radius: 4px; padding: 40px 36px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); }
    .header { text-align: center; border-bottom: 1px solid rgba(198, 161, 91, 0.25); padding-bottom: 24px; margin-bottom: 28px; }
    .brand-title { font-family: 'Cinzel', serif; font-size: 24px; letter-spacing: 0.18em; color: #C6A15B; font-weight: 700; margin: 0 0 6px 0; }
    .brand-sub { font-size: 11px; letter-spacing: 0.22em; color: #A6A097; text-transform: uppercase; }
    .badge { display: inline-block; padding: 6px 14px; background: rgba(198, 161, 91, 0.15); border: 1px solid #C6A15B; color: #C6A15B; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; margin-top: 14px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 28px; }
    .meta-box { background: #171717; border: 1px solid rgba(255, 255, 255, 0.05); padding: 12px 16px; border-radius: 2px; }
    .meta-label { font-size: 9px; letter-spacing: 0.15em; color: #8E887E; text-transform: uppercase; margin-bottom: 4px; }
    .meta-value { font-size: 13px; font-weight: 600; color: #F8F6F0; }
    .invoice-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    .invoice-table th { text-align: left; font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; color: #8E887E; border-bottom: 1px solid rgba(198, 161, 91, 0.3); padding: 10px 8px; }
    .invoice-table td { padding: 14px 8px; font-size: 13px; color: #F8F6F0; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
    .total-row { font-size: 16px; font-weight: 700; color: #C6A15B; }
    .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px dashed rgba(198, 161, 91, 0.25); font-size: 11px; color: #8E887E; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand-title">ROOTS STUDIEOZ</div>
      <div class="brand-sub">UNISEX SALOON &amp; BEAUTY STUDIO &bull; PHALTAN, MAHARASHTRA</div>
      <div class="badge">OFFICIAL PAYMENT INVOICE</div>
    </div>
    <div class="grid">
      <div class="meta-box"><div class="meta-label">TRANSACTION REFERENCE</div><div class="meta-value" style="color:#C6A15B;">${payment.transactionReference}</div></div>
      <div class="meta-box"><div class="meta-label">BOOKING REFERENCE</div><div class="meta-value">${payment.bookingReference}</div></div>
      <div class="meta-box"><div class="meta-label">PAYMENT CHANNEL</div><div class="meta-value" style="text-transform:uppercase;">${payment.paymentMethod}</div></div>
      <div class="meta-box"><div class="meta-label">SETTLEMENT DATE</div><div class="meta-value">${new Date(payment.createdAt).toLocaleDateString()}</div></div>
    </div>
    <table class="invoice-table">
      <thead>
        <tr><th>Service Experience</th><th style="text-align: right;">Amount (INR)</th></tr>
      </thead>
      <tbody>
        <tr><td style="font-weight:600;">${payment.serviceName || 'Atelier Experience'}</td><td style="text-align: right; font-weight: 600;">₹${payment.amount}</td></tr>
        <tr><td style="font-size: 11px; color: #8E887E;">GST &amp; Studio Care Surcharges</td><td style="text-align: right; font-size: 11px; color: #8E887E;">Included</td></tr>
        <tr class="total-row"><td style="padding-top: 16px;">TOTAL AMOUNT PAID</td><td style="text-align: right; padding-top: 16px;">₹${payment.amount}</td></tr>
      </tbody>
    </table>
    <div class="footer">
      <strong>ROOTS STUDIEOZ ATELIER</strong><br/>
      Phaltan, Maharashtra, India<br/>
      This is a system-generated official payment receipt.
    </div>
  </div>
</body>
</html>
    `;

    const blob = new Blob([invoiceHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt_${payment.transactionReference}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      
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
          PAYMENT LEDGER &amp; TAX INVOICES
        </h3>
        <span style={{ fontSize: '0.78rem', color: '#8E887E' }}>
          Historical record of all transactions, digital receipts, and studio settlements
        </span>
      </div>

      {/* Error state */}
      {error && (
        <div style={{ padding: '12px', backgroundColor: 'rgba(220, 53, 69, 0.15)', color: '#ff8a8a', fontSize: '0.82rem', borderRadius: '2px' }}>
          {error}
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#C6A15B', fontSize: '0.85rem' }}>
          Querying payment ledger from MySQL database...
        </div>
      )}

      {/* Empty state */}
      {!loading && payments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px 20px', backgroundColor: '#131313', border: '1px dashed rgba(255, 255, 255, 0.1)', borderRadius: '3px' }}>
          <CreditCard size={38} color="#8E887E" style={{ marginBottom: '12px' }} />
          <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.15rem' }}>NO PAYMENT RECORDS YET</h4>
          <p style={{ color: '#8E887E', fontSize: '0.82rem', maxWidth: '380px', margin: '4px auto 0' }}>
            Payments completed via Razorpay or confirmed Cash settlements at our studio will appear here automatically.
          </p>
        </div>
      )}

      {/* Payment cards list */}
      {!loading && payments.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {payments.map((p) => {
            const isPaid = (p.paymentStatus || '').toLowerCase() === 'paid';
            const isPending = (p.paymentStatus || '').toLowerCase() === 'pending';

            return (
              <div
                key={p.transactionReference}
                style={{
                  backgroundColor: '#141414',
                  border: '1px solid rgba(198, 161, 91, 0.2)',
                  borderRadius: '3px',
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Left: Transaction Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {getMethodIcon(p.paymentMethod)}
                    <span style={{ color: '#C6A15B', fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>
                      {p.transactionReference}
                    </span>
                  </div>

                  <div style={{ color: '#F8F6F0', fontSize: '0.92rem', fontWeight: 600, marginTop: '2px' }}>
                    {p.serviceName || 'Saloon Experience'}
                  </div>

                  <div style={{ fontSize: '0.74rem', color: '#8E887E' }}>
                    Booking Ref: {p.bookingReference} &bull; Channel: <span style={{ textTransform: 'uppercase' }}>{p.paymentMethod}</span>
                  </div>
                </div>

                {/* Right: Amount & Download button */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#F8F6F0', fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                      {formatINR(p.amount)}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end', marginTop: '2px' }}>
                      <span
                        style={{
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: isPaid ? '#5cdb95' : '#C6A15B',
                        }}
                      >
                        {isPaid ? 'PAID & VERIFIED' : p.paymentStatus === 'pay_at_studio' ? 'CASH AT STUDIO' : isPending ? 'CASH PENDING' : p.paymentStatus?.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: '#8E887E' }}>
                        &bull; {new Date(p.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownloadInvoice(p)}
                    className="btn-outline-gold"
                    style={{ padding: '8px 16px', fontSize: '0.74rem' }}
                  >
                    <Download size={14} />
                    <span>RECEIPT</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
