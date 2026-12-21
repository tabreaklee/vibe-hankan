import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { utilMenu, categoryMenu, iconMenu } from '../data/gnb.js'
import MobileMenu from './MobileMenu.jsx'
import '../styles/Header.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/temp/${file}`

// 1,000원 코너는 강조 색으로 보여 준다.
const catClassName = (item) =>
  item === '1,000원 코너' ? 'header__cat header__cat--deal' : 'header__cat'

// 화면이 아직 없어서 메뉴와 아이콘은 이동하지 않는 버튼으로 만든다.
function Header() {
  const [isScrolled, setIsScrolled] = useState(false) // 스크롤을 내렸는지 (그림자)
  const [isMenuOpen, setIsMenuOpen] = useState(false) // 휴대폰 메뉴가 열렸는지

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

  return (
    <>
      <header className={isScrolled ? 'header header--scrolled' : 'header'}>
        {/* 1줄: 유틸 메뉴 (휴대폰에서는 햄버거 메뉴 안으로) */}
        <div className="header__util">
          <ul className="header__inner header__util-list">
            {utilMenu.map((item) => (
              <li key={item}>
                <button type="button" className="header__util-btn">
                  {item}
                </button>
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
                  <button type="button" className={catClassName(item)}>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="header__icons">
            {iconMenu.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className="header__icon"
                  aria-label={
                    item.count === undefined
                      ? item.label
                      : `${item.label} ${item.count}개`
                  }
                >
                  <img src={imagePath(item.icon)} alt="" width="24" height="24" />
                  {item.count !== undefined && (
                    <span className="header__badge">{item.count}</span>
                  )}
                </button>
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

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  )
}

export default Header
