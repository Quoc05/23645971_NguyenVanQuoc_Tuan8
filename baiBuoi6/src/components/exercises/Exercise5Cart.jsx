import { useDispatch, useSelector } from 'react-redux'
import SectionCard from '../common/SectionCard'
import { products } from '../../data/products'
import { addProduct, decreaseQuantity, increaseQuantity } from '../../store/slices/cartSlice'

function Exercise5Cart() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <SectionCard title="Bai 5: Cart" subtitle="Them vao gio, tang/giam so luong, tinh tong tien">
      <div className="grid-products">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.price.toLocaleString('vi-VN')} VND</p>
            <button onClick={() => dispatch(addProduct({ id: product.id, title: product.name, price: product.price }))}>
              Them vao gio
            </button>
          </article>
        ))}
      </div>

      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.id} className="cart-item">
            <span>
              {item.title} x {item.quantity}
            </span>
            <div className="row">
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="result-text">Tong tien: {total.toLocaleString('vi-VN')} VND</p>
    </SectionCard>
  )
}

export default Exercise5Cart
