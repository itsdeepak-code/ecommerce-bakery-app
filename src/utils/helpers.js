// Format price to 2 decimal places with currency symbol
export const formatPrice = (price) => `$${Number(price).toFixed(2)}`

// Calculate tax (10%)
export const calculateTax = (subtotal) => subtotal * 0.1

// Calculate cart subtotal
export const calculateSubtotal = (cartItems) =>
  cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

// Calculate cart total (subtotal + tax)
export const calculateTotal = (cartItems) => {
  const subtotal = calculateSubtotal(cartItems)
  const tax = calculateTax(subtotal)
  return subtotal + tax
}

// Truncate long text
export const truncateText = (text, maxLength = 80) =>
  text.length > maxLength ? `${text.slice(0, maxLength)}...` : text

// Sort products
export const sortProducts = (products, sortBy) => {
  const sorted = [...products]
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating':
      return sorted.sort((a, b) => b.rating.rate - a.rating.rate)
    case 'newest':
      return sorted.sort((a, b) => b.id - a.id)
    default:
      return sorted
  }
}

// Filter products by price range
export const filterByPrice = (products, range) => {
  switch (range) {
    case '0-100':
      return products.filter((p) => p.price <= 100)
    case '100-500':
      return products.filter((p) => p.price > 100 && p.price <= 500)
    case '500-1000':
      return products.filter((p) => p.price > 500 && p.price <= 1000)
    case '1000+':
      return products.filter((p) => p.price > 1000)
    default:
      return products
  }
}
