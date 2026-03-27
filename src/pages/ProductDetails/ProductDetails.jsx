import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiStar, FiHeart, FiShoppingCart, FiArrowLeft } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { getProductById } from '../../services/api'
import { useCartContext } from '../../context/CartContext'
import { formatPrice } from '../../utils/helpers'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } =
    useCartContext()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)

  const wishlisted = product ? isInWishlist(product.id) : false

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const res = await getProductById(id)
        setProduct(res.data)
      } catch (err) {
        setError('Product not found.')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) return <div className="page"><p className="loading-text">Loading product...</p></div>
  if (error) return <div className="page"><p className="error-msg">{error}</p></div>
  if (!product) return null

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product)
  }

  const handleWishlist = () => {
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)
  }

  return (
    <div className="page product-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft /> Back
      </button>

      <div className="product-details-grid">
        {/* Image */}
        <div className="product-details-image-wrap">
          <img src={product.image} alt={product.title} className="product-details-image" />
        </div>

        {/* Info */}
        <div className="product-details-info">
          <span className="product-category">{product.category}</span>
          <h1 className="product-details-title">{product.title}</h1>

          {/* Rating */}
          <div className="product-rating">
            <FiStar className="star-icon" />
            <span>{product.rating?.rate}</span>
            <span className="rating-count">({product.rating?.count} reviews)</span>
          </div>

          <p className="product-details-price">{formatPrice(product.price)}</p>

          <p className="product-details-desc">{product.description}</p>

          {/* Quantity */}
          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="qty-controls">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="product-details-actions">
            <button className="btn btn-primary" onClick={handleAddToCart}>
              <FiShoppingCart /> Add to Cart
            </button>
            <button
              className={`btn btn-outline ${wishlisted ? 'wishlisted' : ''}`}
              onClick={handleWishlist}
            >
              {wishlisted ? <FaHeart /> : <FiHeart />}
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
