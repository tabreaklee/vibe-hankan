import '../styles/ProductCard.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

const won = (price) => `${price.toLocaleString('ko-KR')}원`

// card 전체가 버튼이라 마우스·키보드(Enter, Space) 모두 눌러서 상세 modal 을 연다.
function ProductCard({ product, onSelect }) {
  const onSale = product.salePrice && product.salePrice < product.price

  return (
    <button
      type="button"
      className="product-card"
      aria-haspopup="dialog"
      onClick={(event) => onSelect(product, event.currentTarget)}
    >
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
      {/* 할인가가 있으면 정가에 줄을 긋고, 할인가를 크게 보여 준다 */}
      {onSale ? (
        <span className="product-card__price">
          <del className="product-card__price-old">
            <span className="product-card__sr">정가 </span>
            {won(product.price)}
          </del>
          <span className="product-card__sr">할인가 </span>
          {won(product.salePrice)}
        </span>
      ) : (
        <span className="product-card__price">{won(product.price)}</span>
      )}
    </button>
  )
}

export default ProductCard
