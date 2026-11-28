import React, { useState } from 'react';
import {
  Lock,
  Mail,
  User,
  Phone,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import { customerApi } from '../../services/api.js';

export const CustomerAuth = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [formData, setFormData] = useState({
    name: '',
    emailOrPhone: '',
    email: '',
    phone: '',
    password: '',
    preferredCategory: 'hair',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrorMessage('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      if (!formData.emailOrPhone || !formData.password) {
        throw new Error('Please enter both your email/phone and password.');
      }

      const res = await customerApi.login({
        emailOrPhone: formData.emailOrPhone,
        password: formData.password,
      });

      if (res && res.data && res.data.token) {
        localStorage.setItem('roots_customer_token', res.data.token);
        localStorage.setItem('roots_customer_data', JSON.stringify(res.data.customer));
        onAuthSuccess(res.data.customer);
      } else {
        throw new Error('Unable to sign in. Please verify your credentials.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      if (!formData.name.trim()) throw new Error('Please enter your full name.');
      if (!formData.email.trim() || !formData.email.includes('@')) throw new Error('Please enter a valid email address.');
      if (!formData.phone.trim() || formData.phone.length < 8) throw new Error('Please enter a valid mobile number.');
      if (!formData.password || formData.password.length < 6) throw new Error('Password must be at least 6 characters.');

      const res = await customerApi.register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        preferredCategory: formData.preferredCategory,
      });

      if (res && res.data && res.data.token) {
        localStorage.setItem('roots_customer_token', res.data.token);
        localStorage.setItem('roots_customer_data', JSON.stringify(res.data.customer));
        setSuccessMessage('Account created successfully! Welcome to ROOTS STUDIEOZ.');
        setTimeout(() => {
          onAuthSuccess(res.data.customer);
        }, 600);
      } else {
        throw new Error('Registration failed.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Registration error.');
    } finally {
      setLoading(false);
    }
  };

  // Quick Demo Guest Fill
  const handleQuickDemoFill = () => {
    setMode('login');
    setFormData((prev) => ({
      ...prev,
      emailOrPhone: 'guest@rootsstudieoz.in',
      password: 'password123',
    }));
    setErrorMessage('');
  };

  return (
    <div
      style={{
        maxWidth: '460px',
        margin: '0 auto',
        padding: '36px 30px',
        backgroundColor: '#121212',
        border: '1px solid #C6A15B',
        borderRadius: '3px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(198, 161, 91, 0.15)',
        textAlign: 'center',
      }}
    >
      {/* Insignia */}
      <div
        style={{
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          border: '1px solid #C6A15B',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#C6A15B',
          margin: '0 auto 16px',
          backgroundColor: 'rgba(198, 161, 91, 0.12)',
        }}
      >
        <Lock size={22} />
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
        ATELIER CLIENT PORTAL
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
        {mode === 'login' ? 'SIGN IN TO YOUR LOUNGE' : 'CREATE YOUR ATELIER ACCOUNT'}
      </h3>

      {/* Mode Switch Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid rgba(198, 161, 91, 0.25)',
          marginBottom: '24px',
        }}
      >
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setErrorMessage('');
          }}
          style={{
            flex: 1,
            padding: '12px',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: mode === 'login' ? '2px solid #C6A15B' : '2px solid transparent',
            color: mode === 'login' ? '#C6A15B' : '#8E887E',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            letterSpacing: '0.14em',
            fontWeight: 600,
            cursor: 'pointer',
            textTransform: 'uppercase',
            transition: 'all 0.3s ease',
          }}
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('register');
            setErrorMessage('');
          }}
          style={{
            flex: 1,
            padding: '12px',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: mode === 'register' ? '2px solid #C6A15B' : '2px solid transparent',
            color: mode === 'register' ? '#C6A15B' : '#8E887E',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            letterSpacing: '0.14em',
            fontWeight: 600,
            cursor: 'pointer',
            textTransform: 'uppercase',
            transition: 'all 0.3s ease',
          }}
        >
          New Client
        </button>
      </div>

      {/* Error / Success Notifications */}
      {errorMessage && (
        <div
          style={{
            padding: '10px 14px',
            backgroundColor: 'rgba(220, 53, 69, 0.15)',
            border: '1px solid #dc3545',
            borderRadius: '2px',
            color: '#ff8a8a',
            fontSize: '0.82rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '18px',
            textAlign: 'left',
          }}
        >
          <AlertCircle size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div
          style={{
            padding: '10px 14px',
            backgroundColor: 'rgba(92, 219, 149, 0.15)',
            border: '1px solid #5cdb95',
            borderRadius: '2px',
            color: '#5cdb95',
            fontSize: '0.82rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '18px',
            textAlign: 'left',
          }}
        >
          <CheckCircle2 size={16} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* LOGIN FORM */}
      {mode === 'login' && (
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
              Email Address or Phone
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                name="emailOrPhone"
                value={formData.emailOrPhone}
                onChange={handleChange}
                placeholder="guest@rootsstudieoz.in or 9876543210"
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 38px',
                  backgroundColor: '#181818',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  borderRadius: '2px',
                  color: '#F8F6F0',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
              <Mail size={16} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your confidential password"
                style={{
                  width: '100%',
                  padding: '12px 38px 12px 38px',
                  backgroundColor: '#181818',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  borderRadius: '2px',
                  color: '#F8F6F0',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
              <Lock size={16} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#8E887E',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold"
            style={{ width: '100%', padding: '14px', fontSize: '0.86rem', marginTop: '8px' }}
          >
            {loading ? <span>AUTHENTICATING...</span> : <span>SIGN IN TO DASHBOARD</span>}
          </button>

          {/* Quick Demo Assist */}
          <div style={{ textAlign: 'center', marginTop: '10px' }}>
            <button
              type="button"
              onClick={handleQuickDemoFill}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#C6A15B',
                fontSize: '0.75rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                letterSpacing: '0.08em',
              }}
            >
              Fill Demo Client Credentials (Instant Test)
            </button>
          </div>
        </form>
      )}

      {/* REGISTER FORM */}
      {mode === 'register' && (
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
              Full Name
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rohini Patil"
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 36px',
                  backgroundColor: '#181818',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  borderRadius: '2px',
                  color: '#F8F6F0',
                  fontSize: '0.86rem',
                  outline: 'none',
                }}
              />
              <User size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 36px',
                  backgroundColor: '#181818',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  borderRadius: '2px',
                  color: '#F8F6F0',
                  fontSize: '0.86rem',
                  outline: 'none',
                }}
              />
              <Mail size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
              Mobile Number
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="98XXXXXXXX"
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 36px',
                  backgroundColor: '#181818',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  borderRadius: '2px',
                  color: '#F8F6F0',
                  fontSize: '0.86rem',
                  outline: 'none',
                }}
              />
              <Phone size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
              Create Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                style={{
                  width: '100%',
                  padding: '11px 36px 11px 36px',
                  backgroundColor: '#181818',
                  border: '1px solid rgba(198, 161, 91, 0.25)',
                  borderRadius: '2px',
                  color: '#F8F6F0',
                  fontSize: '0.86rem',
                  outline: 'none',
                }}
              />
              <Lock size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#8E887E',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold"
            style={{ width: '100%', padding: '14px', fontSize: '0.86rem', marginTop: '6px' }}
          >
            {loading ? <span>CREATING ATELIER ACCOUNT...</span> : <span>REGISTER & ENTER DASHBOARD</span>}
          </button>
        </form>
      )}
    </div>
  );
};
