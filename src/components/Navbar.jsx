import { useLanguage } from '../i18n/LanguageProvider.jsx';
import SearchBar from './SearchBar.jsx';

export default function Navbar({
  searchQuery,
  onSearchChange,
  isDark,
  onToggleTheme,
  cartCount,
  onOpenCart,
}) {
  const { t, locale, toggleLocale } = useLanguage();

  return (
    <header className="sticky top-0 z-40 glass-strong safe-top">
      <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <a href="#" className="flex min-w-0 items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-base font-bold text-white shadow-md sm:h-10 sm:w-10 sm:text-lg">
              S
            </span>
            <span className="truncate text-lg font-bold tracking-tight text-slate-800 dark:text-white sm:text-xl">
              Shop<span className="text-primary-600 dark:text-primary-400">Verse</span>
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2 md:hidden">
            <LangButton locale={locale} onToggle={toggleLocale} />
            <ThemeButton isDark={isDark} onToggle={onToggleTheme} t={t} />
          </div>
        </div>

        <div className="w-full sm:mx-6 sm:max-w-xl sm:flex-1">
          <SearchBar value={searchQuery} onChange={onSearchChange} />
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <LangButton locale={locale} onToggle={toggleLocale} />
          <ThemeButton isDark={isDark} onToggle={onToggleTheme} t={t} />
          <CartButton count={cartCount} onClick={onOpenCart} t={t} />
        </div>
      </nav>
    </header>
  );
}

function LangButton({ locale, onToggle }) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onToggle}
      className="btn-ghost touch-target flex h-10 min-w-[2.5rem] items-center justify-center px-2 text-sm font-semibold"
      aria-label={t('langSwitchAria')}
      title={locale === 'en' ? 'Русский' : 'English'}
    >
      {locale === 'en' ? 'RU' : 'EN'}
    </button>
  );
}

function ThemeButton({ isDark, onToggle, t }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="btn-ghost touch-target flex h-10 w-10 items-center justify-center !p-0"
      aria-label={isDark ? t('themeLightAria') : t('themeDarkAria')}
    >
      {isDark ? (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ) : (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      )}
    </button>
  );
}

function CartButton({ count, onClick, t }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="btn-ghost touch-target relative flex h-10 w-10 items-center justify-center !p-0"
      aria-label={t('cartAria', { count })}
    >
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary-600 px-1 text-xs font-bold text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}
