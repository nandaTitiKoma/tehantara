import React, { useState, useEffect, useCallback } from 'react';
import { useSanity } from '../context/SanityContext';
import { urlFor } from '../lib/sanity';

const NAV_ITEMS = [
  { label: 'Beranda', href: '#beranda', id: 'beranda' },
  { label: 'Tentang Kami', href: '#tentang', id: 'tentang' },
  { label: 'Layanan', href: '#layanan', id: 'layanan' },
  { label: 'Produk', href: '#produk', id: 'produk' },
  { label: 'Industri', href: '#industri', id: 'industri' },
  { label: 'Partner Kami', href: '#partner', id: 'partner' },
  { label: 'Kontak', href: '#kontak', id: 'kontak' },
];

export const Header = ({ isDetailPage = false }) => {
  const { data } = useSanity();
  const company = data?.companyProfile;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  const updateActiveSection = useCallback(() => {
    if (isDetailPage) {
      setActiveSection('produk');
      return;
    }

    const scrollY = window.scrollY || window.pageYOffset;
    setIsScrolled(scrollY > 40);

    // Highlight last section when scrolled to the bottom of the page
    const docHeight = document.documentElement.scrollHeight;
    if (window.innerHeight + scrollY >= docHeight - 40) {
      if (document.getElementById('kontak')) {
        setActiveSection('kontak');
        return;
      }
    }

    // Find the latest nav section whose top has passed the header threshold
    const headerOffset = 130;
    let currentId = 'beranda';

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= headerOffset) {
        currentId = item.id;
      }
    }

    setActiveSection(currentId);
  }, [isDetailPage]);

  useEffect(() => {
    let rafId = null;
    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActiveSection();
      });
    };

    // Sync immediately and after landing sections mount/settle
    updateActiveSection();
    const settleTimer = window.setTimeout(updateActiveSection, 140);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('hashchange', onScrollOrResize);

    return () => {
      window.clearTimeout(settleTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('hashchange', onScrollOrResize);
    };
  }, [updateActiveSection, data]);

  const toggleMobileMenu = () => {
    setIsMobileOpen((prev) => !prev);
    document.body.style.overflow = !isMobileOpen ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
    document.body.style.overflow = '';
  };

  const handleNavClick = (id) => {
    setActiveSection(id);
    closeMobileMenu();
  };

  const logoSrc = company?.logo ? urlFor(company.logo).url() : '';
  const companyName = company?.name || 'PT Teknologi Handal Nusantara';

  return (
    <>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container navbar-inner">
          {/* Logo Perusahaan */}
          <a
            href="#beranda"
            className="brand-logo"
            aria-label={`Beranda ${companyName}`}
            onClick={() => handleNavClick('beranda')}
          >
            {logoSrc && (
              <img
                src={logoSrc}
                alt={company?.logo?.alt || `Logo ${companyName}`}
                className="brand-logo-img"
                width="44"
                height="44"
              />
            )}
            <div className="brand-logo-text">
              <span className="brand-main">TEKNOLOGI HANDAL</span>
              <span className="brand-sub">NUSANTARA</span>
            </div>
          </a>

          {/* Menu Navigasi Desktop & Mobile Drawer */}
          <nav
            className={`nav-links ${isMobileOpen ? 'open' : ''}`}
            id="navLinks"
            aria-label="Navigasi Utama"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link ${(isDetailPage ? item.id === 'produk' : activeSection === item.id) ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}

            {/* CTA di dalam Drawer Mobile */}
            <div className="mobile-drawer-cta">
              <a
                href="#kontak"
                className="btn btn-primary btn-block"
                onClick={() => handleNavClick('kontak')}
              >
                Hubungi Kami
              </a>
            </div>
          </nav>

          {/* Tombol CTA Header Desktop */}
          <div className="header-cta">
            <a
              href="#kontak"
              className="btn btn-primary btn-sm"
              onClick={() => handleNavClick('kontak')}
            >
              Hubungi Kami
            </a>
          </div>

          {/* Hamburger Mobile Toggle */}
          <button
            className={`menu-toggle ${isMobileOpen ? 'open' : ''}`}
            id="menuToggle"
            aria-label={isMobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMobileOpen}
            onClick={toggleMobileMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop Overlay */}
      <div
        className={`drawer-backdrop ${isMobileOpen ? 'active' : ''}`}
        id="drawerBackdrop"
        onClick={closeMobileMenu}
      />
    </>
  );
};

export default Header;
