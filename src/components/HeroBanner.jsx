import { useEffect, useRef, useState } from 'react'
import { BEST_ID } from '../data/sections.js'
import { heroSlides } from '../data/heroSlides.js'
import '../styles/HeroBanner.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/hero/${file}`

const AUTOPLAY_DELAY = 4000 // 다음 장으로 넘어가는 시간(4초)
const SWIPE_DISTANCE = 50 // 이만큼(px) 이상 밀어야 넘어간다

// 컴퓨터·휴대폰 설정의 '움직임 줄이기'가 켜져 있는지 확인한다. (설정을 바꾸면 바로 반영)
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  const touchStartX = useRef(null)
  const total = heroSlides.length

  const goTo = (index) => setCurrent((index + total) % total)
  const goPrev = () => goTo(current - 1)
  const goNext = () => goTo(current + 1)

  // 4초마다 다음 장으로 넘긴다. 마우스를 올렸거나 '움직임 줄이기'가 켜져 있으면 멈춘다.
  // current 가 바뀔 때마다 타이머를 새로 시작하므로, 버튼으로 넘겨도 4초를 다시 센다.
  useEffect(() => {
    if (paused || reducedMotion) return undefined
    const timer = setTimeout(() => {
      setCurrent((index) => (index + 1) % total)
    }, AUTOPLAY_DELAY)
    return () => clearTimeout(timer)
  }, [current, paused, reducedMotion, total])

  // 휴대폰: 손가락으로 왼쪽으로 밀면 다음 장, 오른쪽으로 밀면 이전 장
  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }
  const onTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (distance <= -SWIPE_DISTANCE) goNext()
    if (distance >= SWIPE_DISTANCE) goPrev()
  }

  // HashRouter 는 주소의 # 을 화면 이동에 쓰므로, href="#..." 대신 스크롤 함수로 이동한다.
  const scrollToProducts = () => {
    const target = document.getElementById(BEST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      aria-roledescription="슬라이드"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero__track">
        {heroSlides.map((slide, index) => {
          const active = index === current
          // 페이지의 큰 제목(h1)은 하나만: 1장 제목만 h1, 나머지는 h2
          const Title = index === 0 ? 'h1' : 'h2'
          return (
            <div
              key={slide.id}
              className={`hero__slide${active ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="슬라이드 장"
              aria-label={`${index + 1} / ${total}`}
              aria-hidden={!active}
              inert={!active}
            >
              <img
                className="hero__bg"
                src={imagePath(slide.image)}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="hero__inner">
                <Title id={index === 0 ? 'hero-title' : undefined} className="hero__title">
                  {slide.title}
                </Title>
                <p className="hero__desc">{slide.desc}</p>
                <button type="button" className="hero__btn" onClick={scrollToProducts}>
                  {slide.button}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <button
        type="button"
        className="hero__arrow hero__arrow--prev"
        aria-label="이전 장"
        onClick={goPrev}
      />
      <button
        type="button"
        className="hero__arrow hero__arrow--next"
        aria-label="다음 장"
        onClick={goNext}
      />

      <div className="hero__dots">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero__dot${index === current ? ' is-active' : ''}`}
            aria-label={`${index + 1}번째 장 보기`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
