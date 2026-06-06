import { useEffect, useRef, useState } from 'react'

function useReveal() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.unobserve(el) }
    }, { threshold: 0.12 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return [ref, vis]
}

const EDU = [
  { year:'2024 — Present', degree:'BSc (Hons) Information Technology',  school:'Techspire College, New Baneshwor', sub:'Affiliated with Asia Pacific University, Malaysia', loc:'Kathmandu' },
  { year:'2021 — 2023',    degree:'+2 Higher Secondary',                  school:'United Education Academy',         sub:null,                                                    loc:'Kathmandu' },
  { year:'2021',           degree:'Secondary School (SEE)',               school:"Little Angels' Secondary School",  sub:null,                                                    loc:'Kathmandu' },
]

export default function Education() {
  const [ref, vis] = useReveal()

  return (
    <section id="education" className="section">
      <div className="container">
        <p className="sec-label">My Background</p>
        <h2 className="sec-title"><span className="grad">Education</span></h2>

        <div className="edu-timeline" ref={ref}>
          {EDU.map((e, i) => (
            <div
              key={e.degree}
              className={`edu-item reveal${vis?' show':''}`}
              style={{ transitionDelay:`${i*0.15}s` }}
            >
              <div className="edu-dot"/>
              <div className="edu-card">
                <span className="edu-year">{e.year}</span>
                <h3>{e.degree}</h3>
                <p className="edu-school">{e.school}</p>
                {e.sub && <p className="edu-sub">{e.sub}</p>}
                <span className="edu-loc"><i className="fas fa-map-marker-alt"/> {e.loc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
