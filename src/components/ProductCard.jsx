import { Link } from 'react-router-dom'
import WishButton from './WishButton.jsx'
import { discountPercent, won } from '../data/price.js'
import '../styles/ProductCard.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

// 하트를 뺀 card 전체가 링크라, 누르면 그 상품의 상세 화면으로 간다.
function ProductCard({ product, listSteps }) {
  const discountRate = discountPercent(product)

  return (
    <div className="product-card-wrap">
      <Link to={`/products/${product.id}`} state={{ listSteps }} className="product-card">
        <span className="product-card__thumb">
          <img
            src={imagePath(product.image)}
            alt=""
            width="400"
            height="400"
            loading="lazy"
          />
        </span>
        <span className="product-card__name">{product.name}</span>
        {/* 할인가가 있으면 정가에 줄을 긋고, 할인가(크게)와 할인율을 옆에 보여 준다 */}
        {discountRate > 0 ? (
          <span className="product-card__price">
            <del className="product-card__price-old">
              <span className="product-card__sr">정가 </span>
              {won(product.price)}
            </del>{' '}
            <span className="product-card__price-now">
              <span className="product-card__sr">할인가 </span>
              {won(product.salePrice)}
            </span>{' '}
            <span className="product-card__rate">
              <span className="product-card__sr">할인율 </span>
              {discountRate}%
            </span>
          </span>
        ) : (
          <span className="product-card__price">{won(product.price)}</span>
        )}
      </Link>
      {/* 링크 안에 버튼을 넣을 수 없어 card 링크 밖에 겹쳐 둔다. 그래서 하트를 눌러도 화면은 바뀌지 않는다 */}
      <div className="product-card__wish">
        <WishButton product={product} />
      </div>
    </div>
  )
}

export default ProductCard
