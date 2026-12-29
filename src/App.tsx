/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  PAGE_TITLES,
  PRODUCTS,
  type PageId,
  type ProductItem,
} from './data/siteData';
import { SiteLayout } from './components/SiteLayout';
import { ProductSpecModal } from './components/ProductSpecModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { SupportPage } from './pages/SupportPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { ContactUsPage } from './pages/ContactUsPage';

const VALID_PAGES: PageId[] = [
  'home',
  'products',
  'services',
  'infrastructure',
  'support',
  'about-us',
  'why-choose-us',
  'contact-us',
];

function parseHash(): { page: PageId; sectionHash?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home' };

  const [pathPart, sectionPart] = raw.split('#');
  const candidate = pathPart.trim().toLowerCase() as PageId;
  if (VALID_PAGES.includes(candidate)) {
    return { page: candidate, sectionHash: sectionPart };
  }
  return { page: 'home' };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHash().page);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [prefillProduct, setPrefillProduct] = useState<string | undefined>(
    undefined
  );

  const navigate = useCallback((page: PageId, sectionHash?: string) => {
    setCurrentPage(page);
    const nextHash =
      page === 'home'
        ? sectionHash
          ? `#/#${sectionHash}`
          : '#/'
        : sectionHash
          ? `#/${page}#${sectionHash}`
          : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (sectionHash) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionHash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const syncFromHash = () => {
      const { page, sectionHash } = parseHash();
      setCurrentPage(page);
      if (sectionHash) {
        window.setTimeout(() => {
          document
            .getElementById(sectionHash)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const handleInspectProduct = useCallback((productId: string) => {
    const found = PRODUCTS.find((item) => item.id === productId) ?? null;
    setSelectedProduct(found);
  }, []);

  const handleRequestProductQuote = useCallback(
    (productName: string) => {
      setPrefillProduct(productName);
      navigate('support', 'quote-form');
    },
    [navigate]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefillProduct(undefined);
  }, []);

  return (
    <SiteLayout currentPage={currentPage} onNavigate={navigate}>
      {currentPage === 'home' && (
        <HomePage
          onNavigate={navigate}
          onInspectProduct={handleInspectProduct}
        />
      )}
      {currentPage === 'products' && (
        <ProductsPage
          onNavigate={navigate}
          onRequestProductQuote={handleRequestProductQuote}
          onSelectProduct={setSelectedProduct}
        />
      )}
      {currentPage === 'services' && <ServicesPage onNavigate={navigate} />}
      {currentPage === 'infrastructure' && <InfrastructurePage />}
      {currentPage === 'support' && (
        <SupportPage
          onNavigate={navigate}
          prefillProduct={prefillProduct}
          onClearPrefill={handleClearPrefill}
        />
      )}
      {currentPage === 'about-us' && <AboutUsPage />}
      {currentPage === 'why-choose-us' && (
        <WhyChooseUsPage onNavigate={navigate} />
      )}
      {currentPage === 'contact-us' && <ContactUsPage />}

      <ProductSpecModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleRequestProductQuote}
      />
    </SiteLayout>
  );
}
