import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Edit2,
  CheckCircle,
  XCircle,
  Sparkles,
  RefreshCw,
  Award,
  Shield,
} from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminStylists = () => {
  const [stylists, setStylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Add / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentStylistId, setCurrentStylistId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'hair',
    title: '',
    experienceFocus: '',
    isAvailable: true,
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchStylistsRoster = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getStylists();
      if (res && res.data) {
        setStylists(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load stylists roster.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStylistsRoster();
  }, []);

  const handleOpenAddModal = () => {
    setModalMode('add');
    setCurrentStylistId(null);
    setFormData({
      name: '',
      category: 'hair',
      title: '',
      experienceFocus: '',
      isAvailable: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (s) => {
    setModalMode('edit');
    setCurrentStylistId(s.id);
    setFormData({
      name: s.name,
      category: s.category || 'hair',
      title: s.title || '',
      experienceFocus: s.experience_focus || s.experienceFocus || '',
      isAvailable: s.is_available !== undefined ? s.is_available : true,
    });
    setIsModalOpen(true);
  };

  const handleToggleAvailability = async (s) => {
    try {
      await adminApi.toggleStylistAvailability(s.id);
      await fetchStylistsRoster();
    } catch (err) {
      alert(`Error updating availability: ${err.message}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (modalMode === 'add') {
        await adminApi.createStylist(formData);
      } else {
        await adminApi.updateStylist(currentStylistId, formData);
      }
      setIsModalOpen(false);
      await fetchStylistsRoster();
    } catch (err) {
      alert(`Failed to save stylist: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Title & Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#F8F6F0', fontWeight: 700 }}>
            Master Stylists & Specialists Roster
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#A6A097', marginTop: '2px' }}>
            Manage atelier artists, disciplines, experience focus and scheduling availability.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleOpenAddModal}
            style={{
              padding: '9px 16px',
              backgroundColor: '#C6A15B',
              border: 'none',
              borderRadius: '6px',
              color: '#080808',
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(198, 161, 91, 0.25)',
            }}
          >
            <Plus size={16} /> Add Specialist
          </button>
          <button
            onClick={fetchStylistsRoster}
            style={{
              padding: '9px 12px',
              backgroundColor: 'rgba(198, 161, 91, 0.12)',
              border: '1px solid rgba(198, 161, 91, 0.3)',
              borderRadius: '6px',
              color: '#C6A15B',
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Stylists Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#A6A097' }}>
          <Sparkles size={24} className="animate-spin" style={{ margin: '0 auto 12px', color: '#C6A15B' }} />
          Loading saloon specialists roster...
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '18px',
          }}
        >
          {stylists.map((s) => {
            const isAvail = s.is_available !== undefined ? s.is_available : true;
            return (
              <div
                key={s.id}
                style={{
                  padding: '20px',
                  backgroundColor: 'rgba(18, 18, 18, 0.9)',
                  border: isAvail ? '1px solid rgba(198, 161, 91, 0.25)' : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                  opacity: isAvail ? 1 : 0.65,
                  transition: 'all 0.2s ease',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(198, 161, 91, 0.15)',
                          color: '#E5C77A',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {s.category}
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', color: '#F8F6F0', fontWeight: 600, marginTop: '8px' }}>
                        {s.name}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: '#C6A15B', fontWeight: 500, marginTop: '2px' }}>
                        {s.title}
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleAvailability(s)}
                      title="Toggle active roster status"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        backgroundColor: isAvail ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                        color: isAvail ? '#4ADE80' : '#F87171',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {isAvail ? <CheckCircle size={11} /> : <XCircle size={11} />}
                      {isAvail ? 'Available' : 'Off Duty'}
                    </button>
                  </div>

                  {(s.experience_focus || s.experienceFocus) && (
                    <div style={{ marginTop: '12px', fontSize: '0.78rem', color: '#A6A097', lineHeight: 1.4 }}>
                      <strong style={{ color: '#8A8275' }}>Discipline Focus: </strong>
                      {s.experience_focus || s.experienceFocus}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '12px' }}>
                  <button
                    onClick={() => handleOpenEditModal(s)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: 'rgba(198, 161, 91, 0.12)',
                      border: '1px solid rgba(198, 161, 91, 0.3)',
                      borderRadius: '5px',
                      color: '#E5C77A',
                      cursor: 'pointer',
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontWeight: 600,
                    }}
                  >
                    <Edit2 size={12} /> Edit Specialist
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Stylist Modal */}
      {isModalOpen && (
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
          onClick={() => setIsModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.4)',
              borderRadius: '14px',
              padding: '28px',
              maxWidth: '480px',
              width: '100%',
              color: '#F8F6F0',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#F8F6F0', marginBottom: '4px' }}>
              {modalMode === 'add' ? 'Add Studio Specialist' : 'Edit Specialist Profile'}
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#A6A097', marginBottom: '20px' }}>
              Assign title, category discipline, and availability for saloon client appointments.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                  Specialist Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Master Balayage Artist"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    border: '1px solid rgba(198, 161, 91, 0.3)',
                    borderRadius: '6px',
                    color: '#F8F6F0',
                    fontSize: '0.86rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                    Category Discipline *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      border: '1px solid rgba(198, 161, 91, 0.3)',
                      borderRadius: '6px',
                      color: '#F8F6F0',
                      fontSize: '0.84rem',
                      outline: 'none',
                    }}
                  >
                    <option value="hair">Hair</option>
                    <option value="skin">Skin</option>
                    <option value="nails">Nails</option>
                    <option value="makeup">Makeup</option>
                    <option value="all">All Disciplines</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                    Professional Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Haute Coiffure Artist"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      border: '1px solid rgba(198, 161, 91, 0.3)',
                      borderRadius: '6px',
                      color: '#F8F6F0',
                      fontSize: '0.86rem',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                  Experience Focus & Specialization
                </label>
                <textarea
                  rows={2}
                  value={formData.experienceFocus}
                  onChange={(e) => setFormData({ ...formData, experienceFocus: e.target.value })}
                  placeholder="e.g. Precision unisex cuts, multidimensional balayage & bond repair"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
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

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#EAE5D9', cursor: 'pointer', marginTop: '6px' }}>
                <input
                  type="checkbox"
                  checked={formData.isAvailable}
                  onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  style={{ accentColor: '#C6A15B' }}
                />
                Available for Client Bookings
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '24px' }}>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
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
                disabled={submitting}
                style={{
                  padding: '9px 20px',
                  backgroundColor: '#C6A15B',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#080808',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                {submitting ? 'Saving Specialist...' : modalMode === 'add' ? 'Add to Roster' : 'Update Profile'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
