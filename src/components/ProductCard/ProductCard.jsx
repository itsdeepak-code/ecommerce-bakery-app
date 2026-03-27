import { Link } from 'react-router-dom'
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { useCartContext } from '../../context/CartContext'
import { formatPrice, truncateText } from '../../utils/helpers'

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } =
    useCartContext()

  const wishlisted = isInWishlist(product.id)

  const handleWishlist = (e) => {
    e.preventDefault()
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  return (
    <div className="product-card">
      {/* Wishlist toggle */}
      <button
        className={`wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
        onClick={handleWishlist}
        aria-label="Toggle wishlist"
      >
        {wishlisted ? <FaHeart /> : <FiHeart />}
      </button>

      {/* Product image */}
      <Link to={`/products/${product.id}`} className="product-image-link">
        <div className="product-image-wrap">
          <img src={product.image} alt={product.title} className="product-image" />
        </div>
      </Link>

      {/* Info */}
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-title">{truncateText(product.title, 50)}</h3>
        </Link>

        {/* Rating */}
        <div className="product-rating">
          <FiStar className="star-icon" />
          <span>{product.rating?.rate}</span>
          <span className="rating-count">({product.rating?.count})</span>
        </div>

        {/* Price + Cart */}
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
