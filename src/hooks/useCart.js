import { useCartContext } from '../context/CartContext'
import { calculateSubtotal, calculateTax, calculateTotal } from '../utils/helpers'

const useCart = () => {
  const {
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCartContext()

  const subtotal = calculateSubtotal(cartItems)
  const tax = calculateTax(subtotal)
  const total = calculateTotal(cartItems)

  return {
    cartItems,
    cartCount,
    subtotal,
    tax,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
}

export default useCart
