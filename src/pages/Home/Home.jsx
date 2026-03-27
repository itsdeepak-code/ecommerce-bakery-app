import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../../services/api'
import ProductGrid from '../../components/ProductGrid/ProductGrid'

const Home = () => {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true)
      try {
        const res = await getProducts()
        // Show first 8 as featured
        setFeatured(res.data.slice(0, 8))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  return (
    <div className="page home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover Amazing Products</h1>
          <p className="hero-subtitle">
            Shop the latest trends in electronics, fashion, jewelry and more.
          </p>
          <Link to="/products" className="btn btn-primary">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="view-all-link">
            View All →
          </Link>
        </div>
        <ProductGrid products={featured} loading={loading} />
      </section>
    </div>
  )
}

export default Home
