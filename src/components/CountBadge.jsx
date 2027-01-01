import { useState } from 'react'

// GNB 아이콘 옆의 숫자. bounce 를 켜면 숫자가 바뀔 때 한 번 잠깐 커졌다 작아진다. (처음 열었을 때는 움직이지 않는다)
function CountBadge({ count, bounce = false }) {
  const [last, setLast] = useState({ count, changed: false })
  if (count !== last.count) setLast({ count, changed: true })

  // key 가 바뀌면 새로 그려져서, 연달아 담아도 매번 움직인다.
  return (
    <span
      key={count}
      className={bounce && last.changed ? 'header__badge header__badge--bounce' : 'header__badge'}
    >
      {count}
    </span>
  )
}

export default CountBadge
