import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { SanityProvider, useSanity } from './context/SanityContext';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { Industries } from './components/Industries';
import { Partners } from './components/Partners';
import { Testimonials } from './components/Testimonials';
import { CtaBanner } from './components/CtaBanner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { ProductDetailPage } from './components/ProductDetailPage';

const DETAIL_HASH_PREFIX = '#detail-produk/';

function getProductIdentifier(product) {
  return String(product?._id || product?.id || product?.slug?.current || product?.name || '');
}

const AppContent = () => {
  const { data, loading } = useSanity();
  const [selectedProductId, setSelectedProductId] = useState(() => {
    const hash = window.location.hash || '';
    if (hash.startsWith(DETAIL_HASH_PREFIX)) {
      return decodeURIComponent(hash.slice(DETAIL_HASH_PREFIX.length));
    }
    return null;
  });
  const [selectedProductSnapshot, setSelectedProductSnapshot] = useState(null);
  const [catalogCategory, setCatalogCategory] = useState(null);

  const products = data?.products || [];

  const activeProduct = useMemo(() => {
    if (!selectedProductId) return null;
    const found = products.find((p) => getProductIdentifier(p) === selectedProductId);
    return found || selectedProductSnapshot;
  }, [selectedProductId, products, selectedProductSnapshot]);

  // Listen to browser hash changes (Back/Forward buttons or Header/Footer links)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      if (hash.startsWith(DETAIL_HASH_PREFIX)) {
        const id = decodeURIComponent(hash.slice(DETAIL_HASH_PREFIX.length));
        setSelectedProductId(id || null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setSelectedProductId(null);
        setSelectedProductSnapshot(null);
        if (hash && hash.startsWith('#')) {
          const targetId = hash.slice(1);
          setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProduct = useCallback((product) => {
    if (!product) return;
    const id = getProductIdentifier(product);
    setSelectedProductSnapshot(product);
    setSelectedProductId(id);
    window.location.hash = `${DETAIL_HASH_PREFIX}${encodeURIComponent(id)}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToCatalog = useCallback((categoryKey = null) => {
    if (categoryKey) {
      setCatalogCategory(categoryKey);
    }
    setSelectedProductId(null);
    setSelectedProductSnapshot(null);
    window.location.hash = '#produk';
    setTimeout(() => {
      const el = document.getElementById('produk');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }, []);

  useEffect(() => {
    if (loading || activeProduct) return;

    // Trigger intersection observer for scroll animations on landing page
    const timer = setTimeout(() => {
      const observerCallback = (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      };

      const observer = new IntersectionObserver(observerCallback, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      });

      const elements = document.querySelectorAll('.anim-fade-up');
      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }, 60);

    return () => clearTimeout(timer);
  }, [loading, activeProduct]);

  return (
    <>
      <ScrollProgressBar />
      <Header isDetailPage={Boolean(activeProduct)} />
      {activeProduct ? (
        <ProductDetailPage
          product={activeProduct}
          company={data?.companyProfile}
          allProducts={products}
          onBack={() => handleBackToCatalog()}
          onSelectCategory={(catKey) => handleBackToCatalog(catKey)}
          onSelectProduct={handleSelectProduct}
        />
      ) : (
        <main>
          <Hero />
          <About />
          <Services />
          <Products
            onSelectProduct={handleSelectProduct}
            requestedCategory={catalogCategory}
            onClearRequestedCategory={() => setCatalogCategory(null)}
          />
          <Industries />
          <Partners />
          <Testimonials />
          <CtaBanner />
          <Contact />
        </main>
      )}
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </>
  );
};

export const App = () => {
  return (
    <SanityProvider>
      <AppContent />
    </SanityProvider>
  );
};

export default App;
