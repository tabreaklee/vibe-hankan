import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { utilMenu, categoryMenu, iconMenu } from '../data/gnb.js'
import { currentCategory, DEAL_MENU, productsPath } from '../data/productTabs.js'
import { SEARCH_ID, scrollToCustomerCenter } from '../data/sections.js'
import { useCartCount } from '../data/cart.js'
import { useWishIds } from '../data/wishlist.js'
import CountBadge from './CountBadge.jsx'
import MobileMenu from './MobileMenu.jsx'
import '../styles/Header.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/temp/${file}`

// 1,000원 코너는 강조 색으로 보여 준다.
const catClassName = (item) =>
  item === DEAL_MENU ? 'header__cat header__cat--deal' : 'header__cat'

// 카테고리 메뉴는 상품 목록 화면의 그 tab 으로, 1,000원 코너는 가격대 1,000원으로 이동한다.
// 검색 아이콘은 상품 목록 화면의 검색창으로 간다.
// 유틸 메뉴와 찜·장바구니 아이콘은 gnb.js 의 주소(to)로 이동하고, 고객센터는 footer 로 내려간다.
// 지금 보고 있는 화면의 메뉴는 aria-current 를 붙여 주 색으로 보여 준다.
function Header() {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const category = currentCategory(pathname, search) // 지금 보고 있는 카테고리 메뉴
  const wishCount = useWishIds().length // 찜한 상품 개수
  const cartCount = useCartCount() // 장바구니에 담은 수량
  const [isScrolled, setIsScrolled] = useState(false) // 스크롤을 내렸는지 (그림자)
  const [isMenuOpen, setIsMenuOpen] = useState(false) // 휴대폰 메뉴가 열렸는지

  // 찜·장바구니 아이콘의 숫자는 실제로 찜한 개수와 담은 수량으로 바꾼다.
  const counts = { 찜: wishCount, 장바구니: cartCount }
  const icons = iconMenu.map((item) => ({ ...item, count: counts[item.label] }))

  // 스크롤을 조금이라도 내리면 header 아래에 그림자를 넣는다.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 닫기 함수는 한 번만 만든다. (다시 그릴 때마다 새로 만들면 메뉴의 초점이 X 로 계속 돌아간다)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  // 메인 화면에서 로고를 누르면 맨 위로 올라간다. (다른 화면에서는 메인으로 이동)
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 검색 아이콘: 상품 목록 화면으로 가서 검색창에 초점을 둔다. (이미 그 화면이면 tab 은 그대로)
  // 휴대폰 키보드는 누른 순간에 초점을 줘야 뜨므로, flushSync 로 화면을 바로 바꾼 뒤 초점을 준다.
  const goToSearch = () => {
    if (pathname !== '/products') flushSync(() => navigate('/products'))
    window.scrollTo(0, 0)
    document.getElementById(SEARCH_ID)?.focus({ preventScroll: true })
  }

  return (
    <>
      <header className={isScrolled ? 'header header--scrolled' : 'header'}>
        {/* 1줄: 유틸 메뉴 (휴대폰에서는 햄버거 메뉴 안으로) */}
        <div className="header__util">
          <ul className="header__inner header__util-list">
            {utilMenu.map((item) => (
              <li key={item.name}>
                {item.to ? (
                  <Link
                    to={item.to}
                    className="header__util-btn"
                    aria-current={item.to === pathname ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <button type="button" className="header__util-btn" onClick={scrollToCustomerCenter}>
                    {item.name}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* 2줄: 로고 / 카테고리 메뉴 / 아이콘 */}
        <div className="header__inner header__main">
          <Link to="/" className="header__logo" onClick={scrollToTop}>
            한칸살림
          </Link>

          {/* 카테고리 메뉴 (휴대폰에서는 햄버거 메뉴 안으로) */}
          <nav className="header__cats" aria-label="카테고리 메뉴">
            <ul className="header__cat-list">
              {categoryMenu.map((item) => (
                <li key={item}>
                  <Link
                    to={productsPath(item)}
                    className={catClassName(item)}
                    aria-current={item === category ? 'page' : undefined}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="header__icons">
            {icons.map((item) => (
              <li key={item.label}>
                {item.to ? (
                  <Link
                    to={item.to}
                    className="header__icon"
                    aria-label={`${item.label} ${item.count}개`}
                  >
                    <img src={imagePath(item.icon)} alt="" width="24" height="24" />
                    <CountBadge count={item.count} bounce={item.label === '장바구니'} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="header__icon"
                    aria-label={item.label}
                    onClick={goToSearch}
                  >
                    <img src={imagePath(item.icon)} alt="" width="24" height="24" />
                  </button>
                )}
              </li>
            ))}
            {/* 햄버거 버튼 (휴대폰에서만 보인다) */}
            <li className="header__menu-item">
              <button
                type="button"
                className="header__icon"
                aria-label="전체 메뉴 열기"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                onClick={() => setIsMenuOpen(true)}
              >
                <img src={imagePath('icon-menu.svg')} alt="" width="24" height="24" />
              </button>
            </li>
          </ul>
        </div>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        category={category}
        pathname={pathname}
      />
    </>
  )
}

export default Header
