import { Link } from 'react-router-dom'
import { utilMenu, categoryMenu, iconMenu } from '../data/gnb.js'
import '../styles/Header.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/temp/${file}`

// 화면이 아직 없어서 메뉴와 아이콘은 이동하지 않는 버튼으로 만든다.
function Header() {
  return (
    <header className="header">
      {/* 1줄: 유틸 메뉴 */}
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
        <Link to="/" className="header__logo">
          한칸살림
        </Link>

        <nav className="header__cats" aria-label="카테고리 메뉴">
          <ul className="header__cat-list">
            {categoryMenu.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={
                    item === '1,000원 코너'
                      ? 'header__cat header__cat--deal'
                      : 'header__cat'
                  }
                >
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
        </ul>
      </div>
    </header>
  )
}

export default Header
