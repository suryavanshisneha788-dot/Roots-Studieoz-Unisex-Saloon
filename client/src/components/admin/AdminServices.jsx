import React, { useState, useEffect } from 'react';
import {
  Scissors,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Sparkles,
  Clock,
  RefreshCw,
  Search,
} from 'lucide-react';
import { adminApi } from '../../services/api.js';

export const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  // Service Edit / Add Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit'
  const [currentServiceId, setCurrentServiceId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Hair Studio',
    description: '',
    durationMinutes: 45,
    price: 1000,
    genderTarget: 'unisex',
    isFeatured: false,
    isActive: true,
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchServiceCatalog = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getServices({
        category: selectedCategory === 'all' ? undefined : selectedCategory,
      });
      if (res && res.data) {
        setServices(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load services catalog.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServiceCatalog();
  }, [selectedCategory]);

  const handleOpenAddModal = () => {
    setModalMode('add');
    setCurrentServiceId(null);
    setFormData({
      name: '',
      category: selectedCategory !== 'all' ? selectedCategory : 'Hair Studio',
      description: '',
      durationMinutes: 45,
      price: 1000,
      genderTarget: 'unisex',
      isFeatured: false,
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (service) => {
    setModalMode('edit');
    setCurrentServiceId(service.id);
    setFormData({
      name: service.name,
      category: service.category,
      description: service.description || '',
      durationMinutes: service.duration_minutes || service.durationMinutes || 45,
      price: service.price,
      genderTarget: service.gender_target || service.genderTarget || 'unisex',
      isFeatured: !!(service.is_featured || service.isFeatured),
      isActive: service.is_active !== undefined ? service.is_active : true,
    });
    setIsModalOpen(true);
  };

  const handleToggleStatus = async (service) => {
    try {
      await adminApi.toggleServiceStatus(service.id);
      await fetchServiceCatalog();
    } catch (err) {
      alert(`Failed to toggle service status: ${err.message}`);
    }
  };

  const handleDeleteService = async (service) => {
    const confirmDeactivate = window.confirm(
      `Are you sure you want to deactivate "${service.name}"? It will be safely disabled from public booking without deleting historical client appointments.`
    );
    if (!confirmDeactivate) return;

    try {
      await adminApi.deleteService(service.id);
      await fetchServiceCatalog();
    } catch (err) {
      alert(`Error deactivating service: ${err.message}`);
    }
  };

  const handleSubmitService = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (modalMode === 'add') {
        await adminApi.createService(formData);
      } else {
        await adminApi.updateService(currentServiceId, formData);
      }
      setIsModalOpen(false);
      await fetchServiceCatalog();
    } catch (err) {
      alert(`Service saving error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

  const filteredServices = services.filter((s) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return s.name.toLowerCase().includes(term) || (s.description && s.description.toLowerCase().includes(term));
  });

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'Hair Studio', label: 'Hair Studio' },
    { id: 'Skin Studio', label: 'Skin Studio' },
    { id: 'Nail Studio', label: 'Nail Studio' },
    { id: 'Makeup Studio', label: 'Makeup Studio' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Title & Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#F8F6F0', fontWeight: 700 }}>
            Saloon Services Catalog & Pricing Operations
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#A6A097', marginTop: '2px' }}>
            Manage experience menus, live pricing, durations and booking availability across all studio disciplines.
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
            <Plus size={16} /> Add Saloon Service
          </button>
          <button
            onClick={fetchServiceCatalog}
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

      {/* Category Tabs & Search Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          borderBottom: '1px solid rgba(198, 161, 91, 0.2)',
          paddingBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: selectedCategory === c.id ? '1px solid #C6A15B' : '1px solid rgba(255, 255, 255, 0.1)',
                backgroundColor: selectedCategory === c.id ? 'rgba(198, 161, 91, 0.15)' : 'transparent',
                color: selectedCategory === c.id ? '#E5C77A' : '#A6A097',
                fontSize: '0.8rem',
                fontWeight: selectedCategory === c.id ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: '260px' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#8A8275' }} />
          <input
            type="text"
            placeholder="Search service by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '7px 10px 7px 30px',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(198, 161, 91, 0.25)',
              borderRadius: '6px',
              color: '#F8F6F0',
              fontSize: '0.8rem',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>
      </div>

      {/* Services Table */}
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
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Service Name</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Discipline</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Duration</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Price</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Target</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Status</th>
                <th style={{ padding: '14px 16px', color: '#C6A15B', fontWeight: 600, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#A6A097' }}>
                    <Sparkles size={20} className="animate-spin" style={{ margin: '0 auto 8px', color: '#C6A15B' }} />
                    Loading official saloon service catalog...
                  </td>
                </tr>
              ) : filteredServices.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#8A8275' }}>
                    No services found in this discipline.
                  </td>
                </tr>
              ) : (
                filteredServices.map((s) => {
                  const isActive = s.is_active !== undefined ? s.is_active : s.isActive !== undefined ? s.isActive : true;
                  const duration = s.duration_minutes || s.durationMinutes || 45;

                  return (
                    <tr
                      key={s.id}
                      style={{
                        borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                        opacity: isActive ? 1 : 0.6,
                        transition: 'background-color 0.15s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: 600, color: '#F8F6F0' }}>
                          {s.name}
                          {(s.is_featured || s.isFeatured) && (
                            <span style={{ marginLeft: '8px', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'rgba(198, 161, 91, 0.25)', color: '#E5C77A', fontWeight: 700, textTransform: 'uppercase' }}>
                              Featured
                            </span>
                          )}
                        </div>
                        {s.description && (
                          <div style={{ fontSize: '0.74rem', color: '#8A8275', marginTop: '2px', maxWidth: '380px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {s.description}
                          </div>
                        )}
                      </td>

                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ color: '#C6A15B', fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 600 }}>
                          {s.category}
                        </span>
                      </td>

                      <td style={{ padding: '14px 16px', color: '#EAE5D9' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}>
                          <Clock size={13} style={{ color: '#8A8275' }} />
                          {duration} mins
                        </div>
                      </td>

                      <td style={{ padding: '14px 16px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4ADE80', fontSize: '0.98rem' }}>
                        {formatPrice(s.price)}
                      </td>

                      <td style={{ padding: '14px 16px', color: '#A6A097', textTransform: 'capitalize', fontSize: '0.78rem' }}>
                        {s.gender_target || s.genderTarget || 'unisex'}
                      </td>

                      <td style={{ padding: '14px 16px' }}>
                        <button
                          onClick={() => handleToggleStatus(s)}
                          title="Click to toggle service availability"
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            backgroundColor: isActive ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                            color: isActive ? '#4ADE80' : '#F87171',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                          }}
                        >
                          {isActive ? <CheckCircle size={12} /> : <XCircle size={12} />}
                          {isActive ? 'Active' : 'Disabled'}
                        </button>
                      </td>

                      <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '6px' }}>
                          <button
                            onClick={() => handleOpenEditModal(s)}
                            style={{
                              padding: '5px 10px',
                              backgroundColor: 'rgba(198, 161, 91, 0.15)',
                              border: '1px solid rgba(198, 161, 91, 0.3)',
                              borderRadius: '5px',
                              color: '#E5C77A',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '0.74rem',
                            }}
                          >
                            <Edit2 size={12} /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteService(s)}
                            title="Safely deactivate service"
                            style={{
                              padding: '5px 8px',
                              backgroundColor: 'rgba(239, 68, 68, 0.1)',
                              border: '1px solid rgba(239, 68, 68, 0.3)',
                              borderRadius: '5px',
                              color: '#F87171',
                              cursor: 'pointer',
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Service Modal */}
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
            onSubmit={handleSubmitService}
            style={{
              backgroundColor: '#121212',
              border: '1px solid rgba(198, 161, 91, 0.4)',
              borderRadius: '14px',
              padding: '28px',
              maxWidth: '540px',
              width: '100%',
              color: '#F8F6F0',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#F8F6F0', marginBottom: '4px' }}>
              {modalMode === 'add' ? 'Add New Saloon Service' : 'Edit Service Specifications'}
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#A6A097', marginBottom: '20px' }}>
              Service pricing and duration changes synchronize with booking appointments in real time.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Keratin Botanical Glaze"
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
                    <option value="Hair Studio">Hair Studio</option>
                    <option value="Skin Studio">Skin Studio</option>
                    <option value="Nail Studio">Nail Studio</option>
                    <option value="Makeup Studio">Makeup Studio</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                    Price in INR (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={50}
                    step={50}
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min={15}
                    step={5}
                    value={formData.durationMinutes}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: Number(e.target.value) })}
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

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                    Target Clientele
                  </label>
                  <select
                    value={formData.genderTarget}
                    onChange={(e) => setFormData({ ...formData, genderTarget: e.target.value })}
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
                    <option value="unisex">Unisex (All Clients)</option>
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', textTransform: 'uppercase', color: '#C6A15B', marginBottom: '5px', fontWeight: 600 }}>
                  Service Description
                </label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Artisanal experience details, treatment formulation..."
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

              <div style={{ display: 'flex', gap: '20px', marginTop: '6px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#EAE5D9', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    style={{ accentColor: '#C6A15B' }}
                  />
                  Featured Experience
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#EAE5D9', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    style={{ accentColor: '#C6A15B' }}
                  />
                  Available for Booking (Active)
                </label>
              </div>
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
                {submitting ? 'Saving Service...' : modalMode === 'add' ? 'Publish Service' : 'Update Service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
