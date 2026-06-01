import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CategoryFilters from './components/CategoryFilters.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import ProductModal from './components/ProductModal.jsx';
import { products } from './data/products.js';
import { useLocalizedProducts } from './hooks/useLocalizedProducts.js';
import { useCart } from './hooks/useCart.jsx';
import { useLanguage } from './i18n/LanguageProvider.jsx';

const THEME_STORAGE_KEY = 'shopverse-theme';

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

export default function App() {
  const { addItem, itemCount } = useCart();
  const { t, locale, categoryLabel, sortOptions, categoryKeys } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const filteredProducts = useLocalizedProducts(searchQuery, category, sortBy);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [searchQuery, category, sortBy, locale]);

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleOpenCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const handleQuickView = useCallback((product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const handleAddToCart = useCallback(
    (product) => {
      addItem(product, 1);
    },
    [addItem]
  );

  const handleScrollHome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFocusSearch = useCallback(() => {
    const input = document.getElementById('main-search');
    if (input) {
      input.focus({ preventScroll: false });
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className="app-shell min-h-screen">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        cartCount={itemCount}
        onOpenCart={handleOpenCart}
      />

      <main id="main-content" className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <section className="mb-5 text-center sm:mb-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            {t('heroTitle')}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 sm:mt-2 sm:text-base">
            {t('heroSubtitle')}
          </p>
        </section>

        <section className="mb-5 flex flex-col gap-3 sm:mb-6 sm:gap-4 md:flex-row md:items-center md:justify-between">
          <CategoryFilters
            categories={categoryKeys}
            activeCategory={category}
            categoryLabel={categoryLabel}
            onSelect={setCategory}
          />

          <div className="flex items-center gap-2 md:shrink-0">
            <label
              htmlFor="sort"
              className="shrink-0 text-sm font-medium text-slate-600 dark:text-slate-400"
            >
              {t('sortLabel')}
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass touch-target min-h-[44px] flex-1 rounded-xl border-0 px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-400 md:flex-none md:px-4"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        {!isLoading && (
          <p className="mb-3 text-xs text-slate-500 dark:text-slate-400 sm:mb-4 sm:text-sm">
            {t('showingCount', { count: filteredProducts.length, total: products.length })}
            {searchQuery && (
              <span>
                {' '}
                {t('showingFor')}{' '}
                &quot;
                <span className="font-medium text-primary-600 dark:text-primary-400">
                  {searchQuery}
                </span>
                &quot;
              </span>
            )}
          </p>
        )}

        <ProductGrid
          products={filteredProducts}
          searchQuery={searchQuery}
          isLoading={isLoading}
          onQuickView={handleQuickView}
          onAddToCart={handleAddToCart}
        />
      </main>

      <CartDrawer isOpen={isCartOpen} onClose={handleCloseCart} />

      <ProductModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />

      <MobileBottomNav
        cartCount={itemCount}
        onOpenCart={handleOpenCart}
        onFocusSearch={handleFocusSearch}
        onScrollHome={handleScrollHome}
      />
    </div>
  );
}
