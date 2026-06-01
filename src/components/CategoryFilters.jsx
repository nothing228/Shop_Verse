export default function CategoryFilters({ categories, activeCategory, categoryLabel, onSelect }) {
  return (
    <>
      <div className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 snap-x snap-mandatory md:hidden">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`snap-start shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-all touch-target ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-md'
                : 'glass'
            }`}
          >
            {categoryLabel(cat)}
          </button>
        ))}
      </div>

      <div className="hidden flex-wrap gap-2 md:flex">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-md'
                : 'glass hover:scale-[1.02]'
            }`}
          >
            {categoryLabel(cat)}
          </button>
        ))}
      </div>
    </>
  );
}
