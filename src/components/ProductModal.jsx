import { useEffect, useRef } from 'react'
import '../styles/ProductModal.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/products/${file}`
const closeIcon = `${import.meta.env.BASE_URL}images/temp/icon-close.svg`

const won = (price) => `${price.toLocaleString('ko-KR')}원`

// 상품 card 를 누르면 뜨는 상세 정보 modal
// 닫기: X 버튼, 바깥 어두운 배경, Esc 키
// 열리면 X 버튼에 초점, 닫히면 눌렀던 card 로 초점이 돌아간다.
function ProductModal({ product, onClose, returnFocusTo }) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    // 닫힐 때 초점을 돌려줄 곳: 눌렀던 card (없으면 열기 직전에 초점이 있던 곳)
    const opener = returnFocusTo ?? document.activeElement

    // 열려 있는 동안 뒤 화면이 스크롤되지 않게 하고, X 버튼에 초점을 둔다.
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      // Tab 키로 움직일 때 초점이 modal 밖(뒤 화면)으로 나가지 않게 한다.
      if (event.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
      opener?.focus()
    }
  }, [onClose, returnFocusTo])

  const soldOut = product.stock === 0
  const onSale = product.salePrice && product.salePrice < product.price
  const titleId = `product-modal-title-${product.id}`

  return (
    <div className="product-modal">
      {/* 바깥 어두운 배경: 누르면 닫힌다 */}
      <div className="product-modal__overlay" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        className="product-modal__box"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="product-modal__close"
          aria-label="상세 정보 닫기"
          onClick={onClose}
        >
          <img src={closeIcon} alt="" width="24" height="24" />
        </button>

        <div className="product-modal__thumb">
          <img src={imagePath(product.image)} alt={product.name} width="1024" height="1024" />
          {soldOut && <span className="product-modal__soldout">품절</span>}
        </div>

        <div className="product-modal__body">
          {(product.isNew || product.best) && (
            <p className="product-modal__badges">
              {product.isNew && <span className="product-modal__badge product-modal__badge--new">NEW</span>}
              {product.best && <span className="product-modal__badge product-modal__badge--best">BEST</span>}
            </p>
          )}

          <p className="product-modal__category">{product.category}</p>
          <h2 id={titleId} className="product-modal__name">
            {product.name}
          </h2>

          <p className="product-modal__price">
            {onSale ? (
              <>
                <del className="product-modal__price-old">
                  <span className="product-modal__sr">정가 </span>
                  {won(product.price)}
                </del>
                <strong className="product-modal__price-now">
                  <span className="product-modal__sr">할인가 </span>
                  {won(product.salePrice)}
                </strong>
              </>
            ) : (
              <strong className="product-modal__price-now">{won(product.price)}</strong>
            )}
          </p>

          <p className="product-modal__desc">{product.desc}</p>

          <p className={soldOut ? 'product-modal__stock is-soldout' : 'product-modal__stock'}>
            {soldOut ? '품절' : `재고 ${product.stock}개`}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
