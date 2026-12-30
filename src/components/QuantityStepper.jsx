import '../styles/QuantityStepper.css'

// 수량 − / + (상품 상세, 장바구니가 같이 쓴다). 1개부터 max(재고)까지만 바뀐다.
// label: 화면 읽기 프로그램용 이름
function QuantityStepper({ label, value, max, onChange }) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button
        type="button"
        className="quantity__step"
        aria-label="수량 줄이기"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className="quantity__count" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="quantity__step"
        aria-label="수량 늘리기"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}

export default QuantityStepper
