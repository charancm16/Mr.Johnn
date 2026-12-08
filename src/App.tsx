import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Menu, X,
  Mail, MapPin, Code2, Cloud, Monitor, Globe2, GraduationCap, Sparkles,
  Send, ArrowUp, Terminal, Layers3, Braces, Cpu
} from 'lucide-react'
import { skills, projects, education } from './data/portfolio'

const EMAIL = 'vjohnjoseph8@gmail.com'
const PHONE = '9346450384'
const planePaths = [
  { className: 'aero-plane plane-1', viewBox: '0 0 64 64' },
  { className: 'aero-plane plane-2', viewBox: '0 0 64 64' },
  { className: 'aero-plane plane-3', viewBox: '0 0 64 64' },
  { className: 'aero-plane plane-4', viewBox: '0 0 64 64' },
  { className: 'aero-plane plane-5', viewBox: '0 0 64 64' }
]

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } }
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="section-heading">
    <span className="eyebrow"><i />{eyebrow}</span>
    <div className="heading-row"><h2>{title}</h2>{note && <p>{note}</p>}</div>
  </motion.div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [formError, setFormError] = useState('')
  const [sent, setSent] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 })
    let raf = 0
    const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [reduceMotion])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const current = navItems.map(item => document.getElementById(item.toLowerCase()))
        .filter((el): el is HTMLElement => Boolean(el))
        .find(el => el.getBoundingClientRect().top <= 150 && el.getBoundingClientRect().bottom > 150)
      if (current) setActive(current.id.charAt(0).toUpperCase() + current.id.slice(1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (name: string) => {
    setMenuOpen(false)
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  const submitContact = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormError('')
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please complete all three fields.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError('Please enter a valid email address.')
      return
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return <div className="site-shell">
    <div className="noise" aria-hidden="true" />
    <div className="aero-watermark" aria-hidden="true">
      {planePaths.map(plane => (
        <svg key={plane.className} className={plane.className} viewBox={plane.viewBox} fill="none">
          <path
            d="M58 14L38 24L20 14L15 17L28 29L18 39L10 37L7 40L15 45L20 53L23 50L21 42L31 32L43 45L46 40L36 22L58 14Z"
            fill="currentColor"
          />
          <path d="M6 52C12 48 16 44 21 39" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 4" strokeLinecap="round" opacity="0.55" />
        </svg>
      ))}
    </div>
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={e => { e.preventDefault(); goTo('Home') }} aria-label="Victor John Joseph home">
        <span className="brand-mark">VJ<span>.</span></span>
        <span className="brand-caption">DEVELOPER PORTFOLIO</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => goTo(item)}>{item}</button>)}
      </nav>
      <a className="nav-cta" href={`mailto:${EMAIL}`}>Let's talk <ArrowUpRight size={14} /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    {menuOpen && <div className="mobile-menu">{navItems.map(item => <button key={item} onClick={() => goTo(item)}>{item}<ArrowUpRight size={17} /></button>)}</div>}

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-grid" />
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={reveal} className="availability"><span className="pulse-dot" /> OPEN TO OPPORTUNITIES <span className="availability-line" /></motion.div>
            <motion.p variants={reveal} className="hero-intro">HELLO, I'M</motion.p>
            <motion.h1 variants={reveal}>KOLLURI<br /><span>VICTOR JOHN</span><br />JOSEPH<span className="period">.</span></motion.h1>
            <motion.h2 variants={reveal} className="hero-tagline">Building digital experiences<br /><em>through code.</em></motion.h2>
            <motion.p variants={reveal} className="hero-description">Final-year Computer Science Engineering student passionate about software development, cloud technologies, and creating meaningful digital experiences.</motion.p>
            <motion.div variants={reveal} className="hero-actions">
              <button className="button button-primary" onClick={() => goTo('Projects')}>Explore my work <ArrowDownRight size={17} /></button>
              <a className="button button-ghost" href="/Victor-John-Joseph-Resume.pdf" download>Download resume <ArrowDown size={16} /></a>
            </motion.div>
            <motion.div variants={reveal} className="hero-socials">
              <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={16} /></a>
              <span className="social-divider" />
              <span>VIJAYAWADA, INDIA</span>
            </motion.div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, x: 42 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
          <div className="portrait-glow" />
          <img src="/images/hero-profile.webp" alt="Victor John Joseph in profile wearing a college ID" className="hero-portrait" fetchPriority="high" />
          <div className="float-chip chip-react"><Braces size={14} /> React</div>
          <div className="float-chip chip-python"><Code2 size={14} /> Python</div>
          <div className="float-chip chip-cloud"><Cloud size={14} /> AWS</div>
          <div className="portrait-index">01 <span>/</span> 03</div>
        </motion.div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><i /></div><span>01 — 09</span></div>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity first.<br/>Code follows.</>} note="A little context about the person behind the screen." />
        <div className="about-grid">
          <motion.div
            className="about-photo-wrap glass-card"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-photo-backdrop" />
            <motion.img
              src="/images/about-fullbody.webp"
              alt="Full-body portrait of Victor John Joseph"
              loading="lazy"
              className="about-photo"
              initial={{ opacity: 0, scale: 1.06, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.02 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="photo-caption">THE PERSON BEHIND THE CODE <span>↗</span></span>
          </motion.div>
          <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="small-index">01 / INTRODUCTION</span>
            <h3>I'm a developer in progress, <em>driven by curiosity.</em></h3>
            <p>I'm a final-year B.Tech Computer Science and Engineering student with a Diploma background in Mechanical Engineering. My path into technology has been shaped by curiosity, hands-on building, and a desire to understand how things work.</p>
            <p>I've worked on web applications, AWS-based cloud storage, and device monitoring projects. I enjoy turning ideas into useful digital experiences and continuously learning new tools along the way.</p>
            <p>I'm interested in entry-level software development, cloud, and IT opportunities where I can contribute, solve problems, and grow with a team.</p>
            <div className="about-facts">
              <div><span>EDUCATION</span><strong>B.Tech · CSE</strong></div>
              <div><span>BACKGROUND</span><strong>Diploma · Mechanical</strong></div>
              <div><span>BASED IN</span><strong>Vijayawada, India</strong></div>
              <div><span>FOCUS</span><strong>Software & Cloud</strong></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="skills section-wrap section-pad" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>My technical<br/>arsenal.</>} note="Tools and technologies I've explored through learning and building." />
        <div className="skills-grid">
          {skills.map((group, i) => <motion.article key={group.title} className="skill-card glass-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07, duration: .6 }}>
            <div className="skill-card-top"><span>0{i + 1}</span>{i === 3 ? <Cloud /> : i === 4 ? <Terminal /> : i === 2 ? <Layers3 /> : i === 1 ? <Braces /> : <Code2 />}</div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div>
          </motion.article>)}
        </div>
        <p className="skills-footnote"><Sparkles size={14} /> Skills are presented without proficiency ratings.</p>
      </section>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've<br/>built.</>} note="A selection of projects and practical explorations." />
        <div className="project-list">
          {projects.map((project, i) => <motion.article key={project.number} className={`project-card glass-card ${project.accent}`} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .7 }}>
            <div className="project-info">
              <div className="project-meta"><span>{project.number} / 04</span><span>{project.category}</span></div>
              <h3>{project.name}<span>.</span></h3>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="project-link-note">PROJECT OVERVIEW <ArrowUpRight size={15} /></div>
            </div>
            <div className={`project-art art-${project.visual}`}>
              {project.visual === 'cloud' && <div className="cloud-ui"><div className="ui-top"><span>snapcloud</span><span className="ui-avatar">VJ</span></div><div className="ui-welcome">Your files, <b>everywhere.</b></div><div className="ui-storage"><Cloud size={27}/><div><b>Cloud storage</b><small>Secure file space</small></div><span>↗</span></div><div className="ui-files"><div>▧ <span>Documents</span><small>Folder</small></div><div>▤ <span>Images</span><small>Folder</small></div><div>▧ <span>Projects</span><small>Folder</small></div></div></div>}
              {project.visual === 'mock' && <div className="mock-ui"><div className="mock-top"><span className="mock-dot"/><span className="mock-dot"/><span className="mock-dot"/> <small>MOCKMATE / INTERVIEW ROOM</small></div><div className="mock-label">YOUR INTERVIEW SESSION</div><div className="mock-question">Tell me about a project you're proud of.</div><div className="sound-bars">{Array.from({length: 27}, (_, n) => <i key={n} style={{height: `${12 + ((n * 17) % 47)}px`}} />)}</div><div className="mock-mic"><span>●</span> Listening experience</div></div>}
              {project.visual === 'monitor' && <div className="monitor-ui"><div className="monitor-head"><span>DEVICE HEALTH / OVERVIEW</span><span className="live-pill">● MONITORING</span></div><div className="monitor-count"><b>Device status</b><span>Availability overview</span></div><div className="monitor-metrics"><div><small>ONLINE</small><b>●</b><strong>Active</strong></div><div><small>OFFLINE</small><b>○</b><strong>Trigger alert</strong></div></div><div className="monitor-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>}
              {project.visual === 'travel' && <div className="travel-ui"><div className="travel-sun"/><div className="travel-mountain m-one"/><div className="travel-mountain m-two"/><div className="travel-label">FIND YOUR<br/><em>NEXT PLACE.</em></div><span className="travel-coord">EXPLORE · DISCOVER · EXPERIENCE</span></div>}
            </div>
          </motion.article>)}
        </div>
        <p className="project-disclaimer">Project visuals are illustrative UI compositions. Repository and live-demo links can be added when the verified URLs are available.</p>
      </section>

      <section className="education section-wrap section-pad" id="education">
        <SectionHeading eyebrow="THE LEARNING PATH" title={<>My academic<br/>journey.</>} note="The milestones that shaped my foundation." />
        <div className="timeline">
          {education.map((item, i) => <motion.div key={item.degree} className="timeline-item" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}>
            <div className="timeline-marker"><span>{`0${i + 1}`}</span></div>
            <div className="timeline-content"><div className="timeline-year">{item.year}</div><div className="timeline-main"><div><h3>{item.degree}</h3><h4>{item.field}</h4><p>{item.institution}</p></div><div className="timeline-result"><strong>{item.result}</strong><span>{item.status}</span></div></div></div>
          </motion.div>)}
        </div>
      </section>

      <section className="journey glass-card section-wrap" id="journey">
        <div className="journey-content">
          <span className="eyebrow"><i /> BEYOND THE CODE</span>
          <p className="journey-kicker">A PERSONAL NOTE</p>
          <h2>Every journey is built through <em>curiosity, learning,</em> and the willingness to explore something new.</h2>
          <span className="journey-signature">KOLLURI VICTOR JOHN JOSEPH</span>
        </div>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <SectionHeading eyebrow="HAVE SOMETHING IN MIND?" title={<>Let's build<br/>something great.</>} note="Open to entry-level software development, cloud, and IT opportunities." />
        <div className="contact-grid">
          <div className="contact-details">
            <p className="contact-intro">Have an opportunity, an idea, or a project in mind? I'd love to connect and explore what we can create together.</p>
            <a className="contact-line" href={`mailto:${EMAIL}`}><span><Mail /></span><div><small>EMAIL ME</small><strong>{EMAIL}</strong></div><ArrowUpRight /></a>
            <a className="contact-line" href={`tel:${PHONE}`}><span><Send /></span><div><small>CALL ME</small><strong>+91 {PHONE}</strong></div><ArrowUpRight /></a>
            <div className="contact-line"><span><MapPin /></span><div><small>LOCATION</small><strong>Vijayawada, Andhra Pradesh</strong></div></div>
            <div className="contact-social-note">GITHUB & LINKEDIN LINKS CAN BE ADDED WHEN VERIFIED.</div>
          </div>
          <form className="contact-form glass-card" onSubmit={submitContact}>
            <div className="form-heading"><span>01 — SAY HELLO</span><h3>Send a message<span>.</span></h3></div>
            <label>Your name<input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" autoComplete="name" /></label>
            <label>Your email<input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com" autoComplete="email" /></label>
            <label>Your message<textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell me a little about it..." rows={4} /></label>
            {formError && <p className="form-feedback error">{formError}</p>}
            {sent && <p className="form-feedback">Your email app should open with the message ready to send.</p>}
            <button className="button button-primary form-submit" type="submit">Prepare email <ArrowUpRight size={17} /></button>
            <p className="form-hint">This form opens your email application. It does not send or store messages on a server.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <div className="footer-top"><a className="brand" href="#home" onClick={e => { e.preventDefault(); goTo('Home') }}><span className="brand-mark">VJ<span>.</span></span></a><p>Designed & developed<br/>by Victor John Joseph.</p><button className="back-top" onClick={() => goTo('Home')}>BACK TO TOP <ArrowUp size={15}/></button></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} VICTOR JOHN JOSEPH</span><span>BUILT WITH CURIOSITY & CODE</span><a href={`mailto:${EMAIL}`}>SAY HELLO <ArrowUpRight size={13}/></a></div>
    </footer>
  </div>
}

export default App
