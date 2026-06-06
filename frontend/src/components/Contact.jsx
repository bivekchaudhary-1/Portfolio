import { useState, useEffect, useRef } from 'react'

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

const INIT = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [ref, vis] = useReveal()
  const [form,    setForm]    = useState(INIT)
  const [status,  setStatus]  = useState(null)   // 'ok' | 'err' | null
  const [msg,     setMsg]     = useState('')
  const [loading, setLoading] = useState(false)

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const flash = (text, type) => {
    setMsg(text); setStatus(type)
    setTimeout(() => { setMsg(''); setStatus(null) }, 5000)
  }

  const submit = async e => {
    e.preventDefault()
    const { name, email, subject, message } = form
    if (!name || !email || !subject || !message) return flash('Please fill in all fields.', 'err')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return flash('Enter a valid email address.', 'err')

    const sid = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const tid = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const pk  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!pk || pk === 'YOUR_PUBLIC_KEY')
      return flash('⚙️ Add EmailJS keys to .env to enable sending.', 'err')

    setLoading(true)
    try {
      const emailjs = (await import('@emailjs/browser')).default
      emailjs.init({ publicKey: pk })
      await emailjs.send(sid, tid, {
        from_name:  name,
        from_email: email,
        subject,
        message,
        to_email: 'bivekchaudhary377@gmail.com',
      })
      flash("✅ Message sent! I'll get back to you soon.", 'ok')
      setForm(INIT)
    } catch (err) {
      console.error(err)
      flash('Failed to send. Email me directly: bivekchaudhary377@gmail.com', 'err')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section alt">
      <div className="container">
        <p className="sec-label">Get In Touch</p>
        <h2 className="sec-title">Let's <span className="grad">Connect</span></h2>

        <div className="contact-grid" ref={ref}>
          {/* ── Info ── */}
          <div className={`contact-info reveal${vis ? ' show' : ''}`}>
            <p className="c-intro">
              Have a project idea, want to collaborate, or just say hi?
              My inbox is always open.
            </p>

            {[
              { icon:'fa-envelope',       href:`mailto:bivekchaudhary377@gmail.com`, label:'Email',    val:'bivekchaudhary377@gmail.com' },
              { icon:'fa-phone',          href:`tel:+9779812522861`,                 label:'Phone',    val:'+977 9812522861' },
              { icon:'fa-map-marker-alt', href:null,                                  label:'Location', val:'Kathmandu, Nepal' },
            ].map(item => (
              item.href
                ? <a key={item.label} href={item.href} className="c-row">
                    <div className="c-ico"><i className={`fas ${item.icon}`}/></div>
                    <div><span>{item.label}</span><strong>{item.val}</strong></div>
                  </a>
                : <div key={item.label} className="c-row">
                    <div className="c-ico"><i className={`fas ${item.icon}`}/></div>
                    <div><span>{item.label}</span><strong>{item.val}</strong></div>
                  </div>
            ))}

            <div className="c-socs">
              <a href="mailto:bivekchaudhary377@gmail.com" className="c-soc"><i className="fas fa-envelope"/></a>
              <a href="https://www.linkedin.com/in/bivek-chaudhary-925a50344/" target="_blank" rel="noopener" className="c-soc"><i className="fab fa-linkedin-in"/></a>
              <a href="https://github.com/bivekchaudhary-1" target="_blank" rel="noopener" className="c-soc"><i className="fab fa-github"/></a>
            </div>

            <div className="ref-box">
              <i className="fas fa-user-tie"/>
              <span><strong>References</strong> available on request.</span>
            </div>
          </div>

          {/* ── Form ── */}
          <form
            className={`card c-form reveal${vis ? ' show' : ''}`}
            style={{ animationDelay: '.15s' }}
            onSubmit={submit}
            noValidate
          >
            <div className="f-row">
              <div className="f-group">
                <label>Name</label>
                <input name="name" value={form.name} onChange={change} placeholder="Your name" required />
              </div>
              <div className="f-group">
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={change} placeholder="your@email.com" required />
              </div>
            </div>
            <div className="f-group">
              <label>Subject</label>
              <input name="subject" value={form.subject} onChange={change} placeholder="What's this about?" required />
            </div>
            <div className="f-group">
              <label>Message</label>
              <textarea name="message" rows={5} value={form.message} onChange={change} placeholder="Tell me about your idea..." required />
            </div>
            <button
              type="submit"
              className={`btn-primary btn-block send-btn${loading ? ' busy' : ''}`}
              disabled={loading}
            >
              {loading ? 'Sending…' : <><span>Send Message</span><i className="fas fa-paper-plane"/></>}
            </button>
            {msg && <p className={`f-note ${status}`}>{msg}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
