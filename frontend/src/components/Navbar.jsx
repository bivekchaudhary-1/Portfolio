import { useState, useEffect } from 'react'

const LINKS = ['about', 'skills', 'projects', 'education', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('')
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let cur = ''
      document.querySelectorAll('section[id]').forEach(s => {
        if (window.scrollY >= s.offsetTop - 140) cur = s.id
      })
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-wrap">
        <button className="logo" onClick={() => go('hero')}>BC<span>.</span></button>

        <nav className={`nav-links${open ? ' open' : ''}`}>
          {LINKS.map(id => (
            <button
              key={id}
              className={`nav-link${active === id ? ' active' : ''}`}
              onClick={() => go(id)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>

        <button className="hire-btn" onClick={() => go('contact')}>Hire Me</button>

        <button
          className={`burger${open ? ' open' : ''}`}
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span />
        </button>
      </div>
    </header>
  )
}
