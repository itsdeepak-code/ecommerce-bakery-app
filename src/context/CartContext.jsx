import { createContext, useContext, useReducer } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext(null)

// ── Cart Reducer ──────────────────────────────────────────────────────────────
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cartItems.find(
        (item) => item.productId === action.payload.id
      )
      if (existing) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.productId === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return {
        ...state,
        cartItems: [
          ...state.cartItems,
          {
            productId: action.payload.id,
            title: action.payload.title,
            image: action.payload.image,
            price: action.payload.price,
            quantity: 1,
          },
        ],
      }
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.productId !== action.payload
        ),
      }

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      }

    case 'CLEAR_CART':
      return { ...state, cartItems: [] }

    case 'ADD_TO_WISHLIST': {
      const alreadyIn = state.wishlistItems.find(
        (id) => id === action.payload.id
      )
      if (alreadyIn) return state
      return {
        ...state,
        wishlistItems: [...state.wishlistItems, action.payload.id],
      }
    }

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlistItems: state.wishlistItems.filter((id) => id !== action.payload),
      }

    default:
      return state
  }
}

const initialState = {
  cartItems: [],
  wishlistItems: [], // stores product IDs
}

// ── Provider ──────────────────────────────────────────────────────────────────
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product })
    toast.success(`${product.title.slice(0, 20)}... added to cart!`)
  }

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId })
    toast.info('Item removed from cart')
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } })
  }

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const addToWishlist = (product) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: product })
    toast.success('Added to wishlist!')
  }

  const removeFromWishlist = (productId) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId })
    toast.info('Removed from wishlist')
  }

  const isInWishlist = (productId) =>
    state.wishlistItems.includes(productId)

  const cartCount = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems: state.cartItems,
        wishlistItems: state.wishlistItems,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export const useCartContext = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCartContext must be used within CartProvider')
  return context
}
