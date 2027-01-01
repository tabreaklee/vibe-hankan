import { useCallback, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductsStatus from '../components/ProductsStatus.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import Toast from '../components/Toast.jsx'
import { addToCart } from '../data/cart.js'
import { discountPercent, won } from '../data/price.js'
import { useProducts } from '../data/productStore.js'
import { sellingPrice } from '../data/productSort.js'
import { productsPath } from '../data/productTabs.js'
import '../styles/ProductDetail.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

const MAX_RELATED = 4 // 같은 카테고리 상품은 최대 4개
const LOW_STOCK = 5 // 재고가 이 개수 이하면 '남은 수량'으로 알린다

// 상품 상세 화면 (#/products/상품 id)
// 다른 상품으로 바뀌면 key 가 달라져 수량과 toast 가 처음으로 돌아간다.
function ProductDetail() {
  const { id } = useParams()
  const { status, products } = useProducts()
  // 주소로 바로 열면 상품을 다 불러올 때까지 기다린다.
  if (status !== 'ready') {
    return (
      <main className="section simple-page">
        <ProductsStatus status={status} />
      </main>
    )
  }
  const product = products.find((item) => item.id === id)
  if (!product) return <NotFound />
  return <Detail key={product.id} product={product} products={products} />
}

function Detail({ product, products }) {
  const navigate = useNavigate()
  const listSteps = useLocation().state?.listSteps // 상품 목록까지 '뒤로' 몇 번인지
  const [quantity, setQuantity] = useState(1)
  const [toast, setToast] = useState(null)
  const closeToast = useCallback(() => setToast(null), [])

  const soldOut = product.stock === 0
  const discountRate = discountPercent(product)
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, MAX_RELATED)

  // 목록에서 왔으면 보던 목록(가격대·검색어 그대로)으로, 아니면 이 상품의 카테고리 목록으로 간다.
  const goToList = () => {
    if (listSteps) navigate(-listSteps)
    else navigate(productsPath(product.category))
  }

  const changeQuantity = (next) => {
    setQuantity(next)
    closeToast()
  }

  const handleAdd = () => {
    setToast({
      text: addToCart(product, quantity)
        ? '장바구니에 담았어요'
        : `재고가 ${product.stock}개라 ${product.stock}개까지만 담았어요`,
      link: { to: '/cart', name: '장바구니 보기' },
    })
  }

  return (
    <main className="section product-detail">
      <button type="button" className="product-detail__back" onClick={goToList}>
        목록으로
      </button>

      <div className="product-detail__thumb">
        <img src={imagePath(product.image)} alt={product.name} width="800" height="800" />
        {soldOut && <span className="product-detail__soldout">품절</span>}
      </div>

      <div className="product-detail__info">
        {(product.isNew || product.best) && (
          <p className="product-detail__badges">
            {product.isNew && <span className="product-detail__badge product-detail__badge--new">NEW</span>}
            {product.best && <span className="product-detail__badge product-detail__badge--best">BEST</span>}
          </p>
        )}
        <p className="product-detail__category">{product.category}</p>
        <h1 className="product-detail__name">{product.name}</h1>
        <p className="product-detail__price">
          {discountRate > 0 ? (
            <>
              <del className="product-detail__price-old">
                <span className="product-detail__sr">정가 </span>
                {won(product.price)}
              </del>
              <strong className="product-detail__price-now">
                <span className="product-detail__sr">할인가 </span>
                {won(product.salePrice)}
              </strong>
              <span className="product-detail__rate">
                <span className="product-detail__sr">할인율 </span>
                {discountRate}%
              </span>
            </>
          ) : (
            <strong className="product-detail__price-now">{won(product.price)}</strong>
          )}
        </p>
        <p className="product-detail__desc">{product.desc}</p>
      </div>

      {/* 수량·합계·담기: 휴대폰에서는 화면 아래에 붙어 있고, 넓은 화면에서는 상품 정보 아래에 놓인다 */}
      <div className="product-detail__buy">
        <Toast toast={toast} onClose={closeToast} />
        <span className="product-detail__quantity-label">수량</span>
        {/* 1개부터 재고까지. 품절이면 − 와 + 가 모두 비활성이 된다 */}
        <div className="product-detail__quantity">
          <QuantityStepper label="수량" value={quantity} max={product.stock} onChange={changeQuantity} />
        </div>
        {soldOut ? (
          <p className="product-detail__soldout-text">품절된 상품이에요</p>
        ) : (
          <>
            <p className="product-detail__stock">
              {product.stock <= LOW_STOCK ? '남은 수량' : '재고'} {product.stock}개
            </p>
            <p className="product-detail__total" aria-live="polite">
              합계{' '}
              <strong className="product-detail__total-price">
                {won(sellingPrice(product) * quantity)}
              </strong>
            </p>
          </>
        )}
        <button type="button" className="product-detail__add" disabled={soldOut} onClick={handleAdd}>
          {soldOut ? '품절' : '장바구니 담기'}
        </button>
      </div>

      <section className="product-detail__related" aria-labelledby="related-title">
        <h2 id="related-title" className="section__title">
          같은 카테고리 상품
        </h2>
        <ProductGrid products={related} listSteps={listSteps ? listSteps + 1 : undefined} />
      </section>
    </main>
  )
}

export default ProductDetail
