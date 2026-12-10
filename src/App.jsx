import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { schoolData as school } from './data/schoolData.js'
import { navigation } from './data/navigationData.js'

const rise = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } }
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true, margin: '-70px' })
  return <motion.div ref={ref} className={className} variants={rise} initial="hidden" animate={visible ? 'show' : 'hidden'} transition={{ delay }}>{children}</motion.div>
}

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#top" aria-label="Dayanand High School home">
    <span className="brand-mark"><span /><span /><span /></span>
    <span className="brand-copy"><b>{school.shortName}</b><small>HIGH SCHOOL</small></span>
  </a>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap" id="top"><div className="topbar"><div className="container topbar-inner"><a href={`tel:${school.contact.phone.replaceAll(' ', '')}`}><Phone size={12} />{school.contact.phone}</a><a href={`mailto:${school.contact.email}`}><Mail size={12} />{school.contact.email}</a><a className="topbar-location" href={school.contact.maps} target="_blank" rel="noreferrer"><MapPin size={12} />{school.contact.address}</a></div></div><nav className="nav container">
    <Brand />
    <div className={`nav-links ${open ? 'nav-open' : ''}`}>
      {navigation.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
      <a className="nav-cta mobile-cta" href="#contact" onClick={() => setOpen(false)}>Admissions 2026–27 <ArrowUpRight size={15} /></a>
    </div>
    <a className="nav-cta desktop-cta" href="#contact">Admissions <ArrowUpRight size={15} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
  </nav></header>
}

function Hero() {
  return <section className="hero" style={{ '--hero-image': `url(${school.heroImage})` }}>
    <div className="hero-shade" />
    <div className="hero-content container">
      <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>{school.eyebrow}</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28, duration: .75 }}>{school.tagline}<br /><em>Lead with confidence.</em></motion.h1>
      <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>
        <p>{school.introduction}</p>
        <div className="hero-actions"><a href="#about" className="hero-explore">Discover our school <ArrowUpRight size={15} /></a><a href="#academics" className="round-link" aria-label="Explore Dayanand High School"><ArrowDown size={19} /></a></div>
      </motion.div>
    </div>
    <div className="hero-caption"><span>EST. 1994</span><span>AMARCHINTA, WANAPARTHY</span></div>
    <a className="hero-admissions" href="#contact">Admissions open for 2026–27 <ArrowUpRight size={15} /></a>
  </section>
}

function Statistics() {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true })
  return <section className="stats-section" ref={ref}><div className="container stats-grid">
    {school.stats.map((stat, i) => <Reveal key={stat.label} delay={i * .09}><div className="stat"><div className="stat-value">{visible ? <CountUp value={stat.value} /> : '0'}{stat.suffix}</div><div className="stat-label">{stat.label}</div></div></Reveal>)}
  </div></section>
}
function CountUp({ value }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  const active = useInView(ref, { once: true })
  useEffect(() => { if (!active) return; let start; let frame; const step = t => { if (!start) start = t; const p = Math.min((t - start) / 1150, 1); setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) frame = requestAnimationFrame(step) }; frame = requestAnimationFrame(step); return () => cancelAnimationFrame(frame) }, [active, value])
  return <span ref={ref}>{n.toLocaleString('en-IN')}</span>
}

function SectionHeading({ index, kicker, title, light = false }) {
  return <div className={`section-heading ${light ? 'is-light' : ''}`}><span className="section-index">{index}</span><div><p className="eyebrow">{kicker}</p><h2>{title}</h2></div></div>
}

function About() {
  return <section className="section about" id="about"><div className="container">
      <SectionHeading index="02 / ABOUT DAYANAND" kicker={school.about.kicker} title={school.about.title} />
    <div className="about-grid">
      <Reveal className="about-photo-wrap"><img className="about-photo" src={school.about.image} alt="Dayanand High School students learning in a classroom" /><span className="photo-note">A campus with room to wonder <ArrowUpRight size={14} /></span></Reveal>
      <Reveal className="about-copy" delay={.12}><p className="large-copy">{school.about.body}</p><div className="beliefs"><div><span className="belief-icon">01</span><div><h3>Our vision</h3><p>{school.about.vision}</p></div></div><div><span className="belief-icon">02</span><div><h3>Our promise</h3><p>{school.about.mission}</p></div></div></div><a href="#leadership" className="text-link">Meet your people <ArrowUpRight size={16} /></a></Reveal>
    </div>
  </div></section>
}

