import { Link } from 'react-router-dom'
import { FiShoppingBag } from 'react-icons/fi'
import CartItem from '../../components/CartItem/CartItem'
import useCart from '../../hooks/useCart'
import { formatPrice } from '../../utils/helpers'

const Cart = () => {
  const { cartItems, subtotal, tax, total, clearCart } = useCart()

  if (!cartItems.length) {
    return (
      <div className="page empty-page">
        <FiShoppingBag className="empty-icon" />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="page cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <button className="btn btn-ghost" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items">
          {cartItems.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block">
            Proceed to Checkout
          </Link>
          <Link to="/products" className="btn btn-outline btn-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
