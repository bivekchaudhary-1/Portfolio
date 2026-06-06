import { useEffect, useRef, useState } from 'react'

function useReveal() {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.unobserve(el) }
    }, { threshold: 0.1 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return [ref, vis]
}

const PROJECTS = [
  {
    title: 'Bluetooth Control Car',
    tech:  'Arduino · Bluetooth',
    desc:  'A remote-controlled car using Arduino and a Bluetooth module, receiving wireless directional commands from a mobile app.',
    tags:  ['Hardware','IoT','Arduino'],
    icon:  'fa-car',
    color: '#3d9e8c',
    featured: false,
    github: 'https://github.com/bivekchaudhary-1',
    live:   null,
    image:  null,
  },
  {
    title: 'Cultural Website',
    tech:  'HTML · CSS · JavaScript',
    desc:  'A cultural showcase website with interactive galleries, CSS animations, and a responsive layout celebrating Nepali heritage.',
    tags:  ['Frontend','Design','JS'],
    icon:  'fa-globe',
    color: '#e07b6a',
    featured: true,
    github: 'https://github.com/bivekchaudhary-1',
    live:   null,
    image:  null,
  },
  {
    title: 'Hall Booking System',
    tech:  'Java · OOP',
    desc:  'Full-featured booking management with user authentication, availability calendar, and admin panel built in Java.',
    tags:  ['Java','OOP','System Design'],
    icon:  'fa-calendar-check',
    color: '#6abf9e',
    featured: false,
    github: 'https://github.com/bivekchaudhary-1',
    live:   null,
    image:  null,
  },
]

export default function Projects() {
  const [ref, vis] = useReveal()

  return (
    <section id="projects" className="section alt">
      <div className="container">
        <p className="sec-label">What I Built</p>
        <h2 className="sec-title">Featured <span className="grad">Projects</span></h2>

        <div className="proj-grid" ref={ref}>
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`proj-card reveal${vis?' show':''}${p.featured?' feat':''}`}
              style={{ '--acc': p.color, transitionDelay:`${i*0.12}s` }}
            >
              {p.featured && <span className="feat-pill">⭐ Featured</span>}

              <div className="proj-visual">
                {p.image
                  ? <img src={p.image} alt={p.title} className="proj-img"/>
                  : <div className="proj-ph"><i className={`fas ${p.icon}`}/><span>Screenshot coming soon</span></div>
                }
                <div className="proj-actions">
                  {p.live && <a href={p.live} target="_blank" rel="noopener" className="proj-btn"><i className="fas fa-external-link-alt"/></a>}
                  <a href={p.github} target="_blank" rel="noopener" className="proj-btn"><i className="fab fa-github"/></a>
                </div>
              </div>

              <div className="proj-info">
                <span className="proj-tech">{p.tech}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="proj-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="proj-footer">
          More coming soon —{' '}
          <a href="https://github.com/bivekchaudhary-1" target="_blank" rel="noopener">view all on GitHub</a>
        </p>
      </div>
    </section>
  )
}
