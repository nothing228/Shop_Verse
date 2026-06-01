import { useLanguage } from '../i18n/LanguageProvider.jsx';

export function highlightMatch(text, query) {
  if (!query || !query.trim()) return text;

  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="highlight-match">
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

export default function ProductCard({
  product,
  searchQuery,
  onQuickView,
  onAddToCart,
}) {
  const { t, formatPrice } = useLanguage();

  return (
    <article className="group glass flex flex-col overflow-hidden transition-all duration-300 md:hover:scale-[1.02] md:hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[3/2]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover md:transition-transform md:duration-500 md:group-hover:scale-110"
          loading="lazy"
        />
        <span className="absolute left-2 top-2 max-w-[85%] truncate rounded-lg bg-white/90 px-1.5 py-0.5 text-[10px] font-medium text-slate-700 backdrop-blur-sm dark:bg-slate-900/90 dark:text-slate-200 sm:left-3 sm:top-3 sm:px-2 sm:py-1 sm:text-xs">
          {product.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800 dark:text-white sm:text-lg">
          {highlightMatch(product.name, searchQuery)}
        </h3>
        <p className="mt-1 text-base font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          {formatPrice(product.price)}
        </p>
        <p className="mt-1 line-clamp-2 hidden flex-1 text-sm text-slate-500 dark:text-slate-400 sm:mt-2 sm:block">
          {product.description}
        </p>

        <div className="mt-2 flex flex-col gap-1.5 sm:mt-4 sm:flex-row sm:gap-2">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="btn-ghost touch-target flex-1 text-xs sm:text-sm"
          >
            {t('quickView')}
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="btn-primary touch-target flex-1 text-xs sm:text-sm"
          >
            {t('addToCart')}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="glass overflow-hidden">
      <div className="skeleton aspect-[4/3] w-full sm:aspect-[3/2]" />
      <div className="space-y-2 p-2.5 sm:space-y-3 sm:p-4">
        <div className="skeleton h-4 w-3/4 sm:h-5" />
        <div className="skeleton h-6 w-1/2 sm:h-7 sm:w-1/3" />
        <div className="hidden sm:block">
          <div className="skeleton h-4 w-full" />
          <div className="skeleton mt-2 h-4 w-2/3" />
        </div>
        <div className="flex flex-col gap-1.5 pt-1 sm:flex-row sm:gap-2 sm:pt-2">
          <div className="skeleton h-11 flex-1 sm:h-10" />
          <div className="skeleton h-11 flex-1 sm:h-10" />
        </div>
      </div>
    </div>
  );
}
