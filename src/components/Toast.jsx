import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Toast.css'

const DURATION = 5000 // 5초 뒤에 사라진다 (링크를 누를 시간을 준다)

// 잠깐 나왔다 사라지는 안내. toast: { text, link: { to, name }, action: { name, onClick } } 또는 null (link, action 은 없어도 된다)
// onClose: 사라질 때 부르는 함수
// 같은 문구를 다시 띄워도 새 객체면 5초를 처음부터 다시 센다.
function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(onClose, DURATION)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  // 화면 읽기 프로그램이 읽도록 바깥 상자는 항상 둔다.
  return (
    <div className="toast" role="status">
      {toast && (
        <div className="toast__box">
          <p className="toast__text">{toast.text}</p>
          {toast.link && (
            <Link to={toast.link.to} className="toast__link">
              {toast.link.name}
            </Link>
          )}
          {toast.action && (
            <button type="button" className="toast__link" onClick={toast.action.onClick}>
              {toast.action.name}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Toast
