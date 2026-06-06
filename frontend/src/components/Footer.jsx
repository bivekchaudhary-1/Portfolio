const NAV = ['about', 'skills', 'projects', 'education', 'contact']

export default function Footer() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <button className="logo" onClick={() => go('hero')}>BC<span>.</span></button>
          <nav className="footer-nav">
            {NAV.map(id => (
              <button key={id} onClick={() => go(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </nav>
        </div>
        <div className="footer-btm">
          <p>© 2026 Bivek Chaudhary. All rights reserved.</p>
          <p>Made with <i className="fas fa-heart" style={{ color: '#e07b6a' }} /> in Kathmandu</p>
        </div>
      </div>
    </footer>
  )
}
