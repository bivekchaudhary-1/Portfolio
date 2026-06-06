import { useEffect, useRef, useState } from 'react'

/* ── tiny counter hook ── */
function useCounter(target, active) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = null
    const step = ts => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1400, 1)
      setN(Math.floor(p * target))
      if (p < 1) requestAnimationFrame(step)
      else setN(target)
    }
    requestAnimationFrame(step)
  }, [active, target])
  return n
}

/* ── reveal hook ── */
function useReveal() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.unobserve(el) }
    }, { threshold: 0.12 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, vis]
}

const STATS  = [{ n:3,s:'+',l:'Projects'},{n:3,s:'+',l:'Certs'},{n:2,s:'+',l:'Clubs'},{n:21,s:'',l:'Age'}]
const TAGS   = ['fa-video:Video Editing','fa-camera:Cinematography','fa-palette:Graphic Design','fa-chart-line:Data Analysis','fa-mountain:Hiking','fa-music:Music']
const INFO   = [
  { icon:'fa-map-marker-alt', label:'Location', val:'Kathmandu, Nepal'           },
  { icon:'fa-graduation-cap', label:'Studying',  val:'BSc.IT — Techspire College' },
  { icon:'fa-envelope',       label:'Email',     val:'bivekchaudhary377@gmail.com' },
  { icon:'fa-phone',          label:'Phone',     val:'+977 9812522861'            },
]

function StatCard({ target, suffix, label, active }) {
  const n = useCounter(target, active)
  return (
    <div className="stat-card">
      <span className="stat-n">{n}</span>
      {suffix && <span className="stat-suf">{suffix}</span>}
      <span className="stat-lbl">{label}</span>
    </div>
  )
}

export default function About() {
  const [ref, vis] = useReveal()

  return (
    <section id="about" className="section alt">
      <div className="container">
        <p className="sec-label">Who I Am</p>
        <h2 className="sec-title">About <span className="grad">Me</span></h2>

        <div className="about-grid" ref={ref}>
          {/* bio */}
          <div className={`card about-bio reveal${vis?' show':''}`}>
            <p>I'm a <strong>BSc IT student</strong> at Techspire College (Asia Pacific University affiliation), blending tech with creativity. I care deeply about design, data, and storytelling — through a polished interface, a great video, or an insightful chart.</p>
            <p>When I'm not coding, I'm hiking or playing music.</p>
            <div className="tag-wrap">
              {TAGS.map(t => {
                const [icon, label] = t.split(':')
                return <span key={label} className="tag"><i className={`fas ${icon}`}/> {label}</span>
              })}
            </div>
          </div>

          {/* info */}
          <div className={`card info-list reveal${vis?' show':''}`} style={{animationDelay:'.1s'}}>
            {INFO.map(r => (
              <div key={r.label} className="info-item">
                <div className="info-icon"><i className={`fas ${r.icon}`}/></div>
                <div>
                  <span>{r.label}</span>
                  <strong>{r.val}</strong>
                </div>
              </div>
            ))}
          </div>

          {/* stats */}
          <div className={`stats-grid reveal${vis?' show':''}`} style={{animationDelay:'.2s'}}>
            {STATS.map(s => <StatCard key={s.l} target={s.n} suffix={s.s} label={s.l} active={vis}/>)}
          </div>
        </div>
      </div>
    </section>
  )
}
