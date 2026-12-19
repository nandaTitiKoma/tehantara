import React, { useState, useMemo, useEffect } from 'react';
import { useSanity } from '../context/SanityContext';
import { ProductCard } from './ProductCard';

const DEFAULT_CATEGORIES = [
  { key: 'hmi-plc', label: 'HMI & PLC' },
  { key: 'instrumen', label: 'Instrumen' },
  { key: 'komponen', label: 'Pneumatik & Komponen' },
  { key: 'panel', label: 'Panel' },
];

const ITEMS_PER_PAGE = 8;

export const Products = ({
  onSelectProduct,
  requestedCategory,
  onClearRequestedCategory,
}) => {
  const { data } = useSanity();
  const products = data?.products || [];
  const sanityCategories = data?.categories || [];
  const categories = useMemo(() => {
    const list =
      sanityCategories.length > 0
        ? sanityCategories
            .filter((c) => c?.key && c?.title)
            .map((c) => ({ key: c.key, label: c.title }))
        : DEFAULT_CATEGORIES;
    return [{ key: 'all', label: 'Semua Produk' }, ...list];
  }, [sanityCategories]);
  const header = data?.sectionHeaders?.find((s) => s.sectionId === 'products');

  const badge = header?.badge || 'Katalog Komponen';
  const title = header?.title || 'Perangkat & Alat Otomasi Industri';
  const subtitle =
    header?.subtitle ||
    'Kami hanya menyediakan produk asli dari pabrikan ternama dunia dengan jaminan garansi resmi, ketersediaan suku cadang, dan dukungan teknis integrasi penuh.';

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (requestedCategory) {
      setActiveCategory(requestedCategory);
      onClearRequestedCategory?.();
    }
  }, [requestedCategory, onClearRequestedCategory]);

  const handleOpenDetail = (product) => {
    onSelectProduct?.(product);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      const matchesCategory =
        activeCategory === 'all' || p.categoryKey === activeCategory;

      // Search query filter
      if (!searchQuery.trim()) {
        return matchesCategory;
      }

      const q = searchQuery.toLowerCase().trim();
      const matchName = (p.name || '').toLowerCase().includes(q);
      const matchDesc = (p.summary || p.description || '').toLowerCase().includes(q);
      const matchModel = (p.model || '').toLowerCase().includes(q);
      const matchBrands = (p.brands || []).join(' ').toLowerCase().includes(q);
      const matchSpecs = (p.specs || [])
        .map((s) => `${s.label} ${s.value}`)
        .join(' ')
        .toLowerCase()
        .includes(q);

      return matchesCategory && (matchName || matchDesc || matchModel || matchBrands || matchSpecs);
    });
  }, [products, activeCategory, searchQuery]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;

  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    setCurrentPage(newPage);
    const gridEl = document.getElementById('productsGrid');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section className="section" id="produk">
      <div className="container">
        <div className="section-header anim-fade-up">
          <div className="section-badge">{badge}</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        {/* Filter Bar & Search Controls */}
        <div className="product-catalog-controls anim-fade-up">
          <div className="product-search-wrapper">
            <div className="product-search-box">
              <svg
                className="product-search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                id="productSearchInput"
                className="product-search-input"
                placeholder="Cari nama produk, merek (Haiwell, FATEK, Yokogawa, Festo...), atau spesifikasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Cari produk otomasi"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    fontSize: '20px',
                    cursor: 'pointer',
                    color: '#94a3b8',
                    lineHeight: 1,
                    padding: '4px',
                  }}
                  title="Hapus pencarian"
                >
                  &times;
                </button>
              )}
            </div>

            <div className="product-counter-badge">
              <span>Menampilkan:</span>
              <span id="productVisibleCount" className="count-highlight">
                {filteredProducts.length === 0
                  ? 0
                  : `${(currentPage - 1) * ITEMS_PER_PAGE + 1} - ${Math.min(
                      currentPage * ITEMS_PER_PAGE,
                      filteredProducts.length
                    )}`}
              </span>
              <span>dari {filteredProducts.length} Produk</span>
            </div>
          </div>

          {/* Tab Filter Kategori */}
          <div className="product-filter-tabs" role="tablist" aria-label="Filter Kategori Produk">
            {categories.map((cat) => {
              const count =
                cat.key === 'all'
                  ? products.length
                  : products.filter((p) => p.categoryKey === cat.key).length;
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={`filter-tab-btn ${activeCategory === cat.key ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.key)}
                  role="tab"
                  aria-selected={activeCategory === cat.key}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Produk */}
        <div className="products-grid pdp-related-grid" id="productsGrid">
          {paginatedProducts.map((product, idx) => (
            <ProductCard
              key={product._id || product.id || idx}
              product={product}
              onSelect={handleOpenDetail}
            />
          ))}
        </div>

        {/* Slider & Navigasi Halaman Produk */}
        {filteredProducts.length > ITEMS_PER_PAGE && (
          <div className="products-pagination-wrap">
            <div className="products-pagination" role="navigation" aria-label="Navigasi Halaman Produk">
              <button
                type="button"
                className="pagination-btn pagination-prev"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Halaman sebelumnya"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
                <span>Sebelumnya</span>
              </button>

              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`pagination-page-btn ${currentPage === pageNum ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNum)}
                    aria-label={`Buka halaman ${pageNum}`}
                    aria-current={currentPage === pageNum ? 'page' : undefined}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="pagination-btn pagination-next"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Halaman selanjutnya"
              >
                <span>Selanjutnya</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
            <div className="pagination-info">
              Halaman <strong>{currentPage}</strong> dari <strong>{totalPages}</strong> (Total {filteredProducts.length} produk otomasi)
            </div>
          </div>
        )}

        {/* Empty State jika pencarian tidak ditemukan */}
        {filteredProducts.length === 0 && (
          <div
            className="products-empty-state active"
            style={{
              display: 'block',
              textAlign: 'center',
              padding: '60px 20px',
              background: '#FFFFFF',
              borderRadius: '16px',
              border: '1.5px dashed #cbd5e1',
              marginTop: '20px',
            }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              style={{ margin: '0 auto 16px' }}
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <h4 style={{ fontSize: '1.2rem', color: '#0F172A', marginBottom: '8px' }}>
              Tidak ada produk yang cocok
            </h4>
            <p style={{ color: '#64748B', marginBottom: '18px' }}>
              Tidak ditemukan produk dengan kata kunci "<strong>{searchQuery}</strong>". Silakan periksa ejaan atau
              pilih kategori lain.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
            >
              Reset Filter &amp; Pencarian
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
