import { useState, useEffect } from 'react'
import { getProducts, getCategories, getProductsByCategory } from '../services/api'
import { sortProducts, filterByPrice } from '../utils/helpers'

const useProducts = () => {
  const [allProducts, setAllProducts] = useState([])
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState('all')

  // Fetch all products + categories on mount
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [prodRes, catRes] = await Promise.all([
          getProducts(),
          getCategories(),
        ])
        setAllProducts(prodRes.data)
        setCategories(['all', ...catRes.data])
      } catch (err) {
        setError('Failed to fetch products. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Re-filter whenever filter state changes
  useEffect(() => {
    let filtered = [...allProducts]

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === activeCategory)
    }

    // Search filter
    if (search.trim()) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Price filter
    if (priceRange !== 'all') {
      filtered = filterByPrice(filtered, priceRange)
    }

    // Sort
    filtered = sortProducts(filtered, sortBy)

    setProducts(filtered)
  }, [allProducts, activeCategory, search, sortBy, priceRange])

  const fetchByCategory = async (category) => {
    setActiveCategory(category)
  }

  return {
    products,
    categories,
    loading,
    error,
    search,
    setSearch,
    activeCategory,
    setActiveCategory: fetchByCategory,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
  }
}

export default useProducts
