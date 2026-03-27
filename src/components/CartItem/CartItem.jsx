import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi'
import { formatPrice } from '../../utils/helpers'
import useCart from '../../hooks/useCart'

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart()

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />

      <div className="cart-item-details">
        <h4 className="cart-item-title">{item.title}</h4>
        <p className="cart-item-price">{formatPrice(item.price)}</p>
      </div>

      <div className="cart-item-qty">
        <button
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
          disabled={item.quantity <= 1}
          aria-label="Decrease quantity"
        >
          <FiMinus />
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          <FiPlus />
        </button>
      </div>

      <p className="cart-item-subtotal">
        {formatPrice(item.price * item.quantity)}
      </p>

      <button
        className="cart-item-remove"
        onClick={() => removeFromCart(item.productId)}
        aria-label="Remove item"
      >
        <FiTrash2 />
      </button>
    </div>
  )
}

export default CartItem
