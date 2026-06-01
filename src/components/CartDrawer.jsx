import { useLanguage } from '../i18n/LanguageProvider.jsx';
import { useCart } from '../hooks/useCart.jsx';
import { useIsMobile } from '../hooks/useMediaQuery.js';

export default function CartDrawer({ isOpen, onClose }) {
  const { items, totalPrice, updateQuantity, removeItem, clearCart } = useCart();
  const { t, formatPrice, localizeCartItem } = useLanguage();
  const isMobile = useIsMobile();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed z-50 flex flex-col glass-strong shadow-2xl ${
          isMobile
            ? 'inset-x-0 bottom-0 top-auto max-h-[94dvh] w-full animate-slide-up rounded-t-3xl'
            : 'right-0 top-0 h-full w-full max-w-md animate-slide-in'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={t('shoppingCartAria')}
      >
        {isMobile && (
          <div className="flex shrink-0 justify-center py-3">
            <span className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
          </div>
        )}

        <div className="flex items-center justify-between border-b border-slate-200/50 px-4 py-3 dark:border-slate-700/50 sm:px-6 sm:py-4">
          <h2 className="text-lg font-bold sm:text-xl">{t('yourCart')}</h2>
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost touch-target flex h-10 w-10 items-center justify-center !p-0"
            aria-label={t('closeCartAria')}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
          {items.length === 0 ? (
            <div className="flex min-h-[12rem] flex-col items-center justify-center text-center text-slate-500">
              <svg className="mb-4 h-16 w-16 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <p>{t('cartEmpty')}</p>
            </div>
          ) : (
            <ul className="space-y-3 sm:space-y-4">
              {items.map((rawItem) => {
                const item = localizeCartItem(rawItem);
                return (
                  <li
                    key={item.id}
                    className="flex gap-3 rounded-xl border border-slate-200/50 bg-white/50 p-3 dark:border-slate-700/50 dark:bg-slate-800/50 sm:gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-lg object-cover sm:h-20 sm:w-20"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="line-clamp-2 text-sm font-medium sm:line-clamp-1">{item.name}</h3>
                      <p className="text-primary-600 dark:text-primary-400 text-sm font-semibold sm:text-base">
                        {formatPrice(item.price)}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="touch-target flex h-9 w-9 items-center justify-center rounded-lg bg-slate-200/80 text-lg font-medium hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 sm:h-8 sm:w-8"
                            aria-label={t('decreaseQtyAria')}
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="touch-target flex h-9 w-9 items-center justify-center rounded-lg bg-slate-200/80 text-lg font-medium hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 sm:h-8 sm:w-8"
                            aria-label={t('increaseQtyAria')}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="touch-target text-sm text-red-500 hover:text-red-600"
                        >
                          {t('remove')}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="safe-bottom shrink-0 border-t border-slate-200/50 px-4 py-4 dark:border-slate-700/50 sm:px-6">
            <div className="mb-4 flex justify-between text-lg font-semibold">
              <span>{t('total')}</span>
              <span className="text-primary-600 dark:text-primary-400">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <button type="button" className="btn-primary touch-target w-full">
              {t('checkout')}
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="btn-ghost touch-target mt-2 w-full text-sm text-red-500"
            >
              {t('clearCart')}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
