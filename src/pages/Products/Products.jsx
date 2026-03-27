import { useEffect } from 'react'
import useProducts from '../../hooks/useProducts'
import useDebounce from '../../hooks/useDebounce'
import SearchBar from '../../components/SearchBar/SearchBar'
import Filters from '../../components/Filters/Filters'
import ProductGrid from '../../components/ProductGrid/ProductGrid'

const TABS = ['all', "men's clothing", "women's clothing", 'electronics', 'jewelery']

const Products = () => {
  const {
    products,
    categories,
    loading,
    error,
    search,
    setSearch,
    activeCategory,
    setActiveCategory,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
  } = useProducts()

  const debouncedSearch = useDebounce(search, 400)

  // debouncedSearch triggers the filter inside useProducts via the search state
  useEffect(() => {
    setSearch(debouncedSearch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  return (
    <div className="page products-page">
      <h1 className="page-title">All Products</h1>

      {/* Search */}
      <div className="search-wrap">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search products..."
        />
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="products-layout">
        {/* Sidebar Filters */}
        <Filters
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          priceRange={priceRange}
          onPriceChange={setPriceRange}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Grid */}
        <div className="products-main">
          {error && <p className="error-msg">{error}</p>}
          <p className="results-count">{products.length} products found</p>
          <ProductGrid products={products} loading={loading} />
        </div>
      </div>
    </div>
  )
}

export default Products
