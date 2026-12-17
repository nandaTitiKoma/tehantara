import React from 'react';
import { useSanity } from '../context/SanityContext';
import { urlFor } from '../lib/sanity';

export const Advantages = () => {
  const { data } = useSanity();
  const advantages = data?.advantages || [];
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'advantages');

  const badge = header?.badge || 'Nilai Tambah Kami';
  const title = header?.title || 'Mengapa Ratusan Pabrik Mempercayakan Otomasi Kepada Kami?';
  const description =
    header?.subtitle ||
    'Kami mengerti bahwa kegagalan satu komponen kecil pada lini produksi dapat mengakibatkan kerugian finansial puluhan juta per jam. Itulah alasan setiap solusi kami dirancang dengan prinsip nol-kompromi pada mutu dan keandalan.';
  const highlightTitle = header?.highlightTitle || 'Jaminan Keaslian & Kesiapan Servis Darurat';
  const highlightDesc =
    header?.highlightDescription ||
    'Setiap komponen terverifikasi nomor seri prinsipal dengan garansi tukar unit baru dan tim teknis siaga 24/7 di kawasan industri.';

  return (
    <section className="section section-alt" id="keunggulan">
      <div className="container">
        <div className="advantages-wrapper">
          <div className="advantages-lead anim-fade-up">
            <div className="section-badge">{badge}</div>
            <h2 className="section-title">{title}</h2>
            <p>{description}</p>
            <div className="advantages-lead-highlight">
              <h3>{highlightTitle}</h3>
              <p>{highlightDesc}</p>
            </div>
          </div>

          <div className="advantages-list">
            {advantages.map((item, idx) => {
              const iconUrl = item.icon ? urlFor(item.icon).url() : '';
              return (
                <div
                  className={`adv-item anim-fade-up anim-stagger-${idx + 1}`}
                  key={item._id || item.id || idx}
                >
                  <div className="adv-icon-wrap">
                    {iconUrl ? (
                      <img src={iconUrl} alt={item.icon?.alt || `Ikon ${item.title}`} width="24" height="24" />
                    ) : (
                      <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#00E5FF' }}>★</span>
                    )}
                  </div>
                  <div className="adv-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantages;
