import React from 'react';
import { useSanity } from '../context/SanityContext';
import { getCompanyProfileInfo, urlFor } from '../lib/sanity';

export const Footer = () => {
  const { data } = useSanity();
  const company = data?.companyProfile;
  const profileInfo = getCompanyProfileInfo(company);

  const logoUrl = company?.logo ? urlFor(company.logo)?.url() : null;
  const companyName = company?.name || 'PT Teknologi Handal Nusantara';
  const footerBio = company?.footerBio || 'Penyedia solusi otomasi industri, rekayasa sistem kendali PLC-SCADA, perakitan panel kontrol, dan distribusi perangkat otomasi terkemuka bergaransi resmi di Indonesia.';
  const socials = company?.socials || {};
  const linkedin = socials.linkedin || 'https://linkedin.com';
  const instagram = socials.instagram || 'https://instagram.com';
  const facebook = socials.facebook || 'https://facebook.com';
  const address = company?.address || 'Kawasan Industri Jababeka, Cikarang, Bekasi, Jawa Barat, Indonesia 17530';
  const phoneDisplay = company?.phoneDisplay || '+62 822-9424-2174';
  const phoneRaw = company?.phoneRaw || '+6282294242174';
  const email = company?.email || 'purchase1.thn@gmail.com';
  const copyrightYear = company?.copyrightYear || new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Kolom Brand & Bio */}
          <div className="footer-col footer-col-brand">
            <a
              href="#beranda"
              className="brand-logo footer-brand-logo"
              aria-label={`Beranda ${companyName}`}
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`Logo ${companyName}`}
                  className="brand-logo-img"
                  width="44"
                  height="44"
                />
              ) : null}
              <div className="brand-logo-text">
                <span className="brand-main">TEKNOLOGI HANDAL</span>
                <span className="brand-sub">NUSANTARA</span>
              </div>
            </a>
            <p className="footer-desc">
              {footerBio}
            </p>
            <div className="footer-social-links">
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label={`LinkedIn ${companyName}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label={`Instagram ${companyName}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label={`Facebook ${companyName}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Kolom Tautan Cepat */}
          <div className="footer-col">
            <h4>Tautan Cepat</h4>
            <ul className="footer-nav-list">
              <li><a href="#beranda">Beranda</a></li>
              <li><a href="#tentang">Tentang Kami</a></li>
              <li><a href="#layanan">Layanan Rekayasa</a></li>
              <li><a href="#produk">Katalog Produk</a></li>
              <li><a href="#partner">Partner Kami</a></li>
              <li>
                <a
                  href={profileInfo.downloadUrl}
                  download={profileInfo.fileName}
                  className="footer-profile-link"
                >
                  <span>{profileInfo.buttonText} (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom Kategori Layanan */}
          <div className="footer-col">
            <h4>Solusi Kami</h4>
            <ul className="footer-nav-list">
              <li><a href="#layanan">Pemrograman PLC &amp; HMI</a></li>
              <li><a href="#layanan">Integrasi Sistem SCADA</a></li>
              <li><a href="#layanan">Fabrikasi Panel Kontrol</a></li>
              <li><a href="#layanan">Retrofit &amp; Modernisasi Mesin</a></li>
              <li><a href="#produk">Distribusi Instrumen &amp; Komponen</a></li>
              <li><a href="#layanan">Maintenance &amp; On-site Repair</a></li>
            </ul>
          </div>

          {/* Kolom Kontak Ringkas */}
          <div className="footer-col">
            <h4>Kontak Kami</h4>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{address}</span>
            </div>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <a href={`tel:${phoneRaw}`}>{phoneDisplay}</a>
            </div>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta Bawah */}
        <div className="footer-bottom">
          <p>
            &copy; <span>{copyrightYear}</span>{' '}
            <strong>{companyName}</strong>. Hak cipta dilindungi undang-undang.
          </p>
          <div className="footer-bottom-links">
            <a href="#beranda">Kebijakan Privasi</a>
            <a href="#beranda">Syarat &amp; Ketentuan</a>
            <a href="#kontak">Peta Situs</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
