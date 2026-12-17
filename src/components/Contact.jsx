import React, { useState } from 'react';
import { useSanity } from '../context/SanityContext';
import { getWhatsAppLink } from '../lib/sanity';

export const Contact = () => {
  const { data } = useSanity();
  const company = data?.companyProfile;
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'contact');

  const badge = header?.badge || 'Hubungi Kami';
  const title = header?.title || 'Mari Terhubung dengan Tim Engineer Kami';
  const subtitle =
    header?.subtitle ||
    'Kirimkan pertanyaan, permintaan penawaran resmi, atau ajukan jadwal survei fasilitas produksi pabrik Anda melalui formulir di bawah ini.';

  const companyName = company?.name || 'PT Teknologi Handal Nusantara';
  const address =
    company?.address ||
    'Jl. Bengawan Ujung No. 353A, Dusun 3 Medan Krio, Kec. Sunggal, Kab. Deli Serdang, Sumatera Utara 20352';
  const phoneDisplay = company?.phoneDisplay || '+62 822-9424-2174';
  const phoneRaw = company?.phoneRaw || '+6282294242174';
  const email = company?.email || 'purchase1.thn@gmail.com';
  const salesEmail = company?.salesEmail || company?.email || 'purchase1.thn@gmail.com';
  const workingHours = company?.workingHours || 'Senin - Jumat: 08.00 - 17.00 WIB';
  const emergencySupport = company?.emergencySupport || 'Dukungan Teknis On-Site Darurat 24/7';
  const mapsUrl =
    company?.mapsUrl ||
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.042991603387!2d98.59272297497306!3d3.5775935963965573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30312f9b1138ed0f%3A0x360856d10932ce1c!2sCV.%20AR%20Instrument!5e0!3m2!1sen!2sid!4v1794973430341!5m2!1sen!2sid';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    sendMethod: 'whatsapp',
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      errs.name = 'Nama lengkap harus diisi (minimal 3 karakter).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Format email tidak valid (contoh: nama@perusahaan.com).';
    }

    const cleanPhone = formData.phone.trim().replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 8 || !/^[0-9+]+$/.test(cleanPhone)) {
      errs.phone = 'Nomor telepon/WhatsApp harus berupa angka valid (minimal 8 digit).';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Pesan kebutuhan harus diisi (minimal 10 karakter).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setAlert({
        type: 'error',
        text: 'Mohon periksa kembali kolom formulir yang bertanda merah.',
      });
      setTimeout(() => setAlert(null), 5000);
      return;
    }

    const companyVal = formData.company.trim() || '-';
    const formattedMessage =
      `*Pesan Baru dari Formulir Website ${companyName}*\n\n` +
      `👤 *Nama:* ${formData.name.trim()}\n` +
      `🏢 *Perusahaan:* ${companyVal}\n` +
      `📧 *Email:* ${formData.email.trim()}\n` +
      `📱 *Telepon/WA:* ${formData.phone.trim()}\n\n` +
      `💬 *Pesan/Kebutuhan:*\n${formData.message.trim()}`;

    if (formData.sendMethod === 'email') {
      const mailtoSubject = encodeURIComponent(`Permintaan Penawaran - ${formData.name.trim()} (${companyVal})`);
      const mailtoBody = encodeURIComponent(formattedMessage);
      window.location.href = `mailto:${salesEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    } else {
      const waUrl = getWhatsAppLink(company?.whatsappNumber, formattedMessage);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    setAlert({
      type: 'success',
      text: 'Terima kasih! Pesan Anda sedang dialihkan untuk terhubung langsung dengan tim engineer kami.',
    });

    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      message: '',
      sendMethod: 'whatsapp',
    });

    setTimeout(() => setAlert(null), 6000);
  };

  return (
    <section className="section section-alt" id="kontak">
      <div className="container">
        <div className="section-header anim-fade-up">
          <div className="section-badge">{badge}</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="contact-grid">
          {/* Kolom Kiri: Informasi Kontak & Lokasi */}
          <div className="contact-info-card anim-fade-up anim-stagger-1">
            <h3>Kantor &amp; Workshop</h3>
            <p className="contact-lead">
              Kunjungi kantor kami atau hubungi tim customer service kami pada jam kerja untuk bantuan teknis dan
              negosiasi penawaran proyek.
            </p>

            <div className="contact-details-list">
              {/* Alamat */}
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="contact-item-text">
                  <h4>Alamat Kantor</h4>
                  <p>{address}</p>
                </div>
              </div>

              {/* Telepon */}
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div className="contact-item-text">
                  <h4>Telepon Kantor</h4>
                  <p>
                    <a href={`tel:${phoneRaw}`}>{phoneDisplay}</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-item-text">
                  <h4>Email Perusahaan</h4>
                  <p>
                    <a href={`mailto:${email}`}>{email}</a>
                  </p>
                </div>
              </div>

              {/* Jam Operasional */}
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div className="contact-item-text">
                  <h4>Jam Operasional</h4>
                  <p>{workingHours}</p>
                  <p style={{ fontSize: '0.82rem', color: '#10B981', fontWeight: 600 }}>
                    {emergencySupport}
                  </p>
                </div>
              </div>
            </div>

            {/* Peta Lokasi */}
            <div className="map-embed-wrapper" title={`Lokasi Kantor ${companyName}`}>
              <iframe
                src={mapsUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '260px', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={`Peta Lokasi Kantor ${companyName}`}
              />
            </div>
          </div>

          {/* Kolom Kanan: Formulir Kontak Interaktif */}
          <div className="contact-form-card anim-fade-up anim-stagger-2">
            <h3>Formulir Konsultasi &amp; Penawaran</h3>
            <p>
              Isi formulir di bawah ini, tim sales engineer kami akan menghubungi Anda kembali dalam kurun waktu
              maksimal 2 jam kerja.
            </p>

            {alert && (
              <div className={`form-status-alert ${alert.type}`} style={{ display: 'block' }} role="alert">
                {alert.text}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="formName" className="form-label">
                    Nama Lengkap <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="formName"
                    name="name"
                    className={`form-control ${errors.name ? 'error' : ''}`}
                    placeholder="Contoh: Bpk. Bambang Wijaya"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  {errors.name && <span className="form-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="formCompany" className="form-label">
                    Nama Perusahaan / PT
                  </label>
                  <input
                    type="text"
                    id="formCompany"
                    name="company"
                    className="form-control"
                    placeholder="Contoh: PT Manufaktur Unggul"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="formEmail" className="form-label">
                    Alamat Email <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="formEmail"
                    name="email"
                    className={`form-control ${errors.email ? 'error' : ''}`}
                    placeholder="nama@perusahaan.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && <span className="form-error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="formPhone" className="form-label">
                    Nomor WhatsApp / Telepon <span className="req">*</span>
                  </label>
                  <input
                    type="tel"
                    id="formPhone"
                    name="phone"
                    className={`form-control ${errors.phone ? 'error' : ''}`}
                    placeholder="081234567890"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="formMessage" className="form-label">
                  Rincian Kebutuhan atau Pesan <span className="req">*</span>
                </label>
                <textarea
                  id="formMessage"
                  name="message"
                  className={`form-control ${errors.message ? 'error' : ''}`}
                  placeholder="Jelaskan kebutuhan pengadaan alat atau sistem otomasi yang Anda perlukan..."
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                {errors.message && <span className="form-error-msg">{errors.message}</span>}
              </div>

              {/* Pilihan Metode Pengiriman Cepat */}
              <div className="form-group">
                <label className="form-label" style={{ marginBottom: '6px' }}>
                  Kirimkan Pesan Melalui:
                </label>
                <div className="form-options">
                  <label className="radio-pill">
                    <input
                      type="radio"
                      name="sendMethod"
                      value="whatsapp"
                      checked={formData.sendMethod === 'whatsapp'}
                      onChange={handleChange}
                    />
                    <span>WhatsApp Langsung (Tercepat)</span>
                  </label>
                  <label className="radio-pill">
                    <input
                      type="radio"
                      name="sendMethod"
                      value="email"
                      checked={formData.sendMethod === 'email'}
                      onChange={handleChange}
                    />
                    <span>Email Resmi</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                <span>Kirim Pesan Sekarang</span>
                <span className="btn-icon-right">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
