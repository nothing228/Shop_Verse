import { useEffect } from 'react';
import { useIsMobile } from '../hooks/useMediaQuery.js';
import { useLanguage } from '../i18n/LanguageProvider.jsx';

export default function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  const { t, formatPrice } = useLanguage();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={
          isMobile
            ? 'fixed inset-x-0 bottom-0 z-[70] max-h-[92dvh] animate-slide-up'
            : 'fixed left-1/2 top-1/2 z-[70] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 animate-fade-in'
        }
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        <div
          className={`glass-strong flex max-h-[92dvh] flex-col overflow-hidden ${
            isMobile ? 'rounded-t-3xl border-b-0' : 'rounded-2xl'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {isMobile && (
            <div className="flex shrink-0 justify-center py-3">
              <span className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
            </div>
          )}
          <div className="overflow-y-auto overscroll-contain">
            <img
              src={product.image.replace('/300/200', '/600/400')}
              alt={product.name}
              className="aspect-video w-full object-cover"
            />
            <div className="p-4 pb-6 sm:p-6">
              <span className="rounded-lg bg-primary-100 px-2 py-1 text-xs font-medium text-primary-800 dark:bg-primary-900/50 dark:text-primary-300">
                {product.categoryLabel}
              </span>
              <h2 className="mt-3 text-xl font-bold sm:text-2xl">{product.name}</h2>
              <p className="mt-2 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:text-3xl">
                {formatPrice(product.price)}
              </p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                {product.description}
              </p>
            </div>
          </div>
          <div
            className={`flex shrink-0 gap-3 border-t border-slate-200/50 p-4 dark:border-slate-700/50 ${
              isMobile ? 'safe-bottom flex-col sm:flex-row' : ''
            }`}
          >
            <button type="button" onClick={onClose} className="btn-ghost touch-target flex-1">
              {t('close')}
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="btn-primary touch-target flex-1"
            >
              {t('addToCart')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
