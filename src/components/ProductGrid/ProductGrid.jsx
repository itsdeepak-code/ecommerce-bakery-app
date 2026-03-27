import ProductCard from '../ProductCard/ProductCard'

const ProductGrid = ({ products = [], loading = false }) => {
  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="product-card skeleton" />
        ))}
      </div>
    )
  }

  if (!products.length) {
    return (
      <div className="empty-state">
        <p>No products found.</p>
      </div>
    )
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid
