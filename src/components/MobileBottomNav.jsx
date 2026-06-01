import { useLanguage } from '../i18n/LanguageProvider.jsx';

export default function MobileBottomNav({ cartCount, onOpenCart, onFocusSearch, onScrollHome }) {
  const { t } = useLanguage();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/30 bg-white/85 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 md:hidden safe-bottom"
      aria-label={t('mobileNavAria')}
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-2 pt-1">
        <NavItem
          label={t('navHome')}
          onClick={onScrollHome}
          icon={
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          }
        />
        <NavItem
          label={t('navSearch')}
          onClick={onFocusSearch}
          icon={
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          }
        />
        <NavItem
          label={t('navCart')}
          onClick={onOpenCart}
          badge={cartCount}
          icon={
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          }
        />
      </div>
    </nav>
  );
}

function NavItem({ label, onClick, icon, badge = 0 }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="touch-target flex min-w-[4.5rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-slate-600 transition active:scale-95 active:bg-slate-100/80 dark:text-slate-300 dark:active:bg-slate-800/80"
    >
      <span className="relative">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {icon}
        </svg>
        {badge > 0 && (
          <span className="absolute -right-2 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white">
            {badge > 99 ? '99+' : badge}
          </span>
        )}
      </span>
      <span className="text-[10px] font-medium leading-tight">{label}</span>
    </button>
  );
}
