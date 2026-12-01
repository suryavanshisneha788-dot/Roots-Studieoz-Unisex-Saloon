import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  User,
  Scissors,
  Droplets,
  Heart,
  Palette,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  MapPin,
  AlertCircle,
  Phone,
  Mail,
  FileText,
  Printer,
  RotateCcw,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { beautyCategoriesData } from '../../data/servicesData.js';
import { bookingApi } from '../../services/api.js';
import { PaymentModal } from '../payment/PaymentModal.jsx';

// Default studio specialists if API is loading or offline
const DEFAULT_SPECIALISTS = [
  { id: 1, name: 'Senior Hair Stylist', category: 'hair', title: 'Haute Coiffure & Texture Specialist' },
  { id: 2, name: 'Master Hair Artist', category: 'hair', title: 'Senior Chemical & Color Specialist' },
  { id: 3, name: 'Lead Skin Esthetician', category: 'skin', title: 'Clinical Esthetics & Radiance Specialist' },
  { id: 4, name: 'Senior Facial Therapist', category: 'skin', title: 'Deep Pore & Purification Specialist' },
  { id: 5, name: 'Haute Nail Specialist', category: 'nails', title: 'Sculpted Gel & Extension Artist' },
  { id: 6, name: 'Couture Nail Artist', category: 'nails', title: 'Hand-Painted Nail Art Specialist' },
  { id: 7, name: 'Master Bridal & HD Artist', category: 'makeup', title: 'Lead Bridal & Red Carpet Artist' },
  { id: 8, name: 'Celebration Makeup Artist', category: 'makeup', title: 'Evening & Editorial Glam Specialist' },
  { id: 9, name: 'First Available Specialist', category: 'all', title: 'Studio Team Assignment' },
];

// Configured Business Hours: 10:00 AM to 08:00 PM
const BUSINESS_HOURS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
];

