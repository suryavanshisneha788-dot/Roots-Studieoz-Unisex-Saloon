import React, { useState, useEffect } from 'react';
import {
  X,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Download,
  Printer,
  Calendar,
  Clock,
  User,
  Sparkles,
  Lock,
  ChevronRight,
  ArrowLeft,
  Scissors,
  MapPin,
  FileText,
} from 'lucide-react';
import { paymentApi } from '../../services/api.js';

/**
 * ROOTS STUDIOS – Luxury Payment & Concierge Checkout Modal
 * Implements Step 10: Complete 7-step Payment Management System
 */
export const PaymentModal = ({ isOpen, onClose, booking, onPaymentSuccess }) => {
  // Navigation & Step state within payment modal:
  // 1: Review & Price | 2: Select Method | 3: Gateway Processing | 4: Confirmation & Receipt
  const [internalStep, setInternalStep] = useState(1);
  const [selectedMethod, setSelectedMethod] = useState('upi'); // 'upi' | 'debit' | 'credit' | 'cash'
  const [servicePrice, setServicePrice] = useState(null);
  const [isPriceLoading, setIsPriceLoading] = useState(true);
  const [priceError, setPriceError] = useState('');
  
  // Processing & Verification state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatusText, setProcessingStatusText] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [paymentResult, setPaymentResult] = useState(null);

  // Fetch verified price from MySQL / Backend on modal open
  useEffect(() => {
    if (!isOpen || !booking) return;

    let isMounted = true;
    setIsPriceLoading(true);
    setPriceError('');

    const serviceName = booking.serviceName || booking.service_name;

    paymentApi
      .getServicePrice(serviceName)
      .then((res) => {
        if (isMounted) {
          if (res && res.data && typeof res.data.price === 'number') {
            setServicePrice(res.data.price);
          } else {
            setPriceError('Could not retrieve authentic price from database.');
          }
          setIsPriceLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.warn('[Payment Price Lookup Warning]', err);
          // Fallback to existing booking price if stored or default baseline
          setServicePrice(booking.price || 950);
          setIsPriceLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, booking]);

  if (!isOpen || !booking) return null;

  const bookingRef = booking.bookingReference || booking.booking_reference;
  const serviceName = booking.serviceName || booking.service_name;
  const stylistName = booking.stylistName || booking.stylist_name;
  const appointmentDate = booking.appointmentDate || booking.appointment_date;
  const appointmentTime = booking.appointmentTime || booking.appointment_time;
  const customerName = booking.customerName || booking.customer_name;
  const customerPhone = booking.customerPhone || booking.customer_phone;
  const customerEmail = booking.customerEmail || booking.customer_email;
  const category = booking.category || 'Beauty Experience';

  // Format currency in INR
  const formatINR = (amt) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amt || 0);

  // --------------------------------------------------------------------------
  // STEP 4 & 5: Online Payment (Razorpay) & Signature Verification
  // --------------------------------------------------------------------------
  const handleProceedPayment = async () => {
    setPaymentError('');
    setIsProcessing(true);

    try {
      // 1. If Cash at Studio is selected
      if (selectedMethod === 'cash') {
        setProcessingStatusText('Registering reservation for Cash settlement at Studio...');
        const orderRes = await paymentApi.createOrder({
          bookingReference: bookingRef,
          paymentMethod: 'cash',
        });

        if (orderRes && orderRes.success && orderRes.data) {
          const resultData = {
            transactionReference: orderRes.data.transactionReference,
            bookingReference: bookingRef,
            amount: orderRes.data.amount || servicePrice,
            paymentMethod: 'cash',
            paymentStatus: 'pay_at_studio',
            serviceName,
            stylistName,
            appointmentDate,
            appointmentTime,
            customerName,
            customerPhone,
            customerEmail,
            verifiedAt: new Date().toISOString(),
          };
          setPaymentResult(resultData);
          setInternalStep(4);
          if (onPaymentSuccess) onPaymentSuccess(resultData);
        } else {
          throw new Error(orderRes?.message || 'Failed to register Cash at Studio option.');
        }
        return;
      }

      // 2. Online Payment via Razorpay
      setProcessingStatusText('Initiating secure banking order...');
      const orderRes = await paymentApi.createOrder({
        bookingReference: bookingRef,
        paymentMethod: selectedMethod,
      });

      if (!orderRes || !orderRes.data) {
        throw new Error('Unable to create payment order from server.');
      }

      const orderData = orderRes.data;

      // Check if window.Razorpay SDK is loaded
      if (typeof window.Razorpay === 'function') {
        setProcessingStatusText('Awaiting payment authorization...');
        
        const options = {
          key: orderData.keyId || 'rzp_test_RootsStudiosPhaltan',
          amount: orderData.amountInPaise || orderData.amount * 100,
          currency: 'INR',
          name: 'ROOTS STUDIEOZ',
          description: `${serviceName} Atelier Reservation`,
          order_id: orderData.orderId.startsWith('order_mock_') ? undefined : orderData.orderId,
          prefill: {
            name: customerName,
            email: customerEmail,
            contact: customerPhone,
          },
          theme: {
            color: '#C6A15B',
          },
          handler: async (response) => {
            // STEP 5: Signature verification on backend
            setProcessingStatusText('Verifying cryptographic signature with banking network...');
            try {
              const verifyRes = await paymentApi.verifyPayment({
                bookingReference: bookingRef,
                razorpay_order_id: response.razorpay_order_id || orderData.orderId,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature || '',
                paymentMethod: selectedMethod,
              });

              if (verifyRes && verifyRes.success && verifyRes.data) {
                const finalResult = {
                  transactionReference: verifyRes.data.transactionReference,
                  bookingReference: bookingRef,
                  amount: verifyRes.data.amount || servicePrice,
                  paymentMethod: selectedMethod,
                  paymentStatus: 'paid',
                  razorpayPaymentId: response.razorpay_payment_id,
                  serviceName,
                  stylistName,
                  appointmentDate,
                  appointmentTime,
                  customerName,
                  customerPhone,
                  customerEmail,
                  verifiedAt: verifyRes.data.verifiedAt || new Date().toISOString(),
                };
                setPaymentResult(finalResult);
                setInternalStep(4);
                if (onPaymentSuccess) onPaymentSuccess(finalResult);
              } else {
                throw new Error(verifyRes?.message || 'Payment signature verification failed.');
              }
            } catch (vErr) {
              setPaymentError(vErr.message || 'Signature verification error.');
            } finally {
              setIsProcessing(false);
            }
          },
          modal: {
            ondismiss: () => {
              setIsProcessing(false);
              setProcessingStatusText('');
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (response) => {
          setIsProcessing(false);
          setPaymentError(response.error?.description || 'Transaction declined by issuer.');
        });
        rzp.open();
      } else {
        // Direct sandbox / simulated fallback verification if Razorpay JS is unavailable in local dev
        setProcessingStatusText('Simulating verified test authorization...');
        setTimeout(async () => {
          try {
            const mockPaymentId = `pay_rzp_mock_${Date.now().toString(36)}`;
            const verifyRes = await paymentApi.verifyPayment({
              bookingReference: bookingRef,
              razorpay_order_id: orderData.orderId,
              razorpay_payment_id: mockPaymentId,
              razorpay_signature: 'sandbox_verified_signature',
              paymentMethod: selectedMethod,
            });

            if (verifyRes && verifyRes.success && verifyRes.data) {
              const finalResult = {
                transactionReference: verifyRes.data.transactionReference,
                bookingReference: bookingRef,
                amount: verifyRes.data.amount || servicePrice,
                paymentMethod: selectedMethod,
                paymentStatus: 'paid',
                razorpayPaymentId: mockPaymentId,
                serviceName,
                stylistName,
                appointmentDate,
                appointmentTime,
                customerName,
                customerPhone,
                customerEmail,
                verifiedAt: verifyRes.data.verifiedAt || new Date().toISOString(),
              };
              setPaymentResult(finalResult);
              setInternalStep(4);
              if (onPaymentSuccess) onPaymentSuccess(finalResult);
            }
          } catch (mErr) {
            setPaymentError(mErr.message || 'Verification failed.');
          } finally {
            setIsProcessing(false);
          }
        }, 1200);
      }
    } catch (err) {
      setPaymentError(err.message || 'Failed to initialize payment.');
      setIsProcessing(false);
    }
  };

  // --------------------------------------------------------------------------
  // STEP 7: Downloadable Luxury Payment Receipt & Tax Invoice
  // --------------------------------------------------------------------------
  const handleDownloadReceipt = () => {
    if (!paymentResult) return;

    const receiptHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Payment Receipt – ROOTS STUDIEOZ (${paymentResult.transactionReference})</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap');
    body {
      background-color: #080808;
      color: #EAE5D9;
      font-family: 'Montserrat', sans-serif;
      padding: 40px;
      margin: 0;
    }
    .receipt-container {
      max-width: 650px;
      margin: 0 auto;
      background: #121212;
      border: 1px solid #C6A15B;
      border-radius: 4px;
      padding: 40px 36px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.8);
    }
    .header {
      text-align: center;
      border-bottom: 1px solid rgba(198, 161, 91, 0.25);
      padding-bottom: 24px;
      margin-bottom: 28px;
    }
    .brand-title {
      font-family: 'Cinzel', serif;
      font-size: 24px;
      letter-spacing: 0.18em;
      color: #C6A15B;
      font-weight: 700;
      margin: 0 0 6px 0;
    }
    .brand-sub {
      font-size: 11px;
      letter-spacing: 0.22em;
      color: #A6A097;
      text-transform: uppercase;
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      background: rgba(198, 161, 91, 0.15);
      border: 1px solid #C6A15B;
      color: #C6A15B;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      margin-top: 14px;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 28px;
    }
    .meta-box {
      background: #171717;
      border: 1px solid rgba(255, 255, 255, 0.05);
      padding: 12px 16px;
      border-radius: 2px;
    }
    .meta-label {
      font-size: 9px;
      letter-spacing: 0.15em;
      color: #8E887E;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .meta-value {
      font-size: 13px;
      font-weight: 600;
      color: #F8F6F0;
    }
    .invoice-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .invoice-table th {
      text-align: left;
      font-size: 10px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #8E887E;
      border-bottom: 1px solid rgba(198, 161, 91, 0.3);
      padding: 10px 8px;
    }
    .invoice-table td {
      padding: 14px 8px;
      font-size: 13px;
      color: #F8F6F0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .total-row {
      font-size: 16px;
      font-weight: 700;
      color: #C6A15B;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px dashed rgba(198, 161, 91, 0.25);
      font-size: 11px;
      color: #8E887E;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="receipt-container">
    <div class="header">
      <div class="brand-title">ROOTS STUDIEOZ</div>
      <div class="brand-sub">UNISEX SALOON &amp; BEAUTY STUDIO &bull; PHALTAN, MAHARASHTRA</div>
      <div class="badge">${paymentResult.paymentStatus === 'paid' ? 'OFFICIAL PAYMENT RECEIPT – VERIFIED' : 'CASH AT STUDIO RESERVATION'}</div>
    </div>

    <div class="grid">
      <div class="meta-box">
        <div class="meta-label">TRANSACTION REFERENCE</div>
        <div class="meta-value" style="color: #C6A15B;">${paymentResult.transactionReference}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">BOOKING REFERENCE</div>
        <div class="meta-value">${paymentResult.bookingReference}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">GUEST NAME</div>
        <div class="meta-value">${paymentResult.customerName}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">PHONE NUMBER</div>
        <div class="meta-value">${paymentResult.customerPhone}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">APPOINTED SPECIALIST</div>
        <div class="meta-value">${paymentResult.stylistName}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">DATE &amp; TIME</div>
        <div class="meta-value">${paymentResult.appointmentDate} at ${paymentResult.appointmentTime}</div>
      </div>
    </div>

    <table class="invoice-table">
      <thead>
        <tr>
          <th>Service Description</th>
          <th>Category</th>
          <th style="text-align: right;">Amount (INR)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="font-weight: 600;">${paymentResult.serviceName}</td>
          <td style="color: #A6A097; text-transform: uppercase; font-size: 11px;">${category}</td>
          <td style="text-align: right; font-weight: 600;">₹${paymentResult.amount}</td>
        </tr>
        <tr>
          <td colspan="2" style="text-align: right; font-size: 11px; color: #8E887E;">GST &amp; Studio Care Surcharges</td>
          <td style="text-align: right; font-size: 11px; color: #8E887E;">Included</td>
        </tr>
        <tr class="total-row">
          <td colspan="2" style="text-align: right; padding-top: 16px;">TOTAL AMOUNT</td>
          <td style="text-align: right; padding-top: 16px;">₹${paymentResult.amount}</td>
        </tr>
      </tbody>
    </table>

    <div class="meta-box" style="margin-bottom: 20px;">
      <div class="meta-label">PAYMENT METHOD &amp; STATUS</div>
      <div class="meta-value">
        Method: <span style="text-transform: uppercase; color: #C6A15B;">${paymentResult.paymentMethod}</span> &bull; 
        Status: <span style="color: ${paymentResult.paymentStatus === 'paid' ? '#5cdb95' : '#C6A15B'}; font-weight: 700;">${paymentResult.paymentStatus.toUpperCase()}</span>
      </div>
    </div>

    <div class="footer">
      <strong>ROOTS STUDIEOZ ATELIER</strong><br/>
      Phaltan, Maharashtra, India<br/>
      Thank you for reserving your luxury beauty experience. Please present this voucher upon arrival.
    </div>
  </div>
</body>
</html>
    `;

    const blob = new Blob([receiptHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt_${paymentResult.transactionReference}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.25s ease-out',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '92vh',
          backgroundColor: '#0F0F0F',
          border: '1px solid #C6A15B',
          borderRadius: '4px',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.95), 0 0 50px rgba(198, 161, 91, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top Header Banner */}
        <div
          style={{
            padding: '20px 28px',
            borderBottom: '1px solid rgba(198, 161, 91, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#141414',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(198, 161, 91, 0.15)',
                border: '1px solid #C6A15B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#C6A15B',
              }}
            >
              <Lock size={15} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                ROOTS STUDIEOZ &bull; LUXURY CHECKOUT
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', color: '#8E887E', fontSize: '0.7rem', letterSpacing: '0.12em' }}>
                ENCRYPTED 256-BIT SECURE PAYMENT GATEWAY
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Payment Modal"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#A6A097',
              cursor: 'pointer',
              padding: '6px',
              transition: 'color 0.2s',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div style={{ padding: '28px', overflowY: 'auto' }}>
          
          {/* Error Banner */}
          {paymentError && (
            <div
              style={{
                marginBottom: '20px',
                padding: '12px 16px',
                backgroundColor: 'rgba(220, 53, 69, 0.15)',
                border: '1px solid #dc3545',
                borderRadius: '3px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#ff8a8a',
                fontSize: '0.84rem',
              }}
            >
              <AlertCircle size={18} />
              <span>{paymentError}</span>
            </div>
          )}

          {/* =================================================================
              STEPS 1 & 2 & 3: APPOINTMENT DETAILS, AMOUNT & METHOD SELECTION
              ================================================================= */}
          {internalStep < 4 && (
            <div>
              {/* Step 1 & 2: Appointment Card & Verified DB Amount */}
              <div
                style={{
                  backgroundColor: '#161616',
                  border: '1px solid rgba(198, 161, 91, 0.3)',
                  borderRadius: '3px',
                  padding: '20px 22px',
                  marginBottom: '24px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '12px' }}>
                  <div>
                    <span style={{ fontSize: '0.68rem', letterSpacing: '0.15em', color: '#C6A15B', textTransform: 'uppercase', fontWeight: 600 }}>
                      STEP 1 &bull; APPOINTMENT DETAILS
                    </span>
                    <h4 style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.25rem', marginTop: '2px' }}>
                      {serviceName}
                    </h4>
                    <span style={{ fontSize: '0.78rem', color: '#8E887E', textTransform: 'uppercase' }}>
                      {category} &bull; Specialist: {stylistName}
                    </span>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.68rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                      STEP 2 &bull; PAYABLE AMOUNT
                    </span>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: '#C6A15B',
                        fontSize: '1.45rem',
                        fontWeight: 700,
                        marginTop: '2px',
                      }}
                    >
                      {isPriceLoading ? (
                        <span style={{ fontSize: '0.9rem', color: '#A6A097' }}>Fetching live price...</span>
                      ) : (
                        formatINR(servicePrice)
                      )}
                    </div>
                  </div>
                </div>

                {/* Details Pills */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', fontSize: '0.8rem', color: '#A6A097' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={14} color="#C6A15B" />
                    <span>{appointmentDate}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={14} color="#C6A15B" />
                    <span>{appointmentTime}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={14} color="#C6A15B" />
                    <span>{customerName}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={14} color="#C6A15B" />
                    <span>Ref: {bookingRef}</span>
                  </div>
                </div>
              </div>

              {/* Step 3: Payment Method Selection */}
              <div style={{ marginBottom: '24px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.2em',
                    color: '#C6A15B',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '12px',
                  }}
                >
                  STEP 3 &bull; SELECT PAYMENT METHOD
                </span>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '12px' }}>
                  
                  {/* Option 1: UPI */}
                  <div
                    onClick={() => setSelectedMethod('upi')}
                    style={{
                      padding: '16px 18px',
                      backgroundColor: selectedMethod === 'upi' ? 'rgba(198, 161, 91, 0.14)' : '#141414',
                      border: selectedMethod === 'upi' ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ color: selectedMethod === 'upi' ? '#C6A15B' : '#706B63' }}>
                      <Smartphone size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.9rem' }}>UPI Payment</div>
                      <div style={{ color: '#8E887E', fontSize: '0.74rem' }}>Google Pay, PhonePe, Paytm, BHIM</div>
                    </div>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: '1px solid #C6A15B',
                        backgroundColor: selectedMethod === 'upi' ? '#C6A15B' : 'transparent',
                      }}
                    />
                  </div>

                  {/* Option 2: Debit Card */}
                  <div
                    onClick={() => setSelectedMethod('debit')}
                    style={{
                      padding: '16px 18px',
                      backgroundColor: selectedMethod === 'debit' ? 'rgba(198, 161, 91, 0.14)' : '#141414',
                      border: selectedMethod === 'debit' ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ color: selectedMethod === 'debit' ? '#C6A15B' : '#706B63' }}>
                      <CreditCard size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.9rem' }}>Debit Card</div>
                      <div style={{ color: '#8E887E', fontSize: '0.74rem' }}>Visa, MasterCard, RuPay</div>
                    </div>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: '1px solid #C6A15B',
                        backgroundColor: selectedMethod === 'debit' ? '#C6A15B' : 'transparent',
                      }}
                    />
                  </div>

                  {/* Option 3: Credit Card */}
                  <div
                    onClick={() => setSelectedMethod('credit')}
                    style={{
                      padding: '16px 18px',
                      backgroundColor: selectedMethod === 'credit' ? 'rgba(198, 161, 91, 0.14)' : '#141414',
                      border: selectedMethod === 'credit' ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ color: selectedMethod === 'credit' ? '#C6A15B' : '#706B63' }}>
                      <CreditCard size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.9rem' }}>Credit Card</div>
                      <div style={{ color: '#8E887E', fontSize: '0.74rem' }}>Visa, MasterCard, American Express</div>
                    </div>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: '1px solid #C6A15B',
                        backgroundColor: selectedMethod === 'credit' ? '#C6A15B' : 'transparent',
                      }}
                    />
                  </div>

                  {/* Option 4: Cash at Studio */}
                  <div
                    onClick={() => setSelectedMethod('cash')}
                    style={{
                      padding: '16px 18px',
                      backgroundColor: selectedMethod === 'cash' ? 'rgba(198, 161, 91, 0.14)' : '#141414',
                      border: selectedMethod === 'cash' ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ color: selectedMethod === 'cash' ? '#C6A15B' : '#706B63' }}>
                      <Banknote size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.9rem' }}>Cash at Studio</div>
                      <div style={{ color: '#8E887E', fontSize: '0.74rem' }}>Pay at ROOTS STUDIEOZ studio, Phaltan</div>
                    </div>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: '1px solid #C6A15B',
                        backgroundColor: selectedMethod === 'cash' ? '#C6A15B' : 'transparent',
                      }}
                    />
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '14px', marginTop: '28px' }}>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isProcessing}
                  className="btn-outline-gold"
                  style={{ flex: 1, padding: '14px', fontSize: '0.82rem' }}
                >
                  CANCEL
                </button>

                <button
                  type="button"
                  onClick={handleProceedPayment}
                  disabled={isProcessing || isPriceLoading}
                  className="btn-gold"
                  style={{ flex: 2, padding: '14px', fontSize: '0.85rem' }}
                >
                  {isProcessing ? (
                    <span>{processingStatusText || 'PROCESSING SECURE ORDER...'}</span>
                  ) : selectedMethod === 'cash' ? (
                    <>
                      <Banknote size={17} />
                      <span>CONFIRM CASH AT STUDIO</span>
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      <span>PAY {formatINR(servicePrice)} VIA RAZORPAY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* =================================================================
              STEPS 6 & 7: CONFIRMATION & OFFICIAL LUXURY RECEIPT
              ================================================================= */}
          {internalStep === 4 && paymentResult && (
            <div style={{ textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
              
              {/* Insignia */}
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  border: '2px solid #C6A15B',
                  backgroundColor: 'rgba(198, 161, 91, 0.15)',
                  color: '#C6A15B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <CheckCircle2 size={34} />
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  color: '#C6A15B',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                }}
              >
                {paymentResult.paymentStatus === 'paid' ? 'STEP 6 & 7: PAYMENT VERIFIED & CONFIRMED' : 'STEP 6 & 7: STUDIO RESERVATION RECORDED'}
              </span>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.6rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginTop: '6px',
                  marginBottom: '20px',
                }}
              >
                {paymentResult.paymentStatus === 'paid'
                  ? 'TRANSACTION COMPLETED SUCCESSFULLY'
                  : 'CASH PAYMENT REGISTERED AT STUDIO'}
              </h3>

              {/* Transaction Key Card */}
              <div
                style={{
                  backgroundColor: 'rgba(198, 161, 91, 0.08)',
                  border: '1px solid #C6A15B',
                  borderRadius: '3px',
                  padding: '18px 24px',
                  marginBottom: '24px',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '0.66rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                      TRANSACTION REFERENCE
                    </div>
                    <div style={{ color: '#C6A15B', fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>
                      {paymentResult.transactionReference}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.66rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                      BOOKING REFERENCE
                    </div>
                    <div style={{ color: '#F8F6F0', fontSize: '1rem', fontWeight: 600 }}>
                      {paymentResult.bookingReference}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.66rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                      PAYMENT METHOD & STATUS
                    </div>
                    <div style={{ color: paymentResult.paymentStatus === 'paid' ? '#5cdb95' : '#C6A15B', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase' }}>
                      {paymentResult.paymentMethod} &bull; {paymentResult.paymentStatus.replace('_', ' ')}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.66rem', letterSpacing: '0.15em', color: '#8E887E', textTransform: 'uppercase' }}>
                      TOTAL AMOUNT
                    </div>
                    <div style={{ color: '#C6A15B', fontWeight: 700, fontSize: '1.15rem' }}>
                      {formatINR(paymentResult.amount)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Summary Breakdown */}
              <div
                style={{
                  backgroundColor: '#161616',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '3px',
                  padding: '18px 20px',
                  textAlign: 'left',
                  marginBottom: '26px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                  fontSize: '0.82rem',
                }}
              >
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Service:</span>
                  <div style={{ color: '#F8F6F0', fontWeight: 600 }}>{paymentResult.serviceName}</div>
                </div>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Specialist:</span>
                  <div style={{ color: '#F8F6F0', fontWeight: 600 }}>{paymentResult.stylistName}</div>
                </div>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Appointment:</span>
                  <div style={{ color: '#F8F6F0', fontWeight: 600 }}>{paymentResult.appointmentDate} at {paymentResult.appointmentTime}</div>
                </div>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', textTransform: 'uppercase' }}>Location:</span>
                  <div style={{ color: '#C6A15B', fontWeight: 600 }}>ROOTS STUDIEOZ, Phaltan</div>
                </div>
              </div>

              {/* Actions: Download / Print / Close */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  className="btn-gold"
                  style={{ padding: '12px 24px', fontSize: '0.82rem' }}
                >
                  <Download size={15} />
                  <span>DOWNLOAD TAX INVOICE</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-outline-gold"
                  style={{ padding: '12px 22px', fontSize: '0.82rem' }}
                >
                  <Printer size={15} />
                  <span>PRINT RECEIPT</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    backgroundColor: '#1E1E1E',
                    color: '#EAE5D9',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '2px',
                    padding: '12px 22px',
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    letterSpacing: '0.08em',
                  }}
                >
                  DONE
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
