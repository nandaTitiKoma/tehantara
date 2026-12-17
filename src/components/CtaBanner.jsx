import React from 'react';
import { useSanity } from '../context/SanityContext';
import { getWhatsAppLink } from '../lib/sanity';

export const CtaBanner = () => {
  const { data } = useSanity();
  const cta = data?.ctaBanner;
  const company = data?.companyProfile;

  const badge = cta?.badge || 'Mulai Konsultasi Anda';
  const title = cta?.title || 'Siap Mengotomasi & Melejitkan Efisiensi Bisnis Anda?';
  const description =
    cta?.description ||
    'Diskusikan kebutuhan otomasi, retrofit mesin, atau pengadaan komponen pabrik Anda bersama tim engineer ahli kami hari ini. Dapatkan asesmen teknis dan estimasi penawaran tanpa dipungut biaya.';
  const primaryCtaText = cta?.primaryCtaText || 'Konsultasikan Kebutuhan Anda Sekarang';
  const primaryCtaLink = cta?.primaryCtaLink || '#kontak';
  const whatsappCtaText = cta?.whatsappCtaText || 'Chat WhatsApp Cepat';
  const whatsappMsg =
    cta?.whatsappMessage ||
    `Halo ${company?.name || 'PT Teknologi Handal Nusantara'}, saya ingin meminta konsultasi gratis terkait sistem otomasi pabrik.`;
  const waUrl = getWhatsAppLink(company?.whatsappNumber, whatsappMsg);

  return (
    <section className="section" style={{ paddingTop: '20px' }}>
      <div className="container">
        <div className="cta-banner-wrapper anim-fade-up">
          <div className="cta-banner-content">
            <div className="section-badge" style={{ marginBottom: '20px' }}>
              {badge}
            </div>
            <h2 className="cta-banner-title">{title}</h2>
            <p className="cta-banner-desc">{description}</p>
            <div className="cta-banner-actions">
              <a href={primaryCtaLink} className="btn btn-primary">
                <span>{primaryCtaText}</span>
                <span className="btn-icon-right">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </a>
              <a
                href={waUrl}
                className="btn btn-outline-white btn-wa-direct"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>{whatsappCtaText}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