function Leadership() {
  return <section className="section leadership" id="leadership"><div className="container">
    <SectionHeading index="03 / OUR LEADERS" kicker="Guided by experience. Grounded in care." title="Meet the people behind our school." />
    <div className="leaders">{school.leadership.map((person, i) => <Reveal key={person.name} className={`leader-card leader-${i}`} delay={i * .12}><div className="leader-photo-wrap"><img src={person.image} alt={person.name} /><span className="leader-number">0{i + 1}</span></div><div className="leader-caption"><div><h3>{person.name}</h3><p>{person.role}</p></div><span className="leader-arrow"><ArrowUpRight size={17} /></span></div><p className="leader-note">{person.note}</p></Reveal>)}</div>
  </div></section>
}

function Achievements() {
  return <section className="section achievements" id="achievements"><div className="container">
    <SectionHeading index="04 / OUR ACHIEVEMENTS" kicker="Hard work deserves to be celebrated." title="Proud moments, shared together." />
    <div className="achievement-grid">{school.achievements.map((item, i) => <Reveal key={item.title} className="achievement-card" delay={i * .09}><div className="achievement-image"><img src={item.image} alt="" /><span>{item.category}</span></div><div className="achievement-meta"><span>{item.year}</span><ArrowUpRight size={16} /></div><h3>{item.title}</h3><p>{item.note}</p></Reveal>)}</div>
  </div></section>
}

function Testimonials() {
  return <section className="section testimonials"><div className="container">
    <SectionHeading index="05 / OUR COMMUNITY" kicker="A school day, seen through their eyes." title="Learning leaves a lasting impression." />
    <div className="testimonial-grid">{school.testimonials.map((item, i) => <Reveal key={item.author} className="testimonial-card" delay={i * .08}><span className="quote-mark">“</span><p>{item.quote}</p><div><b>{item.author}</b><span>{item.detail}</span></div></Reveal>)}</div>
  </div></section>
}

function Facilities() {
  return <section className="section facilities"><div className="container">
    <div id="academics" className="section-anchor" /><SectionHeading index="01 / SCHOOL FACILITIES" kicker="Learning through practice and discovery." title="Explore our learning spaces." />
    <div className="facility-grid">{school.facilities.map((item, i) => <Reveal key={item.type} className={`facility-card facility-${i}`} delay={(i % 3) * .08}><img src={item.image} alt={item.type} /><div className="facility-overlay"><span>{item.type}</span><h3>{item.title}</h3><ArrowUpRight className="facility-arrow" size={18} /></div></Reveal>)}</div>
  </div></section>
}

