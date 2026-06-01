import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { products } from '../data/products.js';
import { productTranslations, translations } from './translations.js';

const LANG_STORAGE_KEY = 'shopverse-lang';

const LanguageContext = createContext(null);

function getInitialLocale() {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'ru') return stored;
    if (navigator.language?.startsWith('ru')) return 'ru';
    return 'en';
  } catch {
    return 'en';
  }
}

function interpolate(template, vars = {}) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : `{{${key}}}`
  );
}

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(getInitialLocale);

  useEffect(() => {
    localStorage.setItem(LANG_STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'ru' : 'en'));
  }, []);

  const t = useCallback(
    (key, vars) => {
      const keys = key.split('.');
      let value = translations[locale];
      for (const k of keys) {
        value = value?.[k];
      }
      if (typeof value !== 'string') return key;
      return interpolate(value, vars);
    },
    [locale]
  );

  const categoryLabel = useCallback(
    (categoryKey) => translations[locale].categories[categoryKey] ?? categoryKey,
    [locale]
  );

  const localizeProduct = useCallback(
    (product) => {
      if (!product) return product;
      const ru = productTranslations[product.id];
      if (locale === 'ru' && ru) {
        return {
          ...product,
          name: ru.name,
          description: ru.description,
          categoryLabel: categoryLabel(product.category),
        };
      }
      return {
        ...product,
        categoryLabel: categoryLabel(product.category),
      };
    },
    [locale, categoryLabel]
  );

  const formatPrice = useCallback(
    (price) =>
      new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(price),
    [locale]
  );

  const sortOptions = useMemo(
    () => [
      { value: 'default', label: t('sort.default') },
      { value: 'price-asc', label: t('sort.price-asc') },
      { value: 'price-desc', label: t('sort.price-desc') },
    ],
    [t]
  );

  const categoryKeys = useMemo(() => ['All', 'Electronics', 'Clothing', 'Home'], []);

  const localizeCartItem = useCallback(
    (item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return item;
      const localized = localizeProduct(product);
      return { ...item, name: localized.name };
    },
    [localizeProduct]
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t,
      categoryLabel,
      localizeProduct,
      localizeCartItem,
      formatPrice,
      sortOptions,
      categoryKeys,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      t,
      categoryLabel,
      localizeProduct,
      localizeCartItem,
      formatPrice,
      sortOptions,
      categoryKeys,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
