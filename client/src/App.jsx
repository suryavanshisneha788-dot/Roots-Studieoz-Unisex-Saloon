import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar.jsx';
import { Hero } from './components/hero/Hero.jsx';
import { AboutSection } from './components/about/AboutSection.jsx';
import { BeautyCategories } from './components/services/BeautyCategories.jsx';
import { VirtualStudioSection } from './components/virtualStudio/VirtualStudioSection.jsx';
import { GallerySection } from './components/gallery/GallerySection.jsx';
import { BookingWizard } from './components/booking/BookingWizard.jsx';
import { Footer } from './components/common/Footer.jsx';
import { CinematicGoldDivider } from './components/common/CinematicGoldDivider.jsx';
import { CustomerPortalModal } from './components/dashboard/CustomerPortalModal.jsx';
import { AdminPortalModal } from './components/admin/AdminPortalModal.jsx';
import { useGlobalScrollReveal } from './hooks/useGlobalScrollReveal.js';

export default function App() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Initialize luxury 3D scroll-reveal animations across all sections
  useGlobalScrollReveal();

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  return (
    <div style={{ backgroundColor: '#080808', minHeight: '100vh', width: '100%' }}>
      <Navbar onOpenDashboard={() => setIsDashboardOpen(true)} />
      <main>
        <Hero />
        <CinematicGoldDivider />
        <AboutSection />
        <CinematicGoldDivider />
        <BeautyCategories />
        <CinematicGoldDivider />
        <VirtualStudioSection />
        <CinematicGoldDivider />
        <GallerySection />
        <CinematicGoldDivider />
        <BookingWizard />
      </main>
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Step 11: Customer Dashboard & Appointment Management Portal */}
      <CustomerPortalModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />

      {/* Step 12: Admin Dashboard & Salon Operations Management System */}
      <AdminPortalModal
        isOpen={isAdminOpen}
        onClose={() => {
          setIsAdminOpen(false);
          if (window.location.hash === '#admin') {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
      />
    </div>
  );
}
