import React, { useState, useEffect, useMemo } from 'react';
import { urlFor, getWhatsAppLink } from '../lib/sanity';
import { ProductCard } from './ProductCard';

function getProductKey(product) {
  return product?._id || product?.id || product?.slug?.current || product?.name || '';
}

function VariantIcon({ type }) {
  switch (type) {
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'screen':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case 'gauge':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 14l4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      );
    case 'cpu':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="1" x2="9" y2="4" />
          <line x1="15" y1="1" x2="15" y2="4" />
          <line x1="9" y1="20" x2="9" y2="23" />
          <line x1="15" y1="20" x2="15" y2="23" />
        </svg>
      );
  }
}

export const ProductDetailPage = ({
  product,
  company,
  allProducts = [],
  onBack,
  onSelectCategory,
  onSelectProduct,
}) => {
  const productKey = getProductKey(product);

  const gallery = useMemo(() => {
    if (!product) return [];
    const items = [];
    if (product.panelImage) {
      const src = urlFor(product.panelImage).url();
      if (src) {
        items.push({
          src,
          alt: product.panelImage?.alt || product.name,
          title: `Tampak Utama — ${product.name}`,
        });
      }
    }
    if (Array.isArray(product.gallery)) {
      product.gallery.forEach((g, idx) => {
        const src = urlFor(g).url();
        if (src && !items.some((item) => item.src === src)) {
          items.push({
            src,
            alt: g.alt || `${product.name} - Foto ${idx + 1}`,
            title: g.title || `Foto ${idx + 1} — ${product.name}`,
          });
        }
      });
    }
    return items;
  }, [product]);

  const variants = useMemo(() => {
    if (Array.isArray(product?.variants) && product.variants.length > 0) {
      return product.variants.map((v, idx) => ({
        id: v._key || v.id || `var-${idx}`,
        label: v.label || v.name || `Varian ${idx + 1}`,
        icon: v.icon || 'cpu',
        weight: v.weight || product?.weight || '',
      }));
    }
    return [];
  }, [product]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(variants[0]?.id || '');
  const [activeTab, setActiveTab] = useState('detail');

  // Reset local state when navigating to a different product
  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariantId(variants[0]?.id || '');
    setActiveTab('detail');
  }, [productKey]);

  const selectedVariant = useMemo(
    () => variants.find((v) => v.id === selectedVariantId) || variants[0] || null,
    [variants, selectedVariantId]
  );

  const activeImage = gallery[activeImageIdx] || gallery[0] || null;
  const condition = product?.condition || '';
  const weight = selectedVariant?.weight || product?.weight || '';
  const categoryName = product?.category || 'Komponen Otomasi Industri';
  const companyName = company?.name || 'PT Teknologi Handal Nusantara';

  const relatedProducts = useMemo(() => {
    return allProducts
      .filter((p) => getProductKey(p) !== productKey)
      .sort(
        (a, b) =>
          (a.categoryKey === product?.categoryKey ? -1 : 1) -
          (b.categoryKey === product?.categoryKey ? -1 : 1)
      )
      .slice(0, 4);
  }, [allProducts, productKey, product?.categoryKey]);

  const handleRequestQuote = () => {
    const msg =
      `Halo ${companyName}, saya telah melihat detail spesifikasi produk *${product.name}*` +
      `${product.model ? ` (Model: ${product.model})` : ''}` +
      `${selectedVariant?.label ? ` varian *${selectedVariant.label}*` : ''}. ` +
      `Saya tertarik untuk meminta penawaran resmi dan informasi ketersediaannya. Terima kasih.`;
    window.open(getWhatsAppLink(company?.whatsappNumber, msg), '_blank', 'noopener,noreferrer');
  };

  if (!product) return null;

  return (
    <main className="pdp-page" id="productDetailPage">
      <div className="container">
        {/* Top Breadcrumb & Back Navigation */}
        <div className="pdp-topbar">
          <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
            <button type="button" className="pdp-breadcrumb-link" onClick={onBack}>
              Beranda
            </button>
            <span className="pdp-breadcrumb-sep" aria-hidden="true">/</span>
            <button
              type="button"
              className="pdp-breadcrumb-link"
              onClick={() => (onSelectCategory ? onSelectCategory('all') : onBack())}
            >
              Produk
            </button>
            <span className="pdp-breadcrumb-sep" aria-hidden="true">/</span>
            <button
              type="button"
              className="pdp-breadcrumb-link"
              onClick={() =>
                onSelectCategory ? onSelectCategory(product.categoryKey || 'all') : onBack()
              }
            >
              {categoryName}
            </button>
            <span className="pdp-breadcrumb-sep" aria-hidden="true">/</span>
            <span className="pdp-breadcrumb-current" title={product.name}>
              {product.name}
            </span>
          </nav>

          <button type="button" className="pdp-back-btn" onClick={onBack}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>Kembali ke Katalog</span>
          </button>
        </div>

        {/* 2-Column Clean Product Focus Grid */}
        <div className="pdp-grid">
          {/* ==============================================================
              KOLOM KIRI (Sticky): Galeri 1:1 & Thumbnail Strip
             ============================================================== */}
          <aside className="pdp-col-left" aria-label="Galeri Foto Produk">
            <div className="pdp-main-image-box">
              {gallery.length > 1 && (
                <button
                  type="button"
                  className="pdp-gallery-nav prev"
                  onClick={() =>
                    setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Foto sebelumnya"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
              )}

              {activeImage?.src ? (
                <img
                  src={activeImage.src}
                  alt={activeImage.alt || product.name}
                  className="pdp-main-image"
                />
              ) : (
                <div style={{ color: '#94A3B8', fontSize: '0.88rem' }}>Foto produk belum tersedia</div>
              )}

              {gallery.length > 1 && (
                <button
                  type="button"
                  className="pdp-gallery-nav next"
                  onClick={() => setActiveImageIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="Foto berikutnya"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              )}
            </div>

            {gallery.length > 0 && (
              <div className="pdp-thumbs-row" role="list" aria-label="Pilihan gambar produk">
                {gallery.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="listitem"
                    className={`pdp-thumb-btn ${idx === activeImageIdx ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Lihat foto ${idx + 1}`}
                    aria-current={idx === activeImageIdx ? 'true' : undefined}
                  >
                    <img src={item.src} alt={item.alt || `${product.name} thumbnail ${idx + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </aside>

          {/* ==============================================================
              KOLOM UTAMA: Judul, Info Produk, Varian, Tab Detail & Specs
             ============================================================== */}
          <section className="pdp-col-center" aria-label="Informasi dan Spesifikasi Produk">
            <div className="pdp-header-block">
              {(product.warranty || product.model) && (
                <div className="pdp-meta-badges">
                  {product.warranty && (
                    <span className="pdp-badge-official">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      {product.warranty}
                    </span>
                  )}
                  {product.model && <span className="pdp-sku-tag">Model: {product.model}</span>}
                </div>
              )}

              <h1 className="pdp-title">{product.name}</h1>

              <div className="pdp-product-meta-line">
                {product.stock && (
                  <>
                    <span className="pdp-meta-item">
                      <span className="pdp-stock-dot" aria-hidden="true" />
                      {product.stock}
                    </span>
                    <span className="pdp-dot-sep" aria-hidden="true">•</span>
                  </>
                )}
                <span className="pdp-meta-item">Kategori: <strong>{categoryName}</strong></span>
                {product.rating && (
                  <>
                    <span className="pdp-dot-sep" aria-hidden="true">•</span>
                    <span className="pdp-rating-pill" aria-label={`Rating ${product.rating} dari 5 bintang`}>
                      <span className="pdp-stars" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </span>
                      <span className="pdp-rating-score">{product.rating}</span>
                      {product.soldCount && (
                        <span className="pdp-rating-count">({product.soldCount} terjual)</span>
                      )}
                    </span>
                  </>
                )}
              </div>

              {product.summary && (
                <p className="pdp-summary-lead">{product.summary}</p>
              )}
            </div>

            {/* Pemilih Varian hanya tampil jika produk memang memiliki daftar varian */}
            {variants.length > 0 && (
              <div className="pdp-variant-section">
                <div className="pdp-variant-header">
                  <span className="pdp-variant-label-muted">Pilih Varian:</span>
                  <span className="pdp-variant-selected-name">{selectedVariant?.label}</span>
                </div>
                <div className="pdp-variant-list" role="radiogroup" aria-label="Pilih varian produk">
                  {variants.map((variant) => {
                    const isActive = variant.id === selectedVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`pdp-variant-pill ${isActive ? 'active' : ''}`}
                        onClick={() => setSelectedVariantId(variant.id)}
                      >
                        <VariantIcon type={variant.icon} />
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab Navigasi "Detail Produk" dengan Garis Bawah Aktif */}
            <div className="pdp-tabs-section">
              <div className="pdp-tabs-nav" role="tablist" aria-label="Informasi detail produk">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'detail'}
                  className={`pdp-tab-btn ${activeTab === 'detail' ? 'active' : ''}`}
                  onClick={() => setActiveTab('detail')}
                >
                  Detail Produk
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'specs'}
                  className={`pdp-tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                  onClick={() => setActiveTab('specs')}
                >
                  Spesifikasi Teknis
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'warranty'}
                  className={`pdp-tab-btn ${activeTab === 'warranty' ? 'active' : ''}`}
                  onClick={() => setActiveTab('warranty')}
                >
                  Pengiriman &amp; Garansi
                </button>
              </div>

              {activeTab === 'detail' && (
                <div role="tabpanel" className="pdp-tab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Daftar Spesifikasi Ringkas: hanya field yang benar-benar ada */}
                  <div className="pdp-specs-list">
                    {condition && (
                      <div className="pdp-spec-item">
                        <span className="pdp-spec-key">Kondisi</span>
                        <span className="pdp-spec-val">{condition}</span>
                      </div>
                    )}
                    {weight && (
                      <div className="pdp-spec-item">
                        <span className="pdp-spec-key">Berat</span>
                        <span className="pdp-spec-val">{weight}</span>
                      </div>
                    )}
                    <div className="pdp-spec-item">
                      <span className="pdp-spec-key">Kategori</span>
                      <button
                        type="button"
                        className="pdp-spec-category-btn"
                        onClick={() =>
                          onSelectCategory
                            ? onSelectCategory(product.categoryKey || 'all')
                            : onBack()
                        }
                      >
                        {categoryName}
                      </button>
                    </div>
                    {product.brands && product.brands.length > 0 && (
                      <div className="pdp-spec-item">
                        <span className="pdp-spec-key">Merek Tersedia</span>
                        <span className="pdp-spec-val">{product.brands.join(', ')}</span>
                      </div>
                    )}
                    {product.model && (
                      <div className="pdp-spec-item">
                        <span className="pdp-spec-key">Tipe / Model</span>
                        <span className="pdp-spec-val">{product.model}</span>
                      </div>
                    )}
                  </div>

                  {/* Deskripsi Produk */}
                  {product.description && (
                    <p className="pdp-description">{product.description}</p>
                  )}

                  {/* Fitur Utama */}
                  {product.features && product.features.length > 0 && (
                    <div className="pdp-features-wrap">
                      <h3 className="pdp-subheading">Keunggulan Produk</h3>
                      <ul className="pdp-features-ul">
                        {product.features.map((feat, idx) => (
                          <li key={idx}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Aplikasi Industri */}
                  {product.applications && product.applications.length > 0 && (
                    <div className="pdp-features-wrap">
                      <h3 className="pdp-subheading">Rekomendasi Aplikasi Industri</h3>
                      <div className="pdp-apps-chips">
                        {product.applications.map((app, idx) => (
                          <span key={idx} className="pdp-app-chip">
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'specs' && (
                <div role="tabpanel" className="pdp-tab-panel">
                  {product.specs && product.specs.length > 0 ? (
                    <div className="pdp-specs-list">
                      {product.specs.map((spec, idx) => (
                        <div className="pdp-spec-item" key={spec._key || idx}>
                          <span className="pdp-spec-key">{spec.label}</span>
                          <span className="pdp-spec-val">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="pdp-description">Spesifikasi teknis belum tersedia.</p>
                  )}
                </div>
              )}

              {activeTab === 'warranty' && (
                <div role="tabpanel" className="pdp-tab-panel pdp-guarantee-list">
                  <div className="pdp-guarantee-item">
                    <div className="pdp-guarantee-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                    </div>
                    <div>
                      <h4>{product.warrantyInfo?.title || 'Garansi Resmi & Keaslian Terjamin'}</h4>
                      <p>
                        {product.warrantyInfo?.description ||
                          'Produk 100% original bersegel pabrikan dengan dukungan garansi resmi dan bantuan teknis integrasi.'}
                      </p>
                    </div>
                  </div>
                  <div className="pdp-guarantee-item">
                    <div className="pdp-guarantee-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="3" width="15" height="13" rx="1" />
                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                        <circle cx="5.5" cy="18.5" r="2.5" />
                        <circle cx="18.5" cy="18.5" r="2.5" />
                      </svg>
                    </div>
                    <div>
                      <h4>{product.shippingInfo?.title || 'Pengiriman Aman Seluruh Indonesia'}</h4>
                      <p>
                        {product.shippingInfo?.description ||
                          'Packing kayu / anti-statis standar komponen elektronik industri, siap kirim reguler maupun ekspres B2B.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Tombol Penawaran B2B Ringkas */}
            <div className="pdp-inquiry-bar">
              <button
                type="button"
                className="pdp-inquiry-btn"
                onClick={handleRequestQuote}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>Minta Penawaran via WhatsApp</span>
              </button>
            </div>
          </section>
        </div>

        {/* Produk Lainnya di Katalog */}
        {relatedProducts.length > 0 && (
          <section className="pdp-related-section" aria-label="Produk Terkait Lainnya">
            <div className="pdp-related-header">
              <h2 className="pdp-related-title">Produk Otomasi Lainnya</h2>
              <button
                type="button"
                className="pdp-back-btn"
                onClick={() => (onSelectCategory ? onSelectCategory('all') : onBack())}
              >
                Lihat Semua
              </button>
            </div>
            <div className="pdp-related-grid">
              {relatedProducts.map((rel, idx) => (
                <ProductCard
                  key={getProductKey(rel) || idx}
                  product={rel}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetailPage;
