import React from 'react';
import { MapPin, Sparkles, Phone } from 'lucide-react';

export const Footer = ({ onOpenAdmin }) => {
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

  const handleLinkClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      style={{
        backgroundColor: '#050505',
        borderTop: '1px solid rgba(198, 161, 91, 0.2)',
        padding: '70px 0 40px',
        position: 'relative',
      }}
    >
      <div className="container-luxury reveal-fade-up">
        <div
          className="footer-content-wrap"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
            marginBottom: '48px',
          }}
        >
          {/* Logo Crest */}
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid #C6A15B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(198, 161, 91, 0.15), rgba(8, 8, 8, 0.95))',
              color: '#C6A15B',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.4rem',
            }}
          >
            R
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                letterSpacing: '0.18em',
                color: '#F8F6F0',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              ROOTS <span style={{ color: '#C6A15B' }}>STUDIEOZ</span>
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                letterSpacing: '0.3em',
                color: '#A6A097',
                textTransform: 'uppercase',
                marginTop: '6px',
              }}
            >
              UNISEX SALOON & BEAUTY STUDIO
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="https://maps.google.com/?q=Phaltan+Maharashtra+India"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#C6A15B',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                letterSpacing: '0.15em',
                textDecoration: 'none',
              }}
            >
              <MapPin size={16} />
              <span>PHALTAN, MAHARASHTRA, INDIA</span>
            </a>
          </div>

          {/* Quick Nav Links */}
          <div
            className="footer-nav-links"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '24px',
              marginTop: '12px',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                style={{
                  color: '#A6A097',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C6A15B')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A6A097')}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Legal / Copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            paddingTop: '30px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            color: '#6e6961',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.74rem',
            letterSpacing: '0.08em',
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} ROOTS STUDIEOZ. ALL RIGHTS RESERVED.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span>UNISEX SALOON & BEAUTY STUDIO &bull; PHALTAN, MAHARASHTRA</span>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8A8275',
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: 0,
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C6A15B')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8A8275')}
              >
                &bull; Atelier Console
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
