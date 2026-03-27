import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import useCart from '../../hooks/useCart'
import { formatPrice } from '../../utils/helpers'

// ── Validation Schema ─────────────────────────────────────────────────────────
const schema = yup.object({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup
    .string()
    .matches(/^\d{4,6}$/, 'Invalid zip code')
    .required('Zip code is required'),
  cardNumber: yup
    .string()
    .matches(/^\d{16}$/, 'Card number must be 16 digits')
    .required('Card number is required'),
  expiry: yup
    .string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Format: MM/YY')
    .required('Expiry is required'),
  cvv: yup
    .string()
    .matches(/^\d{3,4}$/, 'Invalid CVV')
    .required('CVV is required'),
})

const Checkout = () => {
  const { cartItems, subtotal, tax, total, clearCart } = useCart()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async (data) => {
    // Simulate order processing
    await new Promise((r) => setTimeout(r, 1500))
    clearCart()
    toast.success('Order placed successfully! 🎉')
    navigate('/')
  }

  if (!cartItems.length) {
    return (
      <div className="page empty-page">
        <h2>Nothing to checkout</h2>
        <p>Add items to your cart first.</p>
      </div>
    )
  }

  return (
    <div className="page checkout-page">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-layout">
        {/* Form */}
        <form className="checkout-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Shipping */}
          <section className="form-section">
            <h2 className="form-section-title">Shipping Information</h2>

            <div className="form-group">
              <label>Full Name</label>
              <input {...register('fullName')} placeholder="John Doe" />
              {errors.fullName && <span className="field-error">{errors.fullName.message}</span>}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input {...register('email')} type="email" placeholder="john@example.com" />
              {errors.email && <span className="field-error">{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label>Address</label>
              <input {...register('address')} placeholder="123 Main St" />
              {errors.address && <span className="field-error">{errors.address.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input {...register('city')} placeholder="Mumbai" />
                {errors.city && <span className="field-error">{errors.city.message}</span>}
              </div>
              <div className="form-group">
                <label>Zip Code</label>
                <input {...register('zipCode')} placeholder="400001" />
                {errors.zipCode && <span className="field-error">{errors.zipCode.message}</span>}
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="form-section">
            <h2 className="form-section-title">Payment Details</h2>

            <div className="form-group">
              <label>Card Number</label>
              <input {...register('cardNumber')} placeholder="1234567890123456" maxLength={16} />
              {errors.cardNumber && <span className="field-error">{errors.cardNumber.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Expiry (MM/YY)</label>
                <input {...register('expiry')} placeholder="12/26" />
                {errors.expiry && <span className="field-error">{errors.expiry.message}</span>}
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input {...register('cvv')} placeholder="123" maxLength={4} />
                {errors.cvv && <span className="field-error">{errors.cvv.message}</span>}
              </div>
            </div>
          </section>

          <button className="btn btn-primary btn-block" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Placing Order...' : `Place Order — ${formatPrice(total)}`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>

          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item.productId} className="checkout-item">
                <img src={item.image} alt={item.title} className="checkout-item-img" />
                <div className="checkout-item-details">
                  <p className="checkout-item-title">{item.title}</p>
                  <p className="checkout-item-meta">
                    {formatPrice(item.price)} × {item.quantity}
                  </p>
                </div>
                <p className="checkout-item-total">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="summary-divider" />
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
        </div>
      </div>
    </div>
  )
}

export default Checkout
