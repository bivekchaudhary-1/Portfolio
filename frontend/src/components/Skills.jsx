import { useEffect, useRef, useState } from 'react'

function useReveal() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.unobserve(el) }
    }, { threshold: 0.15 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return [ref, vis]
}

const TECH = [
  { label:'Figma',         icon:'fas fa-pen-nib',  pct:85 },
  { label:'HTML / CSS',    icon:'fab fa-html5',    pct:80 },
  { label:'Python',        icon:'fab fa-python',   pct:75 },
  { label:'Java',          icon:'fab fa-java',     pct:70 },
  { label:'Data Analysis', icon:'fas fa-chart-bar',pct:65 },
]
const SOFT  = ['fa-video:Videography','fa-clock:Time Mgmt','fa-ear-listen:Active Listening','fa-users:Team Work','fa-lightbulb:Creativity','fa-camera-retro:Cinematography']
const CERTS = ['fas fa-pen-nib:Figma — Intermediate','fab fa-java:Java — Intermediate','fab fa-python:Python — Intermediate']

export default function Skills() {
  const [ref, vis] = useReveal()

  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="sec-label">What I Use</p>
        <h2 className="sec-title">My <span className="grad">Skills</span></h2>

        <div className="skills-wrap" ref={ref}>
          {/* technical */}
          <div className={`card reveal${vis?' show':''}`}>
            <h3 className="col-head"><i className="fas fa-code"/> Technical</h3>
            {TECH.map(sk => (
              <div key={sk.label} className="sk-item">
                <div className="sk-row">
                  <span><i className={sk.icon}/> {sk.label}</span>
                  <span>{sk.pct}%</span>
                </div>
                <div className="sk-track">
                  <div className="sk-fill" style={{'--w':`${sk.pct}%`, width: vis ? `${sk.pct}%` : 0}} />
                </div>
              </div>
            ))}
          </div>

          {/* soft + certs */}
          <div className={`card reveal${vis?' show':''}`} style={{animationDelay:'.15s'}}>
            <h3 className="col-head"><i className="fas fa-star"/> Soft Skills</h3>
            <div className="soft-wrap">
              {SOFT.map(s => {
                const [icon, label] = s.split(':')
                return <div key={label} className="soft-item"><i className={`fas ${icon}`}/> {label}</div>
              })}
            </div>

            <h3 className="col-head" style={{marginTop:'2rem'}}><i className="fas fa-certificate"/> Certifications</h3>
            {CERTS.map(c => {
              const [icon, label] = c.split(':')
              return <div key={label} className="cert-item"><i className={icon}/> {label} Training</div>
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
