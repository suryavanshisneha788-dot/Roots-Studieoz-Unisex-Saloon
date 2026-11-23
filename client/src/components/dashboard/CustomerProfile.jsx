import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  Heart,
  FileText,
  Save,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { customerApi } from '../../services/api.js';

export const CustomerProfile = ({ customer, onProfileUpdated }) => {
  const [formData, setFormData] = useState({
    name: customer?.name || '',
    phone: customer?.phone || '',
    preferredCategory: customer?.preferredCategory || 'hair',
    notes: customer?.notes || '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || '',
        phone: customer.phone || '',
        preferredCategory: customer.preferredCategory || 'hair',
        notes: customer.notes || '',
      });
    }
  }, [customer]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      if (!formData.name.trim() || formData.name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters long.');
      }

      if (!formData.phone.trim() || formData.phone.trim().length < 8) {
        throw new Error('Please enter a valid mobile contact number.');
      }

      const res = await customerApi.updateProfile({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        preferredCategory: formData.preferredCategory,
        notes: formData.notes.trim(),
      });

      if (res && res.success) {
        setSuccessMsg('Profile updated successfully in MySQL database.');
        const updatedCustomer = {
          ...customer,
          ...res.data,
        };
        localStorage.setItem('roots_customer_data', JSON.stringify(updatedCustomer));
        if (onProfileUpdated) onProfileUpdated(updatedCustomer);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Unable to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            color: '#F8F6F0',
            fontSize: '1.4rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          GUEST PROFILE &amp; PREFERENCES
        </h3>
        <span style={{ fontSize: '0.78rem', color: '#8E887E' }}>
          Manage your personal details and custom styling preferences
        </span>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: 'rgba(92, 219, 149, 0.12)',
            border: '1px solid #5cdb95',
            borderRadius: '2px',
            color: '#5cdb95',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '18px',
          }}
        >
          <CheckCircle2 size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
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
            marginBottom: '18px',
          }}
        >
          <AlertCircle size={16} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#141414',
          border: '1px solid rgba(198, 161, 91, 0.22)',
          borderRadius: '3px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* Full Name */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
            Full Name
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px 14px 12px 36px',
                backgroundColor: '#191919',
                border: '1px solid rgba(198, 161, 91, 0.25)',
                borderRadius: '2px',
                color: '#F8F6F0',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            />
            <User size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>
        </div>

        {/* Email Address (Read-only for security) */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <label style={{ fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Email Address
            </label>
            <span style={{ fontSize: '0.68rem', color: '#8E887E' }}>Verified Account Identifier</span>
          </div>
          <div style={{ position: 'relative' }}>
            <input
              type="email"
              disabled
              value={customer?.email || ''}
              style={{
                width: '100%',
                padding: '12px 14px 12px 36px',
                backgroundColor: '#101010',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '2px',
                color: '#8E887E',
                fontSize: '0.88rem',
                cursor: 'not-allowed',
              }}
            />
            <Mail size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
            Contact Mobile Number
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px 14px 12px 36px',
                backgroundColor: '#191919',
                border: '1px solid rgba(198, 161, 91, 0.25)',
                borderRadius: '2px',
                color: '#F8F6F0',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            />
            <Phone size={15} color="#8E887E" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>
        </div>

        {/* Preferred Category */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
            Primary Beauty Craft of Interest
          </label>
          <select
            name="preferredCategory"
            value={formData.preferredCategory}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#191919',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '2px',
              color: '#F8F6F0',
              fontSize: '0.86rem',
              outline: 'none',
            }}
          >
            <option value="hair">Hair Studio (Style &amp; Transformation)</option>
            <option value="skin">Skin Studio (Care &amp; Glow)</option>
            <option value="nails">Nail Studio (Art &amp; Elegance)</option>
            <option value="makeup">Makeup Studio (Glamour &amp; Beauty)</option>
          </select>
        </div>

        {/* Styling Notes / Allergies */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', color: '#C6A15B', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
            Styling Preferences &amp; Allergies
          </label>
          <textarea
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            placeholder="e.g. Sensitive scalp, prefer ammonia-free hair color, delicate skin barrier..."
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#191919',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '2px',
              color: '#F8F6F0',
              fontSize: '0.86rem',
              outline: 'none',
              resize: 'none',
            }}
          />
        </div>

        {/* Save button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-gold"
          style={{ width: '100%', padding: '14px', fontSize: '0.86rem', marginTop: '6px' }}
        >
          {loading ? (
            <span>SAVING PROFILE...</span>
          ) : (
            <>
              <Save size={16} />
              <span>UPDATE PROFILE DETAILS</span>
            </>
          )}
        </button>
      </form>

    </div>
  );
};
