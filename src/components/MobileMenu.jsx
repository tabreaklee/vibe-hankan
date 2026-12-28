import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { Link } from 'react-router-dom'
import { utilMenu, categoryMenu } from '../data/gnb.js'
import { DEAL_MENU, productsPath } from '../data/productTabs.js'
import { scrollToCustomerCenter } from '../data/sections.js'
import '../styles/MobileMenu.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const closeIcon = `${import.meta.env.BASE_URL}images/temp/icon-close.svg`

// 휴대폰(767px 이하)에서 햄버거 버튼을 누르면 오른쪽에서 밀려 나오는 메뉴
// 위: 카테고리 메뉴 / 아래: 유틸 메뉴
// 닫기: X 버튼, 메뉴 밖 어두운 막, 메뉴 항목, Esc 키, 화면이 넓어질 때
// category, pathname: 지금 보고 있는 카테고리 메뉴와 화면 주소 (그 메뉴를 주 색으로)
function MobileMenu({ isOpen, onClose, category, pathname }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    // 열려 있는 동안 뒤 화면이 스크롤되지 않게 하고, X 버튼에 초점을 둔다.
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    // 화면이 768px 이상으로 넓어지면 휴대폰 메뉴는 닫는다.
    const wide = window.matchMedia('(min-width: 768px)')
    const handleWide = (event) => {
      if (event.matches) onClose()
    }

    window.addEventListener('keydown', handleKey)
    wide.addEventListener('change', handleWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
      wide.removeEventListener('change', handleWide)
    }
  }, [isOpen, onClose])

  // 메뉴를 먼저 닫아 뒤 화면의 스크롤을 풀고, footer 고객센터로 내려간다.
  const goToCustomerCenter = () => {
    flushSync(onClose)
    scrollToCustomerCenter()
  }

  return (
    <div className={isOpen ? 'mobile-menu is-open' : 'mobile-menu'}>
      {/* 메뉴 밖 어두운 막: 누르면 닫힌다 */}
      <div className="mobile-menu__overlay" onClick={onClose} aria-hidden="true" />

      <div
        id="mobile-menu"
        className="mobile-menu__drawer"
        role="dialog"
        aria-modal="true"
        aria-label="전체 메뉴"
      >
        <div className="mobile-menu__top">
          <button
            ref={closeBtnRef}
            type="button"
            className="mobile-menu__close"
            aria-label="전체 메뉴 닫기"
            onClick={onClose}
          >
            <img src={closeIcon} alt="" width="24" height="24" />
          </button>
        </div>

        {/* 위: 카테고리 메뉴 (상품 목록 화면의 그 tab 이나 가격대로 이동) */}
        <nav aria-label="카테고리 메뉴">
          <ul className="mobile-menu__cats">
            {categoryMenu.map((item) => (
              <li key={item}>
                <Link
                  to={productsPath(item)}
                  className={
                    item === DEAL_MENU ? 'mobile-menu__cat mobile-menu__cat--deal' : 'mobile-menu__cat'
                  }
                  aria-current={item === category ? 'page' : undefined}
                  onClick={onClose}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 아래: 유틸 메뉴 */}
        <ul className="mobile-menu__util">
          {utilMenu.map((item) => (
            <li key={item.name}>
              {item.to ? (
                <Link
                  to={item.to}
                  className="mobile-menu__util-btn"
                  aria-current={item.to === pathname ? 'page' : undefined}
                  onClick={onClose}
                >
                  {item.name}
                </Link>
              ) : (
                <button type="button" className="mobile-menu__util-btn" onClick={goToCustomerCenter}>
                  {item.name}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default MobileMenu