export const BookingWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Booking Form State
  const [selectedCategory, setSelectedCategory] = useState(null); // 'hair', 'skin', 'nails', 'makeup'
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [availableStylists, setAvailableStylists] = useState([]);

  // Date & Time State
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedTime, setSelectedTime] = useState('');
  const [timeSlots, setTimeSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);

  // Customer Details State
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    email: '',
    specialRequests: '',
  });

  // Confirmed Booking Output
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Step 1 Categories
  const categories = [
    { id: 'hair', name: 'Hair Studio', subtitle: 'Style & Transformation', icon: <Scissors size={22} /> },
    { id: 'skin', name: 'Skin Studio', subtitle: 'Care & Glow', icon: <Droplets size={22} /> },
    { id: 'nails', name: 'Nail Studio', subtitle: 'Art & Elegance', icon: <Heart size={22} /> },
    { id: 'makeup', name: 'Makeup Studio', subtitle: 'Glamour & Beauty', icon: <Palette size={22} /> },
  ];

  // Fetch Stylists when Category Changes
  useEffect(() => {
    if (selectedCategory) {
      const fetchStylists = async () => {
        try {
          const res = await bookingApi.getStylists(selectedCategory.id);
          if (res?.data && res.data.length > 0) {
            setAvailableStylists(res.data);
          } else {
            setAvailableStylists(
              DEFAULT_SPECIALISTS.filter((s) => s.category === selectedCategory.id || s.category === 'all')
            );
          }
        } catch (err) {
          setAvailableStylists(
            DEFAULT_SPECIALISTS.filter((s) => s.category === selectedCategory.id || s.category === 'all')
          );
        }
      };
      fetchStylists();
    }
  }, [selectedCategory]);

  // Fetch Slot Availability when Date or Stylist Changes
  useEffect(() => {
    if (selectedDate && currentStep === 4) {
      const fetchSlots = async () => {
        setSlotsLoading(true);
        try {
          const res = await bookingApi.getAvailability(selectedDate, selectedStylist?.id);
          if (res?.data) {
            setTimeSlots(res.data);
          } else {
            setTimeSlots(BUSINESS_HOURS.map((t) => ({ time: t, isAvailable: true })));
          }
        } catch (err) {
          setTimeSlots(BUSINESS_HOURS.map((t) => ({ time: t, isAvailable: true })));
        } finally {
          setSlotsLoading(false);
        }
      };
      fetchSlots();
    }
  }, [selectedDate, selectedStylist, currentStep]);

  // Navigation Handlers
  const handleNext = () => {
    setErrorMessage('');
    if (currentStep === 1 && !selectedCategory) {
      setErrorMessage('Please select a studio category to proceed.');
      return;
    }
    if (currentStep === 2 && !selectedService) {
      setErrorMessage('Please choose a service to proceed.');
      return;
    }
    if (currentStep === 3 && !selectedStylist) {
      setErrorMessage('Please select a specialist or "First Available Specialist".');
      return;
    }
    if (currentStep === 4) {
      if (!selectedDate) {
        setErrorMessage('Please select an appointment date.');
        return;
      }
      if (!selectedTime) {
        setErrorMessage('Please select a convenient time slot.');
        return;
      }
    }
    if (currentStep === 5) {
      if (!customerDetails.name.trim()) {
        setErrorMessage('Please enter your full name.');
        return;
      }
      const cleanPhone = customerDetails.phone.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        setErrorMessage('Please enter a valid 10-digit mobile number.');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(customerDetails.email.trim())) {
        setErrorMessage('Please enter a valid email address for confirmation.');
        return;
      }
    }

    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = (toStep = null) => {
    setErrorMessage('');
    if (toStep && typeof toStep === 'number') {
      setCurrentStep(toStep);
    } else {
      setCurrentStep((prev) => Math.max(1, prev - 1));
    }
  };

  // Submit Final Booking (Step 6 -> Step 7)
  const handleConfirmBooking = async () => {
    setLoading(true);
    setErrorMessage('');

    const payload = {
      customerName: customerDetails.name.trim(),
      customerPhone: customerDetails.phone.trim(),
      customerEmail: customerDetails.email.trim(),
      category: selectedCategory.name,
      serviceName: selectedService.name,
      stylistId: selectedStylist.id,
      stylistName: selectedStylist.name,
      appointmentDate: selectedDate,
      appointmentTime: selectedTime,
      specialRequests: customerDetails.specialRequests.trim(),
    };

    try {
      const response = await bookingApi.createAppointment(payload);
      if (response && response.data) {
        setConfirmedBooking(response.data);
        setCurrentStep(7);
      } else {
        throw new Error('Unexpected response format from booking server.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Unable to confirm appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Reset Booking Flow
  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedService(null);
    setSelectedStylist(null);
    setSelectedTime('');
    setCustomerDetails({ name: '', phone: '', email: '', specialRequests: '' });
    setConfirmedBooking(null);
    setCurrentStep(1);
    setErrorMessage('');
  };

  // Available services for selected category
  const activeCategoryServices = selectedCategory
    ? beautyCategoriesData.find((c) => c.id === selectedCategory.id)?.services || []
    : [];

  const stepLabels = ['Category', 'Service', 'Stylist', 'Date & Time', 'Details', 'Review', 'Confirmed'];

  return (
    <section
      id="book"
      style={{
        backgroundColor: '#070707',
        padding: '65px 0 75px',
        position: 'relative',
        borderTop: '1px solid rgba(198, 161, 91, 0.18)',
        borderBottom: '1px solid rgba(198, 161, 91, 0.18)',
        overflow: 'hidden',
      }}
    >
      {/* Background Decorative Aura */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(198, 161, 91, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-luxury" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Header Intro */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 30px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.74rem',
              letterSpacing: '0.3em',
              color: '#C6A15B',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '12px',
            }}
          >
            <Calendar size={14} />
            <span>APPOINTMENT CONCIERGE</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)',
              color: '#F8F6F0',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            RESERVE YOUR <span className="gold-gradient-text">EXPERIENCE</span>
          </h2>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#C6A15B',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '18px',
            }}
          >
            <MapPin size={15} />
            <span>ROOTS STUDIEOZ &bull; PHALTAN, MAHARASHTRA</span>
          </div>

          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.94rem', color: '#A6A097', lineHeight: 1.7 }}>
            Experience an unhurried, personalized consultation. Select your preferred studio craft, service, specialist, and time slot.
          </p>
        </div>

        {/* Wizard Multi-Step Progress Tracker */}
        {currentStep < 7 && (
          <div
            className="booking-step-indicator"
            style={{
              maxWidth: '880px',
              margin: '0 auto 46px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative',
              overflowX: 'auto',
              paddingBottom: '10px',
            }}
          >
            {stepLabels.slice(0, 6).map((label, idx) => {
              const stepNumber = idx + 1;
              const isPassed = currentStep > stepNumber;
              const isCurrent = currentStep === stepNumber;

              return (
                <div
                  key={stepNumber}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    minWidth: '70px',
                    cursor: isPassed ? 'pointer' : 'default',
                  }}
                  onClick={() => isPassed && handleBack(stepNumber)}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: isCurrent ? '#C6A15B' : isPassed ? 'rgba(198, 161, 91, 0.2)' : '#141414',
                      color: isCurrent ? '#080808' : isPassed ? '#C6A15B' : '#706B63',
                      border: isCurrent || isPassed ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      transition: 'all 0.3s ease',
                      boxShadow: isCurrent ? '0 0 15px rgba(198, 161, 91, 0.4)' : 'none',
                    }}
                  >
                    {isPassed ? <Check size={16} /> : stepNumber}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: isCurrent ? '#C6A15B' : isPassed ? '#EAE5D9' : '#6A655D',
                      fontWeight: isCurrent ? 700 : 500,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Error Alert Box */}
        {errorMessage && (
          <div
            style={{
              maxWidth: '740px',
              margin: '0 auto 28px',
              padding: '14px 20px',
              backgroundColor: 'rgba(180, 40, 40, 0.15)',
              border: '1px solid #E05252',
              borderRadius: '3px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#FFBABA',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
            }}
          >
            <AlertCircle size={18} color="#FF6B6B" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* ===================================================================
            STEP 1: SELECT CATEGORY
            =================================================================== */}
        {currentStep === 1 && (
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.4rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textAlign: 'center',
                marginBottom: '28px',
              }}
            >
              STEP 1: SELECT STUDIO CATEGORY
            </h3>

            <div
              className="booking-category-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
              }}
            >
              {categories.map((cat) => {
                const isSelected = selectedCategory?.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedService(null);
                    }}
                    style={{
                      padding: '30px 24px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.14)' : '#121212',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.2)',
                      borderRadius: '3px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                      boxShadow: isSelected ? '0 0 25px rgba(198, 161, 91, 0.25)' : '0 10px 25px rgba(0,0,0,0.6)',
                    }}
                  >
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#C6A15B',
                        backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.2)' : 'rgba(8, 8, 8, 0.6)',
                      }}
                    >
                      {cat.icon}
                    </div>

                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isSelected ? '#C6A15B' : '#F8F6F0',
                        fontSize: '1.15rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        marginTop: '4px',
                      }}
                    >
                      {cat.name}
                    </h4>

                    <span style={{ fontFamily: 'var(--font-sans)', color: '#A6A097', fontSize: '0.78rem' }}>
                      {cat.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 2: SELECT SERVICE
            =================================================================== */}
        {currentStep === 2 && (
          <div style={{ maxWidth: '880px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  color: '#C6A15B',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}
              >
                {selectedCategory?.name}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#F8F6F0',
                  fontSize: '1.4rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                STEP 2: SELECT YOUR SERVICE
              </h3>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '16px',
                maxHeight: '460px',
                overflowY: 'auto',
                paddingRight: '6px',
              }}
            >
              {activeCategoryServices.map((svc, idx) => {
                const isSelected = selectedService?.name === svc.name;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedService(svc)}
                    style={{
                      padding: '20px 18px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.14)' : '#121212',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.18)',
                      borderRadius: '3px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: isSelected ? '0 0 20px rgba(198, 161, 91, 0.2)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.64rem',
                          letterSpacing: '0.15em',
                          color: '#C6A15B',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          backgroundColor: 'rgba(198, 161, 91, 0.1)',
                          padding: '3px 8px',
                          borderRadius: '2px',
                        }}
                      >
                        {svc.tag}
                      </span>
                      {isSelected && <Check size={16} color="#C6A15B" />}
                    </div>

                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isSelected ? '#C6A15B' : '#F8F6F0',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        marginBottom: '6px',
                      }}
                    >
                      {svc.name}
                    </h4>

                    <p style={{ fontFamily: 'var(--font-sans)', color: '#A6A097', fontSize: '0.78rem', lineHeight: 1.5 }}>
                      {svc.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 3: SELECT STYLIST / SPECIALIST
            =================================================================== */}
        {currentStep === 3 && (
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.4rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textAlign: 'center',
                marginBottom: '28px',
              }}
            >
              STEP 3: SELECT YOUR SPECIALIST
            </h3>

            <div
              className="booking-stylist-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '18px',
              }}
            >
              {availableStylists.map((stylist) => {
                const isSelected = selectedStylist?.id === stylist.id;
                return (
                  <button
                    key={stylist.id}
                    onClick={() => setSelectedStylist(stylist)}
                    style={{
                      padding: '24px 20px',
                      backgroundColor: isSelected ? 'rgba(198, 161, 91, 0.14)' : '#121212',
                      border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.2)',
                      borderRadius: '3px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: isSelected ? '0 0 20px rgba(198, 161, 91, 0.2)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          border: isSelected ? '1px solid #C6A15B' : '1px solid rgba(198, 161, 91, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#C6A15B',
                          backgroundColor: 'rgba(8, 8, 8, 0.8)',
                        }}
                      >
                        <User size={18} />
                      </div>
                      {isSelected && <Check size={18} color="#C6A15B" />}
                    </div>

                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isSelected ? '#C6A15B' : '#F8F6F0',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        marginBottom: '4px',
                      }}
                    >
                      {stylist.name}
                    </h4>

                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        color: '#C6A15B',
                        fontSize: '0.74rem',
                        letterSpacing: '0.08em',
                        display: 'block',
                        marginBottom: '6px',
                      }}
                    >
                      {stylist.title}
                    </span>

                    {stylist.experienceFocus && (
                      <p style={{ fontFamily: 'var(--font-sans)', color: '#8E887E', fontSize: '0.74rem', lineHeight: 1.5 }}>
                        {stylist.experienceFocus}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 4: SELECT DATE & TIME (Calendar & Real-Time Availability)
            =================================================================== */}
        {currentStep === 4 && (
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.4rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textAlign: 'center',
                marginBottom: '28px',
              }}
            >
              STEP 4: SELECT DATE & TIME
            </h3>

            <div
              className="booking-card-panel"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '30px',
                backgroundColor: '#121212',
                border: '1px solid rgba(198, 161, 91, 0.22)',
                borderRadius: '3px',
                padding: '30px',
              }}
            >
              {/* Date Input */}
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.2em',
                    color: '#C6A15B',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '10px',
                  }}
                >
                  <Calendar size={16} />
                  <span>SELECT DATE</span>
                </label>

                <input
                  type="date"
                  min={todayStr}
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedTime('');
                  }}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    backgroundColor: '#171717',
                    border: '1px solid rgba(198, 161, 91, 0.3)',
                    borderRadius: '2px',
                    color: '#F8F6F0',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />

                <div style={{ marginTop: '14px', color: '#8E887E', fontSize: '0.75rem', lineHeight: 1.5 }}>
                  Studio hours: <strong>10:00 AM – 08:00 PM</strong>. Slots are refreshed in real-time to avoid duplicate bookings.
                </div>
              </div>

              {/* Time Slots Grid */}
              <div>
                <label
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.2em',
                    color: '#C6A15B',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '10px',
                  }}
                >
                  <Clock size={16} />
                  <span>SELECT TIME SLOT</span>
                </label>

                {slotsLoading ? (
                  <div style={{ color: '#C6A15B', padding: '20px 0', fontSize: '0.85rem' }}>
                    Verifying specialist availability...
                  </div>
                ) : (
                  <div
                    className="booking-time-grid"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '10px',
                      maxHeight: '260px',
                      overflowY: 'auto',
                    }}
                  >
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTime === slot.time;
                      const isAvailable = slot.isAvailable;

                      return (
                        <button
                          key={slot.time}
                          disabled={!isAvailable}
                          onClick={() => setSelectedTime(slot.time)}
                          style={{
                            padding: '12px 10px',
                            backgroundColor: !isAvailable
                              ? 'rgba(255, 255, 255, 0.03)'
                              : isSelected
                              ? '#C6A15B'
                              : '#171717',
                            color: !isAvailable
                              ? '#55514B'
                              : isSelected
                              ? '#080808'
                              : '#EAE5D9',
                            border: isSelected
                              ? '1px solid #C6A15B'
                              : !isAvailable
                              ? '1px solid rgba(255, 255, 255, 0.05)'
                              : '1px solid rgba(198, 161, 91, 0.25)',
                            borderRadius: '2px',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            fontWeight: isSelected ? 700 : 500,
                            letterSpacing: '0.08em',
                            cursor: isAvailable ? 'pointer' : 'not-allowed',
                            textDecoration: !isAvailable ? 'line-through' : 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>{slot.time}</span>
                          {!isAvailable && <span style={{ fontSize: '0.65rem' }}>Booked</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 5: CUSTOMER DETAILS
            =================================================================== */}
        {currentStep === 5 && (
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.4rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textAlign: 'center',
                marginBottom: '28px',
              }}
            >
              STEP 5: YOUR CONTACT DETAILS
            </h3>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                backgroundColor: '#121212',
                border: '1px solid rgba(198, 161, 91, 0.22)',
                borderRadius: '3px',
                padding: '30px',
              }}
            >
              {/* Full Name */}
              <div>
                <label style={{ display: 'block', color: '#C6A15B', fontSize: '0.74rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  FULL NAME *
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={customerDetails.name}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    backgroundColor: '#171717',
                    border: '1px solid rgba(198, 161, 91, 0.25)',
                    borderRadius: '2px',
                    color: '#F8F6F0',
                    outline: 'none',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Mobile Phone */}
              <div>
                <label style={{ display: 'block', color: '#C6A15B', fontSize: '0.74rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  MOBILE NUMBER (10 DIGITS) *
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={customerDetails.phone}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    backgroundColor: '#171717',
                    border: '1px solid rgba(198, 161, 91, 0.25)',
                    borderRadius: '2px',
                    color: '#F8F6F0',
                    outline: 'none',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Email Address */}
              <div>
                <label style={{ display: 'block', color: '#C6A15B', fontSize: '0.74rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={customerDetails.email}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    backgroundColor: '#171717',
                    border: '1px solid rgba(198, 161, 91, 0.25)',
                    borderRadius: '2px',
                    color: '#F8F6F0',
                    outline: 'none',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Special Requests */}
              <div>
                <label style={{ display: 'block', color: '#C6A15B', fontSize: '0.74rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  SPECIAL REQUESTS OR ALLERGIES (OPTIONAL)
                </label>
                <textarea
                  rows={3}
                  placeholder="Any hair/skin sensitivities or special consultation preferences..."
                  value={customerDetails.specialRequests}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, specialRequests: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    backgroundColor: '#171717',
                    border: '1px solid rgba(198, 161, 91, 0.25)',
                    borderRadius: '2px',
                    color: '#F8F6F0',
                    outline: 'none',
                    fontSize: '0.88rem',
                    boxSizing: 'border-box',
                    resize: 'vertical',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 6: BOOKING REVIEW
            =================================================================== */}
        {currentStep === 6 && (
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '1.4rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textAlign: 'center',
                marginBottom: '28px',
              }}
            >
              STEP 6: REVIEW APPOINTMENT DETAILS
            </h3>

            <div
              style={{
                backgroundColor: '#121212',
                border: '1px solid #C6A15B',
                borderRadius: '3px',
                padding: '34px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.8)',
              }}
            >
              {/* Review Item: Service */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(198, 161, 91, 0.16)', paddingBottom: '14px' }}>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    EXPERIENCE & CRAFT
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.15rem', fontWeight: 700, marginTop: '2px' }}>
                    {selectedService?.name}
                  </div>
                  <div style={{ color: '#C6A15B', fontSize: '0.78rem', marginTop: '2px' }}>
                    {selectedCategory?.name}
                  </div>
                </div>
                <button
                  onClick={() => handleBack(2)}
                  style={{ background: 'transparent', border: 'none', color: '#C6A15B', cursor: 'pointer', fontSize: '0.76rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  Edit
                </button>
              </div>

              {/* Review Item: Specialist */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(198, 161, 91, 0.16)', paddingBottom: '14px' }}>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    APPOINTED SPECIALIST
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.15rem', fontWeight: 700, marginTop: '2px' }}>
                    {selectedStylist?.name}
                  </div>
                  <div style={{ color: '#8E887E', fontSize: '0.78rem', marginTop: '2px' }}>
                    {selectedStylist?.title}
                  </div>
                </div>
                <button
                  onClick={() => handleBack(3)}
                  style={{ background: 'transparent', border: 'none', color: '#C6A15B', cursor: 'pointer', fontSize: '0.76rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  Edit
                </button>
              </div>

              {/* Review Item: Date & Time */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(198, 161, 91, 0.16)', paddingBottom: '14px' }}>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    SCHEDULED TIME
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.15rem', fontWeight: 700, marginTop: '2px' }}>
                    {selectedDate} at {selectedTime}
                  </div>
                  <div style={{ color: '#8E887E', fontSize: '0.78rem', marginTop: '2px' }}>
                    ROOTS STUDIEOZ Atelier &bull; Phaltan, Maharashtra
                  </div>
                </div>
                <button
                  onClick={() => handleBack(4)}
                  style={{ background: 'transparent', border: 'none', color: '#C6A15B', cursor: 'pointer', fontSize: '0.76rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  Edit
                </button>
              </div>

              {/* Review Item: Guest Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={{ color: '#8E887E', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    GUEST INFORMATION
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', color: '#F8F6F0', fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>
                    {customerDetails.name}
                  </div>
                  <div style={{ color: '#A6A097', fontSize: '0.8rem', marginTop: '2px' }}>
                    {customerDetails.phone} &bull; {customerDetails.email}
                  </div>
                  {customerDetails.specialRequests && (
                    <div style={{ color: '#8E887E', fontSize: '0.75rem', marginTop: '6px', fontStyle: 'italic' }}>
                      &ldquo;{customerDetails.specialRequests}&rdquo;
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleBack(5)}
                  style={{ background: 'transparent', border: 'none', color: '#C6A15B', cursor: 'pointer', fontSize: '0.76rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  Edit
                </button>
              </div>

              {/* Confirm CTA Button */}
              <button
                disabled={loading}
                onClick={handleConfirmBooking}
                className="btn-gold"
                style={{ width: '100%', marginTop: '16px', padding: '16px', fontSize: '0.9rem' }}
              >
                {loading ? (
                  <span>TRANSMITTING RESERVATION...</span>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>CONFIRM & BOOK APPOINTMENT</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 7: CONFIRMATION RECEIPT
            =================================================================== */}
        {currentStep === 7 && confirmedBooking && (
          <div
            style={{
              maxWidth: '680px',
              margin: '0 auto',
              backgroundColor: '#121212',
              border: '1px solid #C6A15B',
              borderRadius: '3px',
              padding: '44px 32px',
              textAlign: 'center',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(198, 161, 91, 0.25)',
            }}
          >
            {/* Success Insignia */}
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                border: '2px solid #C6A15B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#C6A15B',
                margin: '0 auto 20px',
                background: 'rgba(198, 161, 91, 0.15)',
              }}
            >
              <Check size={32} />
            </div>

            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                letterSpacing: '0.24em',
                color: '#C6A15B',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              RESERVATION CONFIRMED
            </span>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: '#F8F6F0',
                fontSize: '2rem',
                letterSpacing: '0.06em',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginTop: '6px',
                marginBottom: '16px',
              }}
            >
              WE LOOK FORWARD TO WELCOMING YOU
            </h3>

            {/* Booking Reference Card */}
            <div
              style={{
                padding: '18px 24px',
                backgroundColor: 'rgba(198, 161, 91, 0.1)',
                border: '1px solid rgba(198, 161, 91, 0.35)',
                borderRadius: '2px',
                marginBottom: '26px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', letterSpacing: '0.18em', color: '#8E887E', textTransform: 'uppercase' }}>
                UNIQUE BOOKING REFERENCE
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#C6A15B',
                  fontSize: '1.7rem',
                  letterSpacing: '0.12em',
                  fontWeight: 800,
                  marginTop: '4px',
                }}
              >
                {confirmedBooking.bookingReference}
              </div>
            </div>

            {/* Receipt Summary Grid */}
            <div
              style={{
                textAlign: 'left',
                backgroundColor: '#171717',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '2px',
                padding: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '28px',
              }}
            >
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>GUEST NAME</span>
                <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.95rem' }}>{confirmedBooking.customerName}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>SERVICE</span>
                <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.95rem' }}>{confirmedBooking.serviceName}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>SPECIALIST</span>
                <div style={{ color: '#F8F6F0', fontWeight: 600, fontSize: '0.95rem' }}>{confirmedBooking.stylistName}</div>
              </div>
              <div>
                <span style={{ color: '#8E887E', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>DATE & TIME</span>
                <div style={{ color: '#C6A15B', fontWeight: 600, fontSize: '0.95rem' }}>
                  {confirmedBooking.appointmentDate} at {confirmedBooking.appointmentTime}
                </div>
              </div>
            </div>

            {/* STEP 10: Payment Integration & Management Section */}
            {confirmedBooking.paymentStatus === 'paid' ? (
              <div
                style={{
                  backgroundColor: 'rgba(92, 219, 149, 0.1)',
                  border: '1px solid #5cdb95',
                  borderRadius: '3px',
                  padding: '20px 24px',
                  marginBottom: '28px',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#5cdb95', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  <ShieldCheck size={18} />
                  <span>PAYMENT VERIFIED & SETTLED</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#8E887E', textTransform: 'uppercase' }}>TRANSACTION REFERENCE</div>
                    <div style={{ color: '#F8F6F0', fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>
                      {confirmedBooking.transactionReference}
                    </div>
                  </div>
                  <button
                    onClick={() => setIsPaymentModalOpen(true)}
                    className="btn-outline-gold"
                    style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                  >
                    VIEW PAYMENT RECEIPT
                  </button>
                </div>
              </div>
            ) : confirmedBooking.paymentStatus === 'pay_at_studio' ? (
              <div
                style={{
                  backgroundColor: 'rgba(198, 161, 91, 0.1)',
                  border: '1px solid #C6A15B',
                  borderRadius: '3px',
                  padding: '20px 24px',
                  marginBottom: '28px',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C6A15B', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  <ShieldCheck size={18} />
                  <span>CASH AT STUDIO REGISTERED</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#8E887E', textTransform: 'uppercase' }}>TRANSACTION REFERENCE</div>
                    <div style={{ color: '#F8F6F0', fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>
                      {confirmedBooking.transactionReference}
                    </div>
                  </div>
                  <button
                    onClick={() => setIsPaymentModalOpen(true)}
                    className="btn-outline-gold"
                    style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                  >
                    VIEW RESERVATION RECEIPT
                  </button>
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: 'rgba(198, 161, 91, 0.08)',
                  border: '1px solid #C6A15B',
                  borderRadius: '3px',
                  padding: '24px',
                  marginBottom: '28px',
                  textAlign: 'center',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#C6A15B', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  <CreditCard size={18} />
                  <span>STEP 10 &bull; SECURE CONCIERGE PAYMENT</span>
                </div>
                <p style={{ color: '#EAE5D9', fontSize: '0.88rem', margin: '0 auto 18px', maxWidth: '520px', lineHeight: 1.6 }}>
                  Complete your payment via <strong>UPI, Debit Card, Credit Card (Razorpay)</strong>, or register for <strong>Cash at Studio</strong>.
                </p>
                <button
                  onClick={() => setIsPaymentModalOpen(true)}
                  className="btn-gold"
                  style={{ padding: '14px 34px', fontSize: '0.88rem', boxShadow: '0 0 25px rgba(198, 161, 91, 0.35)' }}
                >
                  <CreditCard size={17} />
                  <span>PROCEED TO PAYMENT / PAY NOW</span>
                </button>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#A6A097',
                fontSize: '0.84rem',
                marginBottom: '32px',
              }}
            >
              <MapPin size={16} color="#C6A15B" />
              <span>ROOTS STUDIEOZ &bull; Phaltan, Maharashtra, India</span>
            </div>

            {/* Confirmation Actions */}
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => window.print()}
                className="btn-outline-gold"
                style={{ padding: '12px 24px', fontSize: '0.8rem' }}
              >
                <Printer size={15} />
                <span>PRINT APPOINTMENT RECEIPT</span>
              </button>

              <button
                onClick={handleReset}
                className="btn-gold"
                style={{ padding: '12px 24px', fontSize: '0.8rem' }}
              >
                <RotateCcw size={15} />
                <span>BOOK ANOTHER APPOINTMENT</span>
              </button>
            </div>

            {/* STEP 10: Luxury Payment Modal */}
            <PaymentModal
              isOpen={isPaymentModalOpen}
              onClose={() => setIsPaymentModalOpen(false)}
              booking={confirmedBooking}
              onPaymentSuccess={(paymentData) => {
                setConfirmedBooking((prev) => ({
                  ...prev,
                  paymentStatus: paymentData.paymentStatus,
                  transactionReference: paymentData.transactionReference,
                  paymentMethod: paymentData.paymentMethod,
                }));
              }}
            />
          </div>
        )}

        {/* Wizard Controls Footer (Previous / Next Buttons) */}
        {currentStep < 6 && (
          <div
            className="booking-action-footer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              maxWidth: '820px',
              margin: '36px auto 0',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {currentStep > 1 ? (
              <button
                onClick={() => handleBack()}
                className="btn-outline-gold"
                style={{ padding: '10px 20px', fontSize: '0.78rem' }}
              >
                <ChevronLeft size={16} />
                <span>PREVIOUS</span>
              </button>
            ) : <div />}

            <button
              onClick={handleNext}
              className="btn-gold"
              style={{ padding: '12px 28px', fontSize: '0.82rem' }}
            >
              <span>CONTINUE</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
