import { useState, useEffect } from 'react'
import { useCartContext } from '../context/CartContext'
import { getProductById } from '../services/api'

const useWishlist = () => {
  const { wishlistItems, addToWishlist, removeFromWishlist, isInWishlist } =
    useCartContext()

  const [wishlistProducts, setWishlistProducts] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch full product details for wishlist IDs
  useEffect(() => {
    if (!wishlistItems.length) {
      setWishlistProducts([])
      return
    }
    const fetchWishlistProducts = async () => {
      setLoading(true)
      try {
        const results = await Promise.all(
          wishlistItems.map((id) => getProductById(id))
        )
        setWishlistProducts(results.map((r) => r.data))
      } catch (err) {
        console.error('Failed to fetch wishlist products', err)
      } finally {
        setLoading(false)
      }
    }
    fetchWishlistProducts()
  }, [wishlistItems])

  return {
    wishlistProducts,
    wishlistItems,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  }
}

export default useWishlist
