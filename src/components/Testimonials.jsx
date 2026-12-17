import React from 'react';
import { useSanity } from '../context/SanityContext';
import { urlFor } from '../lib/sanity';

export const Testimonials = () => {
  const { data } = useSanity();
  const testimonials = data?.testimonials || [];
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'testimonials');

  const badge = header?.badge || 'Pengalaman Klien';
  const title = header?.title || 'Apa Kata Mitra Bisnis Kami';
  const subtitle =
    header?.subtitle ||
    'Kepercayaan dari para manajer operasional dan plant engineer adalah bukti komitmen kami terhadap mutu rekayasa dan layanan purna jual.';

  return (
    <section className="section testimonials-section" id="testimoni">
      <div className="container">
        <div className="section-header anim-fade-up">
          <div className="section-badge">{badge}</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, idx) => {
            const avatarUrl = t.avatar ? urlFor(t.avatar).url() : '';
            return (
              <article
                className={`testimonial-card anim-fade-up anim-stagger-${idx + 1}`}
                key={t._id || t.id || idx}
              >
                <svg className="quote-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="client-meta">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={t.name}
                      className="client-avatar-placeholder"
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <div className="client-avatar-placeholder">{t.initials || 'TH'}</div>
                  )}
                  <div className="client-info">
                    <h3 className="client-name">{t.name}</h3>
                    <span className="client-role">{t.role}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
