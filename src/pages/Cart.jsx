import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductsStatus from '../components/ProductsStatus.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import { changeCartQuantity, removeFromCart, useCart } from '../data/cart.js'
import { won } from '../data/price.js'
import { useProducts } from '../data/productStore.js'
import { sellingPrice } from '../data/productSort.js'
import '../styles/Cart.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

// 장바구니 화면 (#/cart): 담은 순서대로 보여 주고, 수량을 바꾸면 합계가 바로 바뀐다.
function Cart() {
  const cart = useCart()
  const { status, products } = useProducts()
  const titleRef = useRef(null)
  // 담은 상품이 있는데 상품을 아직 못 불러왔으면 목록 대신 안내를 보여 준다.
  const isWaiting = status !== 'ready' && Object.keys(cart).length > 0
  const items = (isWaiting ? [] : Object.entries(cart)).map(([id, quantity]) => {
    const product = products.find((item) => item.id === id)
    return { product, quantity, amount: sellingPrice(product) * quantity }
  })
  const total = items.reduce((sum, { amount }) => sum + amount, 0)

  // 삭제하면 누른 버튼도 사라지므로, 초점을 제목으로 옮겨 키보드로 이어서 쓸 수 있게 한다.
  const handleRemove = (id) => {
    removeFromCart(id)
    titleRef.current?.focus({ preventScroll: true })
  }

  return (
    <main className="section cart">
      <h1 ref={titleRef} tabIndex={-1} className="section__title cart__title">
        장바구니
      </h1>

      {isWaiting ? (
        <ProductsStatus status={status} />
      ) : items.length === 0 ? (
        <div className="cart__empty">
          <p className="cart__empty-text">장바구니가 비어 있습니다.</p>
          <Link to="/products" className="cart__btn">
            상품 보러 가기
          </Link>
        </div>
      ) : (
        <>
          <ul className="cart__list">
            {items.map(({ product, quantity, amount }) => (
              <li key={product.id} className="cart__item">
                <img
                  className="cart__thumb"
                  src={imagePath(product.image)}
                  alt=""
                  width="80"
                  height="80"
                />
                <div className="cart__info">
                  <div className="cart__row">
                    <Link to={`/products/${product.id}`} className="cart__name">
                      {product.name}
                    </Link>
                    <button
                      type="button"
                      className="cart__remove"
                      aria-label={`${product.name} 삭제`}
                      onClick={() => handleRemove(product.id)}
                    >
                      삭제
                    </button>
                  </div>
                  <div className="cart__row">
                    <QuantityStepper
                      label={`${product.name} 수량`}
                      value={quantity}
                      max={product.stock}
                      onChange={(next) => changeCartQuantity(product, next)}
                    />
                    <strong className="cart__amount">{won(amount)}</strong>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart__summary">
            <p className="cart__total" aria-live="polite">
              <span>합계</span>
              <strong className="cart__total-price">{won(total)}</strong>
            </p>
            <p className="cart__shipping">배송비: 첫 주문 무료, 다음 주문부터 3,000원</p>
            <Link to="/checkout" className="cart__btn cart__btn--order">
              주문하기
            </Link>
          </div>
        </>
      )}
    </main>
  )
}

export default Cart
