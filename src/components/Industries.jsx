import React from 'react';
import { useSanity } from '../context/SanityContext';
import { urlFor } from '../lib/sanity';

const DEFAULT_STATIONS = [
  {
    tag: 'Stasiun Rebusan',
    title: 'Sterilizer Control System',
    description:
      'Otomasi siklus perebusan TBS (triple-peak), kontrol aktuator katup uap & exhaust berbasis PLC/HMI, pemantauan tekanan dan suhu real-time, serta sistem interlock keamanan operasi.',
  },
  {
    tag: 'Uap & Utilitas',
    title: 'Boiler Uap & Deaerator Control',
    description:
      'Pengaturan level air drum boiler otomatis, kontrol pembakaran dan tekanan uap stabil, pengawasan suhu deaerator, serta proteksi alarm dan mekanisme switch level air.',
  },
  {
    tag: 'Distribusi Uap',
    title: 'BPV (Back Pressure Vessel) Control System',
    description:
      'Kontrol tekanan uap balik dari turbin menuju stasiun proses secara presisi menggunakan diaphragm actuator, control valve, dan electro-pneumatic positioner 4–20 mA.',
  },
  {
    tag: 'Energi Terbarukan',
    title: 'Biogas & Pengolahan Limbah (POME)',
    description:
      'Panel kontrol terintegrasi PLC & HMI Touchscreen untuk stasiun biogas pabrik kelapa sawit, pemantauan tekanan/aliran gas, serta kontrol pompa dan blower otomatis.',
  },
  {
    tag: 'Ekstraksi CPO',
    title: 'Screw Press, Digester & Stasiun Proses',
    description:
      'Pengawasan suhu digester dengan kontroler PID presisi, kontrol tekanan dan beban motor screw press, serta integrasi sensor dan pengkabelan instrumen di area proses.',
  },
  {
    tag: 'Kelistrikan & Tangki',
    title: 'Panel MSB, MCC, Capacitor Bank & Tangki CPO',
    description:
      'Fabrikasi panel MSB, MCC, capacitor bank, panel kontrol instrumen & SCADA, instalasi kabel low voltage dan instrumen, hingga pemantauan suhu dan level tangki timbun CPO.',
  },
];

const SCOPE_PILLS = [
  'Sterilizer & Boiler',
  'BPV & Deaerator',
  'Biogas & POME',
  'Screw Press & Digester',
  'Panel MSB, MCC & SCADA',
  'Kabel LV & Instrumen',
];

export const Industries = () => {
  const { data } = useSanity();
  const palm = data?.industries?.[0];
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'industries');

  const badge = header?.badge || 'Spesialisasi Industri';
  const title = header?.title || 'Fokus Industri Perkebunan & Pabrik Kelapa Sawit';
  const subtitle =
    header?.subtitle ||
    'Solusi instrumentasi, kelistrikan, dan sistem kontrol otomatis yang dirancang khusus untuk keandalan operasional Pabrik Kelapa Sawit (PKS).';

  const palmTitle = palm?.title || 'Perkebunan & Pabrik Kelapa Sawit (PKS)';
  const palmDesc =
    palm?.description ||
    'Berpengalaman sejak 2013 di bidang sistem instrumentasi dan kelistrikan pabrik kelapa sawit. Kami menghadirkan solusi terpadu mulai dari penyediaan komponen original, fabrikasi panel distribusi hingga perawatan sistem kontrol stasiun kritis PKS.';
  const iconUrl = palm?.icon ? urlFor(palm.icon).url() : '';
  const stations =
    Array.isArray(palm?.stations) && palm.stations.length > 0
      ? palm.stations
      : DEFAULT_STATIONS;

  return (
    <section className="section" id="industri">
      <div className="container">
        <div className="section-header anim-fade-up">
          <div className="section-badge">{badge}</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="palm-spotlight-card anim-fade-up">
          <div className="palm-spotlight-main">
            <div className="palm-spotlight-head">
              <div className="palm-icon-badge" aria-hidden="true">
                {iconUrl ? (
                  <img
                    src={iconUrl}
                    alt={palm?.icon?.alt || `Ikon ${palmTitle}`}
                    width="30"
                    height="30"
                  />
                ) : (
                  <span>PKS</span>
                )}
              </div>
              <div>
                <span className="palm-spotlight-eyebrow">Palm Oil Mill Specialist</span>
                <h3 className="palm-spotlight-title">{palmTitle}</h3>
              </div>
            </div>
            <p className="palm-spotlight-desc">{palmDesc}</p>
          </div>

          <div className="palm-spotlight-aside">
            <span className="palm-scope-label">Cakupan Sistem &amp; Instalasi PKS</span>
            <div className="palm-scope-pills">
              {SCOPE_PILLS.map((pill) => (
                <span key={pill} className="palm-scope-pill">
                  {pill}
                </span>
              ))}
            </div>
            <a href="#kontak" className="btn btn-primary btn-sm palm-spotlight-cta">
              Konsultasikan Kebutuhan PKS
            </a>
          </div>
        </div>

        <div className="palm-stations-grid">
          {stations.map((station, idx) => (
            <article
              key={station._key || station.title || idx}
              className={`palm-station-card anim-fade-up anim-stagger-${(idx % 3) + 1}`}
            >
              <div className="palm-station-top">
                <span className="palm-station-tag">{station.tag || 'Stasiun PKS'}</span>
                <span className="palm-station-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h4 className="palm-station-title">{station.title}</h4>
              <p className="palm-station-desc">{station.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
