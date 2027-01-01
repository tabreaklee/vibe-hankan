import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductsStatus from '../components/ProductsStatus.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import Toast from '../components/Toast.jsx'
import {
  changeCartQuantity,
  removeFromCart,
  restoreToCart,
  useCart,
  useReducedIds,
} from '../data/cart.js'
import { won } from '../data/price.js'
import { useProducts } from '../data/productStore.js'
import { sellingPrice } from '../data/productSort.js'
import '../styles/Cart.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

// 장바구니 화면 (#/cart): 담은 순서대로 보여 주고, 수량을 바꾸거나 삭제하면 합계가 바로 바뀐다.
function Cart() {
  const cart = useCart()
  const reducedIds = useReducedIds()
  const { status, products } = useProducts()
  const titleRef = useRef(null)
  const [toast, setToast] = useState(null)
  const closeToast = useCallback(() => setToast(null), [])

  // 담은 상품이 있는데 상품을 아직 못 불러왔으면 목록 대신 안내를 보여 준다.
  const isWaiting = status !== 'ready' && Object.keys(cart).length > 0
  const items = (isWaiting ? [] : Object.entries(cart)).map(([id, quantity]) => {
    const product = products.find((item) => item.id === id)
    const price = sellingPrice(product)
    return { product, quantity, price, amount: price * quantity, soldOut: product.stock === 0 }
  })
  const buyable = items.filter(({ soldOut }) => !soldOut) // 품절된 상품은 합계에서 뺀다
  const total = buyable.reduce((sum, { amount }) => sum + amount, 0)

  // 누른 버튼이 사라지므로, 초점을 제목으로 옮겨 키보드로 이어서 쓸 수 있게 한다.
  const focusTitle = () => titleRef.current?.focus({ preventScroll: true })

  const handleRemove = (id, quantity, index) => {
    removeFromCart(id)
    setToast({
      text: '삭제했어요',
      action: {
        name: '되돌리기',
        onClick: () => {
          restoreToCart(id, quantity, index)
          closeToast()
          focusTitle()
        },
      },
    })
    focusTitle()
  }

  return (
    <main className={items.length > 0 ? 'section cart cart--filled' : 'section cart'}>
      <h1 ref={titleRef} tabIndex={-1} className="section__title cart__title">
        장바구니
      </h1>

      {isWaiting && <ProductsStatus status={status} />}

      {!isWaiting && items.length === 0 && (
        <div className="cart__empty">
          <p className="cart__empty-text">장바구니가 비어 있어요</p>
          <Link to="/products" className="cart__btn">
            상품 보러 가기
          </Link>
        </div>
      )}

      {items.length > 0 && (
        <ul className="cart__list">
          {items.map(({ product, quantity, price, amount, soldOut }, index) => (
            <li key={product.id} className="cart__item">
              <div className="cart__thumb">
                <img src={imagePath(product.image)} alt="" width="80" height="80" />
                {soldOut && <span className="cart__soldout">품절</span>}
              </div>
              <div className="cart__info">
                <Link to={`/products/${product.id}`} className="cart__name">
                  {product.name}
                </Link>
                <p className="cart__price">{won(price)}</p>
                {soldOut && <p className="cart__notice">품절되어 합계에서 뺐습니다.</p>}
                {!soldOut && reducedIds.includes(product.id) && (
                  <p className="cart__notice">
                    재고가 {product.stock}개라 {product.stock}개로 줄였습니다.
                  </p>
                )}
              </div>
              {!soldOut && (
                <>
                  <div className="cart__quantity">
                    <QuantityStepper
                      label={`${product.name} 수량`}
                      value={quantity}
                      max={product.stock}
                      onChange={(next) => changeCartQuantity(product, next)}
                    />
                  </div>
                  <strong className="cart__amount">{won(amount)}</strong>
                </>
              )}
              <button
                type="button"
                className="cart__remove"
                aria-label={`${product.name} 삭제`}
                onClick={() => handleRemove(product.id, quantity, index)}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* 합계와 주문하기: 휴대폰에서는 화면 아래에 붙어 있다. 마지막 상품을 삭제해도 toast 가 남도록 상자는 항상 둔다 */}
      <div className="cart__bottom">
        <Toast toast={toast} onClose={closeToast} />
        {items.length > 0 && (
          <div className="cart__summary">
            <p className="cart__total" aria-live="polite">
              <span>상품 금액 합계</span>
              <strong className="cart__total-price">{won(total)}</strong>
            </p>
            <p className="cart__shipping">배송비: 첫 주문 무료, 다음 주문부터 3,000원</p>
            {buyable.length > 0 ? (
              <Link to="/checkout" className="cart__btn cart__btn--order">
                주문하기
              </Link>
            ) : (
              <button type="button" className="cart__btn cart__btn--order" disabled>
                주문하기
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
