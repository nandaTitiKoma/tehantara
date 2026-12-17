import React from 'react';
import { useSanity } from '../context/SanityContext';
import { urlFor } from '../lib/sanity';

export const Partners = () => {
  const { data } = useSanity();
  const partners = data?.partners || [];
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'partners');

  const badge = header?.badge || 'Jaringan Kemitraan';
  const title = header?.title || 'Partner Kami';
  const subtitle =
    header?.subtitle ||
    'Dipercaya oleh berbagai perusahaan industri kelapa sawit, manufaktur, dan rekayasa teknik di Indonesia.';

  // Duplicate list once so CSS translateX(-50%) loops seamlessly
  const marqueeItems = partners.length > 0 ? [...partners, ...partners] : [];

  return (
    <section className="section section-alt" id="partner">
      <div className="container">
        <div className="section-header anim-fade-up">
          <div className="section-badge">{badge}</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        {partners.length > 0 && (
          <div className="partners-marquee anim-fade-up" aria-label="Daftar logo partner">
            <div className="partners-marquee-track">
              {marqueeItems.map((partner, idx) => {
                const logoUrl = partner.logo ? urlFor(partner.logo).url() : '';
                return (
                  <div
                    key={`${partner._id || partner.name}-${idx}`}
                    className="partner-logo-item"
                    title={partner.name}
                  >
                    <div className="partner-logo-box">
                      {logoUrl && (
                        <img
                          src={logoUrl}
                          alt={partner.logo?.alt || `Logo ${partner.name}`}
                        />
                      )}
                    </div>
                    <span className="partner-logo-name">{partner.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Partners;
