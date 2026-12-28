import { Link } from 'react-router-dom'
import { storeInfo, customerCenter, guideLinks } from '../data/footer.js'
import { CUSTOMER_ID } from '../data/sections.js'
import '../styles/Footer.css'

// 저작권 연도 (화면을 그릴 때마다 계산하지 않도록 밖에서 한 번만)
const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__cols">
          {/* ① 상호와 저작권 */}
          <div className="footer__col">
            <p className="footer__logo">{storeInfo.name}</p>
            <p className="footer__text">
              © {year} {storeInfo.name}. All rights reserved.
            </p>
          </div>

          {/* ② 고객센터 (GNB 의 고객센터를 누르면 여기로 내려온다) */}
          <div id={CUSTOMER_ID} className="footer__col footer__col--customer">
            <h2 className="footer__heading">고객센터</h2>
            <p className="footer__phone">{customerCenter.phone}</p>
            <p className="footer__text">{customerCenter.hours}</p>
            <p className="footer__text">{customerCenter.email}</p>
          </div>

          {/* ③ 이용 안내 (글자만) */}
          <div className="footer__col">
            <h2 className="footer__heading">이용 안내</h2>
            <ul className="footer__list">
              {guideLinks.map((item) => (
                <li key={item} className="footer__text">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 맨 아래 오른쪽: 관리자 화면으로 가는 링크 */}
        <div className="footer__bottom">
          <Link to="/admin" className="footer__admin">
            관리자
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
