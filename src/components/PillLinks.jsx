import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/PillLinks.css'

// 옆으로 나란한 선택 버튼 (상품 목록 화면의 카테고리 tab, 가격대가 같이 쓴다)
// 누르면 주소가 바뀌고, 주소에 맞는 버튼이 선택된다.
// label: 화면 읽기 프로그램용 이름 / items: { id, name, to } 배열 / currentId: 고른 버튼
function PillLinks({ label, items, currentId }) {
  const listRef = useRef(null)

  // 휴대폰에서 고른 버튼이 옆에 가려져 있으면 보이는 곳까지 밀어 준다.
  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector('[aria-current]')
    if (!active) return
    const gap = active.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollLeft += gap - (list.clientWidth - active.offsetWidth) / 2
  }, [currentId])

  return (
    <nav className="pill-links" aria-label={label}>
      <ul ref={listRef} className="pill-links__list">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              to={item.to}
              className="pill-links__item"
              aria-current={item.id === currentId ? 'true' : undefined}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default PillLinks
