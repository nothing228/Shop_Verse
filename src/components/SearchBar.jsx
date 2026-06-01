import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageProvider.jsx';

export default function SearchBar({ value, onChange }) {
  const { t } = useLanguage();
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [localValue, value, onChange]);

  const handleChange = (e) => {
    const next = e.target.value;
    setLocalValue(next);
    if (next === '') {
      onChange('');
    }
  };

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className="relative w-full max-w-md">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </span>
      <input
        id="main-search"
        type="search"
        value={localValue}
        onChange={handleChange}
        placeholder={t('searchPlaceholder')}
        className="w-full rounded-xl border border-white/50 bg-white/70 py-3 pl-10 pr-10 text-base shadow-inner backdrop-blur-sm transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 dark:border-white/10 dark:bg-slate-800/70 dark:text-white sm:py-2.5 sm:text-sm"
        aria-label={t('searchAria')}
        enterKeyHint="search"
        autoComplete="off"
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-200/80 hover:text-slate-600 dark:hover:bg-slate-600 dark:hover:text-slate-200"
          aria-label={t('clearSearchAria')}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
