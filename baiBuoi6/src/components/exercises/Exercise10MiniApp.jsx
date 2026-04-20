import { useState } from 'react'
import { useDispatch } from 'react-redux'
import SectionCard from '../common/SectionCard'
import LoadingSpinner from '../common/LoadingSpinner'
import { AuthProvider, useAuthContext } from '../../contexts/AuthContext'
import { CartProvider, useCartContext } from '../../contexts/CartContext'
import { ProductProvider, useProductContext } from '../../contexts/ProductContext'
import { addNotification } from '../../store/slices/notificationSlice'

function AuthPanel() {
  const { user, login, logout } = useAuthContext()
  const [username, setUsername] = useState('student')
  const dispatch = useDispatch()

  const handleLogin = () => {
    const next = username.trim()
    if (!next) return
    login(next)
    dispatch(addNotification({ type: 'success', message: `Da dang nhap: ${next}` }))
  }

  return (
    <div className="mini-block">
      <h3>AuthContext</h3>
      {user ? (
        <div className="row">
          <span>{user.username}</span>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div className="row">
          <input value={username} onChange={(event) => setUsername(event.target.value)} />
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  )
}

function ProductPanel() {
  const { products, loading, error } = useProductContext()
  const { addToCart } = useCartContext()
  const dispatch = useDispatch()

  const handleAdd = (product) => {
    addToCart({ id: product.id, title: product.title, price: product.price })
    dispatch(addNotification({ type: 'info', message: `Da them ${product.title}` }))
  }

  return (
    <div className="mini-block">
      <h3>ProductContext</h3>
      {loading && <LoadingSpinner />}
      {error && <p className="error-text">{error}</p>}
      <div className="grid-products">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <h4>{product.title}</h4>
            <p>{product.price.toLocaleString('vi-VN')} USD</p>
            <button onClick={() => handleAdd(product)}>Them gio</button>
          </article>
        ))}
      </div>
    </div>
  )
}

function CartPanel() {
  const { items, total, increase, decrease } = useCartContext()

  return (
    <div className="mini-block">
      <h3>CartContext</h3>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id} className="cart-item">
            <span>
              {item.title} x {item.quantity}
            </span>
            <div className="row">
              <button onClick={() => decrease(item.id)}>-</button>
              <button onClick={() => increase(item.id)}>+</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="result-text">Tong: {total.toLocaleString('vi-VN')} USD</p>
    </div>
  )
}

function MiniAppContent() {
  return (
    <div className="mini-grid">
      <AuthPanel />
      <ProductPanel />
      <CartPanel />
    </div>
  )
}

function Exercise10MiniApp() {
  return (
    <SectionCard
      title="Bai 10: Mini App"
      subtitle="Quan ly san pham: Product fetch + Cart global + Auth global + loading/error + notification"
    >
      <AuthProvider>
        <CartProvider>
          <ProductProvider>
            <MiniAppContent />
          </ProductProvider>
        </CartProvider>
      </AuthProvider>
    </SectionCard>
  )
}

export default Exercise10MiniApp
