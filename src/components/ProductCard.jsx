import '../styles/ProductCard.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__thumb">
        <img
          src={imagePath(product.image)}
          alt={product.name}
          width="400"
          height="400"
          loading="lazy"
        />
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__price">
        {product.price.toLocaleString('ko-KR')}원
      </p>
    </article>
  )
}

export default ProductCard
