import React from 'react';
import { useSanity } from '../context/SanityContext';
import { getCompanyProfileInfo, urlFor } from '../lib/sanity';

const defaultValues = [
  {
    title: 'Integritas',
    description: 'Menjunjung tinggi kejujuran spesifikasi, transparansi biaya, dan kepatuhan standar keselamatan kerja.',
  },
  {
    title: 'Kualitas',
    description: 'Menjamin hanya produk orisinal terbaik dan pengerjaan rekayasa dengan pengujian mutu yang ketat.',
  },
  {
    title: 'Inovasi',
    description: 'Terus beradaptasi dengan teknologi otomasi termutakhir, integrasi IoT industri, dan efisiensi energi.',
  },
  {
    title: 'Layanan Purna Jual',
    description: 'Pendampingan teknis jangka panjang, ketersediaan suku cadang, dan garansi penanganan darurat on-site.',
  },
];

export const About = () => {
  const { data } = useSanity();
  const about = data?.about;
  const profileInfo = getCompanyProfileInfo(data?.companyProfile);

  const badge = about?.badge || 'Profil Perusahaan';
  const title = about?.title || 'Mewujudkan Efisiensi dan Akurasi Maksimal Melalui Otomasi Cerdas';
  const aboutImgUrl = about?.image ? urlFor(about.image).url() : '';
  const aboutImgAlt = about?.image?.alt || 'Diagram Rekayasa Sistem Otomasi Industri';

  const paragraphs =
    about?.paragraphs && about.paragraphs.length > 0
      ? about.paragraphs
      : [
          'PT Teknologi Handal Nusantara memulai usaha sejak tahun 2013 dengan pengalaman lebih dari enam tahun di bidang sistem instrumentasi elektrikal untuk pabrik kelapa sawit (palm oil mills).',
          'Kami menyediakan produk, layanan, serta solusi yang komprehensif, kompetitif, dan berkualitas tinggi. Dari wajah lama CV. AR INSTRUMENT, kini kami hadir dengan wajah baru sebagai PT Teknologi Handal Nusantara.',
        ];

  const visionTitle = about?.visionTitle || 'Visi Kami';
  const visionText =
    about?.visionText ||
    'Menjadi perusahaan yang memajukan dunia industri, khususnya kelapa sawit Indonesia beserta produk turunannya, sehingga industri kelapa sawit Indonesia menjadi trendsetter di dunia.';
  const missionTitle = about?.missionTitle || 'Misi Kami';
  const missionPoints =
    about?.missionPoints && about.missionPoints.length > 0
      ? about.missionPoints
      : [
          'Menyediakan produk, layanan, serta solusi sistem instrumentasi elektrikal dan otomasi industri yang komprehensif, kompetitif, dan berkualitas tinggi.',
          'Memajukan dunia industri, khususnya industri kelapa sawit Indonesia dan produk turunannya, agar menjadi trendsetter di dunia.',
        ];

  const coreValues = about?.coreValues && about.coreValues.length > 0 ? about.coreValues : defaultValues;
  const valuesTitle = about?.valuesTitle || 'Nilai-Nilai Utama Perusahaan';

  return (
    <section className="section" id="tentang">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual anim-fade-up">
            {aboutImgUrl && (
              <img
                src={aboutImgUrl}
                alt={aboutImgAlt}
                width="540"
                height="420"
              />
            )}
          </div>

          <div className="about-text anim-fade-up anim-stagger-1">
            <div className="section-badge">{badge}</div>
            <h2 className="section-title">{title}</h2>
            {paragraphs.map((p, idx) => (
              <p className="about-description" key={idx}>
                {p}
              </p>
            ))}

            {/* Visi & Misi Cards */}
            <div className="vision-mission-grid">
              <div className="vm-card vision anim-fade-up anim-stagger-2">
                <span className="vm-badge">Visi Perusahaan</span>
                <h3>{visionTitle}</h3>
                <p>{visionText}</p>
              </div>

              <div className="vm-card mission anim-fade-up anim-stagger-3">
                <span className="vm-badge">Misi Perusahaan</span>
                <h3>{missionTitle}</h3>
                <ul>
                  {missionPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Banner Unduhan Company Profile */}
        <div className="company-profile-banner anim-fade-up">
          <div className="cp-banner-info">
            <div className="cp-file-icon" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <span className="cp-file-ext">PDF</span>
            </div>
            <div className="cp-banner-copy">
              <div className="cp-banner-meta">
                <span className="cp-meta-pill">Dokumen Resmi Perusahaan</span>
                <span className="cp-meta-size">PDF &bull; {profileInfo.fileSizeLabel}</span>
              </div>
              <h3 className="cp-banner-title">{profileInfo.title}</h3>
              <p className="cp-banner-desc">{profileInfo.subtitle}</p>
            </div>
          </div>

          <div className="cp-banner-actions">
            <a
              href={profileInfo.downloadUrl}
              download={profileInfo.fileName}
              className="btn btn-download-profile"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cp-dl-arrow"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{profileInfo.buttonText}</span>
            </a>
            <a
              href={profileInfo.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white cp-preview-btn"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>Lihat PDF</span>
            </a>
          </div>
        </div>

        {/* Nilai Utama Perusahaan */}
        <div className="values-strip anim-fade-up">
          <h3 className="values-title">{valuesTitle}</h3>
          <div className="values-grid">
            {coreValues.map((val, idx) => {
              const iconUrl = val.icon ? urlFor(val.icon).url() : '';
              return (
                <div className={`value-card anim-fade-up anim-stagger-${idx + 1}`} key={val.title || idx}>
                  <div className="value-icon-box">
                    {iconUrl ? (
                      <img src={iconUrl} alt={val.icon?.alt || `Ikon ${val.title}`} width="28" height="28" />
                    ) : (
                      <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#00E5FF' }}>✓</span>
                    )}
                  </div>
                  <h4>{val.title}</h4>
                  <p>{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
