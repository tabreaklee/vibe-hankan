import '../styles/ProductCard.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

// card 전체가 버튼이라 마우스·키보드(Enter, Space) 모두 눌러서 상세 modal 을 연다.
function ProductCard({ product, onSelect }) {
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
      <span className="product-card__price">
        {product.price.toLocaleString('ko-KR')}원
      </span>
    </button>
  )
}

export default ProductCard
