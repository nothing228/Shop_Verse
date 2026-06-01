import { useLanguage } from '../i18n/LanguageProvider.jsx';
import ProductCard, { ProductCardSkeleton } from './ProductCard.jsx';

export default function ProductGrid({
  products,
  searchQuery,
  isLoading,
  onQuickView,
  onAddToCart,
}) {
  const { t } = useLanguage();

  const gridClass =
    'grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  if (isLoading) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="glass col-span-2 flex flex-col items-center justify-center px-4 py-12 text-center sm:col-span-full sm:px-6 sm:py-16">
        <svg
          className="mb-4 h-14 w-14 text-slate-300 dark:text-slate-600 sm:h-16 sm:w-16"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-xl">
          {t('noProductsTitle')}
        </h3>
        <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
          {searchQuery
            ? t('noResultsSearch', { query: searchQuery })
            : t('noResultsFilter')}
        </p>
      </div>
    );
  }

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          searchQuery={searchQuery}
          onQuickView={onQuickView}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
