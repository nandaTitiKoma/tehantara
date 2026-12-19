import React, { useState, useEffect, useRef } from 'react';
import { urlFor, getWhatsAppLink } from '../lib/sanity';

export const ProductDetailModal = ({ product, company, onClose }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const currentXRef = useRef(0);
  const trackRef = useRef(null);

  // Gallery items for the product
  const gallery = React.useMemo(() => {
    if (!product) return [];
    const items = Array.isArray(product.gallery)
      ? product.gallery
          .map((g, idx) => ({
            src: urlFor(g).url(),
            title: g?.title || `Foto ${idx + 1} — ${product.name}`,
            alt: g?.alt || product.name,
          }))
          .filter((item) => item.src)
      : [];
    if (items.length > 0) return items;

    const mainImg = product.panelImage ? urlFor(product.panelImage).url() : '';
    if (mainImg) {
      return [
        { src: mainImg, title: `Tampak Depan — ${product.name}`, alt: product.name },
      ];
    }
    return [];
  }, [product]);

  // Reset slide index when product changes
  useEffect(() => {
    setCurrentSlideIndex(0);
  }, [product]);

  // Close on ESC key & prevent body scrolling
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goToSlide(currentSlideIndex - 1);
      if (e.key === 'ArrowRight') goToSlide(currentSlideIndex + 1);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, currentSlideIndex, gallery.length]);

  if (!product) return null;

  const totalSlides = gallery.length;

  const goToSlide = (idx) => {
    if (totalSlides === 0) return;
    const newIdx = ((idx % totalSlides) + totalSlides) % totalSlides;
    setCurrentSlideIndex(newIdx);
  };

  const currentSlide = gallery[currentSlideIndex] || gallery[0] || {};

  const handleTouchStart = (e) => {
    if (!e.touches.length || totalSlides <= 1) return;
    setIsDragging(true);
    startXRef.current = e.touches[0].clientX;
    currentXRef.current = startXRef.current;
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !e.touches.length) return;
    currentXRef.current = e.touches[0].clientX;
    const diffX = currentXRef.current - startXRef.current;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${diffX * 0.7}px)`;
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (trackRef.current) {
      trackRef.current.style.transform = '';
    }
    const diffX = currentXRef.current - startXRef.current;
    if (diffX < -35) {
      goToSlide(currentSlideIndex + 1);
    } else if (diffX > 35) {
      goToSlide(currentSlideIndex - 1);
    }
  };

  const handleMouseDown = (e) => {
    if (totalSlides <= 1) return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    currentXRef.current = startXRef.current;
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    currentXRef.current = e.clientX;
    const diffX = currentXRef.current - startXRef.current;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${diffX * 0.6}px)`;
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (trackRef.current) {
      trackRef.current.style.transform = '';
    }
    const diffX = currentXRef.current - startXRef.current;
    if (diffX < -40) {
      goToSlide(currentSlideIndex + 1);
    } else if (diffX > 40) {
      goToSlide(currentSlideIndex - 1);
    }
  };

  const panelBadgeText =
    product.badge ||
    (product.categoryKey === 'panel'
      ? 'PANEL KONTROL OTOMASI INDUSTRI'
      : `${product.category?.toUpperCase() || 'PRODUK'} ORIGINAL & GARANSI RESMI`);

  const companyName = company?.name || 'PT Teknologi Handal Nusantara';
  const waMessage = `Halo ${companyName}, saya telah membaca detail spesifikasi produk *${product.name}* (Model: ${product.model || '-'}). Saya tertarik untuk meminta penawaran harga resmi dan ketersediaan stoknya. Terima kasih.`;
  const waUrl = getWhatsAppLink(company?.whatsappNumber, waMessage);

  return (
    <div
      className="product-modal-backdrop open"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="product-modal-dialog">
        {/* Modal Header */}
        <div className="product-modal-header">
          <div className="modal-header-info">
            <span className="modal-category-badge">
              {product.category} {product.model ? `• Model: ${product.model}` : ''}
            </span>
            <h2 className="product-modal-title">{product.name}</h2>
          </div>
          <button
            className="product-modal-close"
            onClick={onClose}
            aria-label="Tutup detail produk"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="product-modal-body">
          {/* Preview Gambar Produk dengan Slider */}
          <div className="modal-panel-preview">
            <span className="modal-panel-badge">{panelBadgeText}</span>

            <div
              className="modal-slider-viewport"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              title="Geser mouse atau sentuh layar ke kiri / kanan untuk berpindah foto"
            >
              {totalSlides > 1 && (
                <button
                  type="button"
                  className="modal-slider-arrow prev"
                  onClick={() => goToSlide(currentSlideIndex - 1)}
                  aria-label="Foto Sebelumnya"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
              )}

              <div className="modal-slider-track" ref={trackRef}>
                {currentSlide.src && (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt || currentSlide.title || product.name}
                    className="modal-panel-img"
                  />
                )}
              </div>

              {totalSlides > 1 && (
                <button
                  type="button"
                  className="modal-slider-arrow next"
                  onClick={() => goToSlide(currentSlideIndex + 1)}
                  aria-label="Foto Berikutnya"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              )}

              {totalSlides > 1 && (
                <div className="modal-slider-counter">
                  Foto <span>{currentSlideIndex + 1}</span> / <span>{totalSlides}</span>
                </div>
              )}

              {totalSlides > 1 && (
                <div className="modal-slider-hint">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8L22 12L18 16M6 8L2 12L6 16" />
                  </svg>
                  <span>Geser ke kiri / kanan</span>
                </div>
              )}
            </div>

            {/* Keterangan Foto Aktif */}
            {currentSlide.title && (
              <div className="modal-img-caption">{currentSlide.title}</div>
            )}

            {/* Thumbnail Strip */}
            {totalSlides > 1 && (
              <div className="modal-thumb-strip">
                {gallery.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`modal-gallery-thumb ${idx === currentSlideIndex ? 'active' : ''}`}
                    onClick={() => goToSlide(idx)}
                    title={item.title || `Foto ${idx + 1}`}
                  >
                    <img src={item.src} alt={item.title || ''} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Deskripsi */}
          <p className="modal-desc-box">{product.description}</p>

          {/* Spesifikasi Teknis */}
          {product.specs && product.specs.length > 0 && (
            <div>
              <h4 className="modal-section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
                Spesifikasi Teknis
              </h4>
              <table className="modal-specs-table">
                <tbody>
                  {product.specs.map((s, idx) => (
                    <tr key={s._key || idx}>
                      <th>{s.label}</th>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Fitur & Keunggulan */}
          {product.features && product.features.length > 0 && (
            <div>
              <h4 className="modal-section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Fitur &amp; Keunggulan Utama
              </h4>
              <ul className="modal-features-list">
                {product.features.map((f, idx) => (
                  <li key={idx}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Rekomendasi Aplikasi */}
          {product.applications && product.applications.length > 0 && (
            <div>
              <h4 className="modal-section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 20a2 2 0 002 2h16a2 2 0 002-2V8l-7 5V8l-7 5V4H2z" />
                </svg>
                Rekomendasi Aplikasi Industri
              </h4>
              <div className="modal-apps-chips">
                {product.applications.map((app, idx) => (
                  <span className="modal-app-chip" key={idx}>
                    {app}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="product-modal-footer">
          <button className="btn btn-outline" onClick={onClose}>
            Tutup
          </button>
          <a
            href={waUrl}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
            </svg>
            Minta Penawaran via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
