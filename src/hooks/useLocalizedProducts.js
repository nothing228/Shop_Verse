import { useMemo } from 'react';
import { products } from '../data/products.js';
import { getProductSearchText } from '../i18n/translations.js';
import { useLanguage } from '../i18n/LanguageProvider.jsx';

export function useLocalizedProducts(searchQuery, category, sortBy) {
  const { localizeProduct } = useLanguage();

  return useMemo(() => {
    let result = [...products];

    if (category !== 'All') {
      result = result.filter((p) => p.category === category);
    }

    const query = searchQuery.trim().toLowerCase();
    if (query) {
      result = result.filter((p) => getProductSearchText(p).includes(query));
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result.map(localizeProduct);
  }, [searchQuery, category, sortBy, localizeProduct]);
}
