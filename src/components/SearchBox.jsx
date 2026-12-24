import { useRef } from 'react'
import { SEARCH_ID } from '../data/sections.js'
import '../styles/SearchBox.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const closeIcon = `${import.meta.env.BASE_URL}images/temp/icon-close.svg`

// 상품 목록 화면의 상품명 검색창. 글자를 입력할 때마다 onChange 로 알려 준다.
function SearchBox({ value, onChange }) {
  const inputRef = useRef(null)

  // X 버튼: 한 번에 지우고, 바로 다시 입력할 수 있게 검색창에 초점을 둔다.
  const clear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="search-box" role="search">
      <input
        ref={inputRef}
        id={SEARCH_ID}
        type="search"
        className="search-box__input"
        aria-label="상품명 검색"
        placeholder="상품명을 입력하세요"
        autoComplete="off"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value !== '' && (
        <button type="button" className="search-box__clear" aria-label="검색어 지우기" onClick={clear}>
          <img src={closeIcon} alt="" width="20" height="20" />
        </button>
      )}
    </div>
  )
}

export default SearchBox