function Gallery() {
  const [selected, setSelected] = useState(null)
  const move = dir => setSelected((selected + dir + school.gallery.length) % school.gallery.length)
  return <section className="section gallery"><div className="container">
    <SectionHeading index="06 / SCHOOL LIFE" kicker="A glimpse of everyday school life." title="Learning, friendship, and memories." />
    <div className="gallery-grid">{school.gallery.map((item, i) => <button key={item.caption} className={`gallery-tile ${item.shape}`} onClick={() => setSelected(i)} aria-label={`Open photo: ${item.caption}`}><img src={item.image} alt={item.caption} /><span>{item.caption} <ArrowUpRight size={14} /></span></button>)}</div>
  </div><AnimatePresence>{selected !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><button className="lightbox-close" aria-label="Close gallery" onClick={() => setSelected(null)}><X /></button><button className="lightbox-prev" aria-label="Previous photo" onClick={e => { e.stopPropagation(); move(-1) }}><ArrowLeft /></button><motion.figure key={selected} initial={{ scale: .97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={e => e.stopPropagation()}><img src={school.gallery[selected].image} alt={school.gallery[selected].caption} /><figcaption>{school.gallery[selected].caption}</figcaption></motion.figure><button className="lightbox-next" aria-label="Next photo" onClick={e => { e.stopPropagation(); move(1) }}><ArrowRight /></button></motion.div>}</AnimatePresence></section>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const handleSubmit = e => { e.preventDefault(); setSent(true) }
  return <section className="contact" id="contact"><div className="contact-top"><div className="container contact-top-inner"><div><p className="eyebrow">ADMISSIONS ARE OPEN</p><h2>Give your child<br /><em>a strong start.</em></h2></div><a className="contact-circle" href={`https://wa.me/${school.contact.whatsapp}`} target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={17} /></a></div></div>
    <div className="container contact-body"><div className="contact-details"><div><span className="detail-label">COME FIND US</span><a href={school.contact.maps} target="_blank" rel="noreferrer">{school.contact.address}<ArrowUpRight size={14} /></a></div><div><span className="detail-label">CALL OR WRITE</span><a href={`tel:${school.contact.phone.replaceAll(' ', '')}`}>{school.contact.phone}</a><a href={`mailto:${school.contact.email}`}>{school.contact.email}</a></div><div><span className="detail-label">ADMISSIONS</span><p>Admissions are open for the 2026–27 academic year.</p><a href={`https://wa.me/${school.contact.whatsapp}`} className="whatsapp-link">Chat with admissions <ArrowUpRight size={15} /></a></div></div>
      <form className="enquiry" onSubmit={handleSubmit}><p className="eyebrow">A NOTE TO OUR TEAM</p><h3>Tell us a little about your family.</h3>{sent ? <div className="form-success"><Check size={20} /><div><b>Thank you for reaching out.</b><span>Our admissions team will be in touch soon.</span></div></div> : <><div className="form-row"><label>Your name<input required name="name" placeholder="The name we can call you" /></label><label>Your email<input required type="email" name="email" placeholder="you@example.com" /></label></div><label>What would you like to know?<select name="interest" defaultValue=""><option value="" disabled>Choose a starting point</option><option>Admissions & fees</option><option>Book a school visit</option><option>Learning at Dayanand High School</option></select></label><button type="submit" className="form-submit">Send a little hello <ArrowUpRight size={16} /></button></>}</form>
    </div><div className="map-strip"><iframe title="Map showing Dayanand High School in Amarchinta, Wanaparthy, Telangana" loading="lazy" src={school.contact.mapEmbed} /></div>
  </section>
}

function Footer() {
  return <footer className="footer"><div className="container footer-main"><div className="footer-brand"><Brand light /><p>Building bright futures since 1994.<br />{school.contact.address}</p></div><div className="footer-nav"><span>TAKE A LOOK AROUND</span>{navigation.map(x => <a key={x.href} href={x.href}>{x.label}</a>)}</div><div className="footer-social"><span>COME SAY HI</span>{school.socials.map(x => <a key={x.label} href={x.href} target="_blank" rel="noreferrer">{x.label} <ArrowUpRight size={14} /></a>)}</div><div className="footer-mark">D.</div></div><div className="container footer-bottom"><span>© 2026 Dayanand High School. Made with care.</span><span>A school website by <a href="https://techvedhabees.com" target="_blank" rel="noreferrer">TechVedhaBees <ArrowUpRight size={12} /></a></span><a className="back-top" href="#top">Back to the top <ArrowUpRight size={13} /></a></div></footer>
}

export default function App() {
  useEffect(() => {
    const handleMissingPhoto = event => {
      if (!(event.target instanceof HTMLImageElement)) return
      event.target.style.display = 'none'
      event.target.parentElement?.classList.add('photo-pending')
    }
    document.addEventListener('error', handleMissingPhoto, true)
    return () => document.removeEventListener('error', handleMissingPhoto, true)
  }, [])
  return <><Navbar /><main><Hero /><Facilities /><Statistics /><About /><Leadership /><Achievements /><Testimonials /><Gallery /><Contact /></main><Footer /></>
}
