import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// 화면마다(주소 기록마다) 마지막으로 보던 위치. 새로고침하면 비워진다.
const positions = new Map()

// 화면이나 tab 이 바뀌면 맨 위부터 보이게 한다. (화면에 그리는 것은 없다)
// '뒤로 가기'로 돌아온 화면은 보던 위치를 되살린다.
function ScrollToTop() {
  const { key, pathname } = useLocation()
  const isBack = useNavigationType() === 'POP'
  const last = useRef({ key, pathname })

  useEffect(() => {
    const save = () => positions.set(last.current.key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])

  useLayoutEffect(() => {
    if (last.current.key === key) return // 처음 열었을 때
    // 메인에서 로고를 누르면 header 가 부드럽게 올려 주므로 여기서는 건너뛴다.
    const stayedHome = last.current.pathname === '/' && pathname === '/'
    last.current = { key, pathname }
    if (!stayedHome) window.scrollTo(0, isBack ? (positions.get(key) ?? 0) : 0)
  }, [key, pathname, isBack])

  return null
}

export default ScrollToTop
