import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// 화면이나 tab 이 바뀌면 맨 위부터 보이게 한다. (화면에 그리는 것은 없다)
function ScrollToTop() {
  const { key, pathname } = useLocation()
  const last = useRef({ key, pathname })

  useLayoutEffect(() => {
    if (last.current.key === key) return // 처음 열었을 때
    // 메인에서 로고를 누르면 header 가 부드럽게 올려 주므로 여기서는 건너뛴다.
    const stayedHome = last.current.pathname === '/' && pathname === '/'
    last.current = { key, pathname }
    if (!stayedHome) window.scrollTo(0, 0)
  }, [key, pathname])

  return null
}

export default ScrollToTop
