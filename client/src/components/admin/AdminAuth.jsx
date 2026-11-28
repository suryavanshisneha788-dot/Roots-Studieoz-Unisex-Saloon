import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, Sparkles, KeyRound } from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminAuth = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('admin@rootsstudieoz.in');
  const [password, setPassword] = useState('Admin@Roots2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await adminApi.login({ email, password });
      if (res && res.data && res.data.token) {
        localStorage.setItem('roots_admin_token', res.data.token);
        localStorage.setItem('roots_admin_data', JSON.stringify(res.data.admin));
        if (onLoginSuccess) {
          onLoginSuccess(res.data.admin);
        }
      } else {
        throw new Error('Authentication response did not contain administrative token.');
      }
    } catch (err) {
      setError(err.message || 'Administrative authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@rootsstudieoz.in');
    setPassword('Admin@Roots2026');
    setError(null);
  };

  return (
    <div
      style={{
        maxWidth: '460px',
        margin: '40px auto',
        padding: '36px 32px',
        background: 'linear-gradient(135deg, rgba(22, 22, 22, 0.95), rgba(12, 12, 12, 0.98))',
        border: '1px solid rgba(198, 161, 91, 0.35)',
        borderRadius: '16px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(198, 161, 91, 0.1)',
        color: '#F8F6F0',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            border: '1px solid #C6A15B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            background: 'linear-gradient(135deg, rgba(198, 161, 91, 0.2), rgba(8, 8, 8, 0.9))',
            color: '#C6A15B',
            boxShadow: '0 0 20px rgba(198, 161, 91, 0.3)',
          }}
        >
          <ShieldCheck size={28} />
        </div>

        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            color: '#C6A15B',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          Saloon Operations & Security
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.65rem',
            letterSpacing: '0.08em',
            color: '#F8F6F0',
            marginTop: '6px',
            fontWeight: 700,
          }}
        >
          Atelier Admin Console
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.82rem',
            color: '#A6A097',
            marginTop: '6px',
            lineHeight: 1.4,
          }}
        >
          Restricted access for saloon directors, managers, and operational staff.
        </p>
      </div>

      {error && (
        <div
          style={{
            padding: '12px 14px',
            marginBottom: '20px',
            borderRadius: '8px',
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#FCA5A5',
            fontSize: '0.82rem',
            lineHeight: 1.4,
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#C6A15B',
              marginBottom: '6px',
              fontWeight: 600,
            }}
          >
            Administrator Email
          </label>
          <div style={{ position: 'relative' }}>
            <Mail
              size={17}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#8A8275',
              }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@rootsstudieoz.in"
              style={{
                width: '100%',
                padding: '12px 14px 12px 38px',
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(198, 161, 91, 0.25)',
                borderRadius: '8px',
                color: '#F8F6F0',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#C6A15B')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(198, 161, 91, 0.25)')}
            />
          </div>
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#C6A15B',
              marginBottom: '6px',
              fontWeight: 600,
            }}
          >
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <Lock
              size={17}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#8A8275',
              }}
            />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••••••"
              style={{
                width: '100%',
                padding: '12px 42px 12px 38px',
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(198, 161, 91, 0.25)',
                borderRadius: '8px',
                color: '#F8F6F0',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#C6A15B')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(198, 161, 91, 0.25)')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#8A8275',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: '10px',
            padding: '13px',
            backgroundColor: loading ? '#8A7A55' : '#C6A15B',
            border: 'none',
            borderRadius: '8px',
            color: '#080808',
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 15px rgba(198, 161, 91, 0.3)',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          {loading ? (
            'Authenticating Director Credentials...'
          ) : (
            <>
              <KeyRound size={17} />
              Access Atelier Console
            </>
          )}
        </button>
      </form>

      {/* Pre-configured Demo Access Helper */}
      <div
        style={{
          marginTop: '24px',
          padding: '14px',
          borderRadius: '8px',
          backgroundColor: 'rgba(198, 161, 91, 0.08)',
          border: '1px dashed rgba(198, 161, 91, 0.3)',
          fontSize: '0.75rem',
          color: '#D4AF37',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={13} /> Default Admin Credentials:
          </span>
          <button
            type="button"
            onClick={handleFillDemo}
            style={{
              background: 'none',
              border: 'none',
              color: '#E5C77A',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: 0,
            }}
          >
            Auto-fill
          </button>
        </div>
        <div style={{ marginTop: '6px', color: '#A6A097', fontFamily: 'monospace' }}>
          Email: <span style={{ color: '#F8F6F0' }}>admin@rootsstudieoz.in</span>
          <br />
          Password: <span style={{ color: '#F8F6F0' }}>Admin@Roots2026</span>
        </div>
      </div>
    </div>
  );
};
