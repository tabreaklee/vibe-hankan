import { useState } from 'react'
import '../styles/TopBanner.css'

const STORAGE_KEY = 'hankan-top-banner-closed'

// 브라우저 설정에 따라 session storage 를 못 쓸 수도 있으므로, 그때는 기억만 하지 않고 넘어간다.
const readClosed = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

const saveClosed = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // 저장하지 못해도 띠배너는 닫힌다.
  }
}

// GNB 위 띠배너. X 를 누르면 사라지고, 새로고침해도 다시 나오지 않는다. (브라우저 탭을 닫으면 초기화)
function TopBanner() {
  const [isClosed, setIsClosed] = useState(readClosed)

  const handleClose = () => {
    saveClosed()
    setIsClosed(true)
  }

  if (isClosed) return null

  return (
    <aside className="top-banner" aria-label="혜택 안내">
      <div className="top-banner__inner">
        <p className="top-banner__text">
          <span className="top-banner__move">첫 주문은 배송비가 무료입니다</span>
        </p>
        <button
          type="button"
          className="top-banner__close"
          aria-label="띠배너 닫기"
          onClick={handleClose}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </aside>
  )
}

export default TopBanner
