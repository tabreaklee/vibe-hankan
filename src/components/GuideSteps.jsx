import { guideSteps } from '../data/guide.js'
import '../styles/GuideSteps.css'

function GuideSteps() {
  return (
    <section className="section section--sub-light" aria-labelledby="guide-title">
      <h2 id="guide-title" className="section__title">
        이용 안내
      </h2>
      <ol className="guide__steps">
        {guideSteps.map((step) => (
          <li key={step.id} className="guide__step">
            <span className="guide__num" aria-hidden="true">
              {step.id}
            </span>
            <div>
              <h3 className="guide__step-title">{step.title}</h3>
              <p className="guide__step-desc">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default GuideSteps
