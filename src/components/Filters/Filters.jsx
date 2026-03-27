const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under $100', value: '0-100' },
  { label: '$100 – $500', value: '100-500' },
  { label: '$500 – $1000', value: '500-1000' },
  { label: '$1000+', value: '1000+' },
]

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
]

const Filters = ({
  categories = [],
  activeCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  sortBy,
  onSortChange,
}) => {
  return (
    <aside className="filters">
      {/* Category Filter */}
      <div className="filter-group">
        <h3 className="filter-title">Categories</h3>
        <ul className="filter-list">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range Filter */}
      <div className="filter-group">
        <h3 className="filter-title">Price Range</h3>
        <ul className="filter-list">
          {PRICE_RANGES.map(({ label, value }) => (
            <li key={value}>
              <button
                className={`filter-btn ${priceRange === value ? 'active' : ''}`}
                onClick={() => onPriceChange(value)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Sort */}
      <div className="filter-group">
        <h3 className="filter-title">Sort By</h3>
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {SORT_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </aside>
  )
}

export default Filters
