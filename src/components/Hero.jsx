import React from 'react';
import { useSanity } from '../context/SanityContext';
import { getCompanyProfileInfo, urlFor } from '../lib/sanity';
import { StatsCounter } from './StatsCounter';

export const Hero = () => {
  const { data } = useSanity();
  const hero = data?.hero;
  const profileInfo = getCompanyProfileInfo(data?.companyProfile);

  const badge = hero?.badge || 'Mitra Otomasi Industri Terpercaya di Indonesia';
  const headline = hero?.headline || 'Solusi Otomasi Industri yang Andal untuk Bisnis Anda';
  const highlightWord = hero?.highlightWord || 'Otomasi Industri';
  const subhead =
    hero?.subhead ||
    'Pusat penjualan komponen dan alat otomasi berkualitas original, didukung jasa rekayasa sistem kontrol, pemrograman PLC-SCADA, dan perakitan panel listrik berstandar internasional.';
  const primaryCtaText = hero?.primaryCtaText || 'Konsultasi Gratis';
  const primaryCtaLink = hero?.primaryCtaLink || '#kontak';
  const secondaryCtaText = hero?.secondaryCtaText || 'Lihat Layanan';
  const secondaryCtaLink = hero?.secondaryCtaLink || '#layanan';
  const heroImgUrl = hero?.image ? urlFor(hero.image).url() : '';
  const heroImgAlt = hero?.image?.alt || 'Ilustrasi Sistem Kontrol Otomasi Industri';

  // Render headline with highlighted phrase if present
  const renderHeadline = () => {
    if (highlightWord && headline.includes(highlightWord)) {
      const parts = headline.split(highlightWord);
      return (
        <>
          {parts[0]}
          <span className="highlight">{highlightWord}</span>
          {parts[1]}
        </>
      );
    }
    return headline;
  };

  return (
    <section className="hero-section" id="beranda" data-enter>
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="section-badge">
              <span className="badge-dot"></span>
              {badge}
            </div>
            <h1 className="hero-headline">{renderHeadline()}</h1>
            <p className="hero-subhead">{subhead}</p>
            <div className="hero-actions">
              <a href={primaryCtaLink} className="btn btn-primary">
                <span>{primaryCtaText}</span>
                <span className="btn-icon-right">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </a>
              <a href={secondaryCtaLink} className="btn btn-outline">
                {secondaryCtaText}
              </a>
            </div>

            <div className="hero-profile-download">
              <a
                href={profileInfo.downloadUrl}
                download={profileInfo.fileName}
                className="hero-download-btn"
                aria-label={`${profileInfo.buttonText} (${profileInfo.fileSizeLabel}, PDF)`}
              >
                <span className="hero-download-badge">PDF</span>
                <span className="hero-download-text">
                  <strong>{profileInfo.buttonText}</strong>
                  <small>{profileInfo.fileSizeLabel} &bull; Profil &amp; Katalog Resmi</small>
                </span>
                <span className="hero-download-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            {heroImgUrl && (
              <img
                src={heroImgUrl}
                alt={heroImgAlt}
                width="540"
                height="400"
              />
            )}
          </div>
        </div>

        {/* Industrial Metrics Strip */}
        <StatsCounter stats={hero?.stats} />
      </div>
    </section>
  );
};

export default Hero;
