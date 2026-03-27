import { Link } from 'react-router-dom'
import { FiHeart } from 'react-icons/fi'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import useWishlist from '../../hooks/useWishlist'

const Wishlist = () => {
  const { wishlistProducts, loading } = useWishlist()

  if (!loading && !wishlistProducts.length) {
    return (
      <div className="page empty-page">
        <FiHeart className="empty-icon" />
        <h2>Your wishlist is empty</h2>
        <p>Save products you love to revisit them later.</p>
        <Link to="/products" className="btn btn-primary">
          Explore Products
        </Link>
      </div>
    )
  }

  return (
    <div className="page wishlist-page">
      <h1 className="page-title">My Wishlist</h1>
      <p className="results-count">{wishlistProducts.length} saved items</p>
      <ProductGrid products={wishlistProducts} loading={loading} />
    </div>
  )
}

export default Wishlist
