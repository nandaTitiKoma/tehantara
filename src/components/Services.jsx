import React from 'react';
import { useSanity } from '../context/SanityContext';
import { urlFor } from '../lib/sanity';

export const Services = () => {
  const { data } = useSanity();
  const services = data?.services || [];
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'services');

  const badge = header?.badge || 'Solusi Rekayasa';
  const title = header?.title || 'Layanan Otomasi Komprehensif';
  const subtitle =
    header?.subtitle ||
    'Didukung oleh certified automation engineers, kami siap menangani seluruh siklus sistem kontrol pabrik Anda mulai dari perancangan hingga perawatan berkala.';

  return (
    <section className="section section-alt" id="layanan">
      <div className="container">
        <div className="section-header anim-fade-up">
          <div className="section-badge">{badge}</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => {
            const iconUrl = service.icon ? urlFor(service.icon).url() : '';
            return (
              <article
                className={`service-card anim-fade-up anim-stagger-${(idx % 3) + 1}`}
                key={service._id || service.id || idx}
              >
                <div className="service-card-header">
                  <div className="service-icon-box">
                    {iconUrl ? (
                      <img
                        src={iconUrl}
                        alt={service.icon?.alt || `Ikon ${service.title}`}
                        width="30"
                        height="30"
                      />
                    ) : (
                      <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#00E5FF' }}>⚡</span>
                    )}
                  </div>
                  <span className="service-number">{service.orderNumber || `0${idx + 1}`}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.features && service.features.length > 0 && (
                  <ul className="service-features">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                <a href="#kontak" className="service-link">
                  <span>Konsultasikan Proyek</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
