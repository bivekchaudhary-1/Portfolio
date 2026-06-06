import { useState, useEffect } from 'react'
import photo from '../assets/bivek.jpg'

const ROLES = ['UI / UX Designer', 'Data Analyst', 'Video Editor', 'Web Developer']

export default function Hero() {
  const [idx,    setIdx]    = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setIdx(i => (i + 1) % ROLES.length)
        setFading(false)
      }, 350)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero">
      {/* bg */}
      <div className="hero-bg">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />
        <div className="grid-lines" />
      </div>

      <div className="hero-body">

        {/* ── LEFT ── */}
        <div className="hero-left">
          <div className="chip">
            <span className="chip-dot" /> Open to opportunities
          </div>

          <h1 className="hero-h1">
            <span className="h1-hi">Hi, I'm</span>
            <span className="h1-name">Bivek Chaudhary</span>
          </h1>

          <p className={`hero-role${fading ? ' fading' : ''}`}>
            {ROLES[idx]}
          </p>

          <p className="hero-bio">
            21 y/o from <strong>Kathmandu</strong> — turning ideas into clean,
            purposeful digital experiences.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => go('projects')}>
              View Work <i className="fas fa-arrow-right" />
            </button>
            <button className="btn-outline" onClick={() => go('contact')}>
              Let's Talk
            </button>
          </div>

          <div className="hero-socials">
            <a href="mailto:bivekchaudhary377@gmail.com" className="soc" title="Email">
              <i className="fas fa-envelope" />
            </a>
            <a href="tel:+9779812522861" className="soc" title="Phone">
              <i className="fas fa-phone" />
            </a>
            <a href="https://www.linkedin.com/in/bivek-chaudhary-925a50344/"
               target="_blank" rel="noopener" className="soc" title="LinkedIn">
              <i className="fab fa-linkedin" />
            </a>
            <a href="https://github.com/bivekchaudhary-1"
               target="_blank" rel="noopener" className="soc" title="GitHub">
              <i className="fab fa-github" />
            </a>
          </div>
        </div>

        {/* ── RIGHT — photo ── */}
        <div className="hero-right">
          <div className="photo-frame">
            <img src={photo} alt="Bivek Chaudhary" className="photo-img" />
            <div className="ring ring1" />
            <div className="ring ring2" />
            <span className="fbadge b1"><i className="fas fa-pen-nib" /> Figma</span>
            <span className="fbadge b2"><i className="fab fa-python" /> Python</span>
            <span className="fbadge b3"><i className="fas fa-chart-bar" /> Data</span>
          </div>
        </div>

      </div>

      {/* scroll hint */}
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="s-line"><div className="s-bar" /></div>
      </div>
    </section>
  )
}
