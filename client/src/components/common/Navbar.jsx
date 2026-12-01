import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, MapPin, ChevronRight, User } from 'lucide-react';

export const Navbar = ({ onOpenDashboard }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Hair', href: '#hair' },
    { name: 'Skin', href: '#skin' },
    { name: 'Nails', href: '#nails' },
    { name: 'Makeup', href: '#makeup' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (name, href) => {
    setActiveLink(name);
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'all 0.4s ease',
          backgroundColor: isScrolled ? 'rgba(8, 8, 8, 0.92)' : 'rgba(8, 8, 8, 0.5)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: isScrolled ? '1px solid rgba(198, 161, 91, 0.22)' : '1px solid rgba(198, 161, 91, 0.08)',
          boxShadow: isScrolled ? '0 10px 30px rgba(0, 0, 0, 0.8)' : 'none',
        }}
      >
        <div
          className="container-luxury"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: isScrolled ? '74px' : '90px',
            transition: 'height 0.4s ease',
          }}
        >
          {/* Brand Logo & Studio Emblem */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('Home', '#home');
            }}
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px solid #C6A15B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(198, 161, 91, 0.15), rgba(8, 8, 8, 0.9))',
                boxShadow: '0 0 15px rgba(198, 161, 91, 0.25)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#C6A15B',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  letterSpacing: '1px',
                }}
              >
                R
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                className="navbar-brand-text"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(0.95rem, 3.8vw, 1.2rem)',
                  letterSpacing: '0.18em',
                  fontWeight: 700,
                  color: '#F8F6F0',
                  lineHeight: 1.1,
                }}
              >
                ROOTS <span style={{ color: '#C6A15B' }}>STUDIEOZ</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '28px',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.name, link.href);
                  }}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: isActive ? '#C6A15B' : '#EAE5D9',
                    textDecoration: 'none',
                    fontWeight: isActive ? 600 : 400,
                    position: 'relative',
                    padding: '8px 2px',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {link.name}
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: '50%',
                      transform: isActive ? 'translateX(-50%) scaleX(1)' : 'translateX(-50%) scaleX(0)',
                      width: '100%',
                      height: '2px',
                      backgroundColor: '#C6A15B',
                      transition: 'transform 0.3s ease',
                      transformOrigin: 'center',
                    }}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA Button */}
          <div
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '12px',
            }}
            className="desktop-nav desktop-cta-container"
          >
            {onOpenDashboard && (
              <button
                type="button"
                onClick={onOpenDashboard}
                className="btn-outline-gold"
                style={{ padding: '9px 16px', fontSize: '0.74rem' }}
              >
                <User size={13} />
                <span>CLIENT LOUNGE</span>
              </button>
            )}

            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector('#book');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-gold"
              style={{ padding: '10px 22px', fontSize: '0.78rem' }}
            >
              <Sparkles size={14} />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile Header Quick Actions */}
          <div className="mobile-header-actions" style={{ display: 'none', alignItems: 'center', gap: '8px' }}>
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('Book Appointment', '#book');
              }}
              className="btn-gold mobile-quick-book-btn"
            >
              <Sparkles size={13} />
              <span>Book</span>
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              className="mobile-toggle"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className="mobile-drawer-menu"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 49,
          backgroundColor: '#080808',
          display: isMobileMenuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '110px 32px 40px',
          overflowY: 'auto',
          borderLeft: '1px solid rgba(198, 161, 91, 0.2)',
          transition: 'opacity 0.4s ease',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              color: '#C6A15B',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            NAVIGATION MENU
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.name, link.href);
              }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.4rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: activeLink === link.name ? '#C6A15B' : '#F8F6F0',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '12px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <span>{link.name}</span>
              <ChevronRight size={18} color="#C6A15B" />
            </a>
          ))}
        </div>

        <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#A6A097',
              fontSize: '0.85rem',
            }}
          >
            <MapPin size={16} color="#C6A15B" />
            <span>Phaltan, Maharashtra, India</span>
          </div>

          {onOpenDashboard && (
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenDashboard();
              }}
              className="btn-outline-gold"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <User size={15} />
              <span>CLIENT LOUNGE &bull; MY DASHBOARD</span>
            </button>
          )}

          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('Book Appointment', '#book');
            }}
            className="btn-gold"
            style={{ width: '100%', textAlign: 'center' }}
          >
            <Sparkles size={16} />
            <span>Book Appointment</span>
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle,
          .mobile-header-actions {
            display: none !important;
          }
        }
        @media (max-width: 991px) {
          .mobile-header-actions {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
};
