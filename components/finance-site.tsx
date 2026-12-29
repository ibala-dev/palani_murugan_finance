'use client'

import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, Bike, CarFront, Check, ChevronRight, CircleHelp, Menu, MessageCircle, Phone, ShieldCheck, Sparkles, Truck, UserRound, Wallet, X, MapPin, Send } from 'lucide-react'

const whatsappNumber = '919344580401'
const defaultMessage = 'Hello  Sri Palani Murugan Auto Finance, I am interested in vehicle finance. Please share more details.'
const waLink = (message = defaultMessage) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]
const services = [
  { title: 'Two Wheeler Finance', detail: 'Explore finance assistance for the two-wheeler that fits your everyday journey.', icon: Bike },
  { title: 'Four Wheeler Finance', detail: 'Personalized guidance as you consider finance options for a car or family vehicle.', icon: CarFront },
  { title: 'Used Vehicle Finance', detail: 'Support navigating finance enquiries for pre-owned vehicles.', icon: Wallet },
  { title: 'Commercial Vehicle Finance', detail: 'Assistance for those looking to finance a vehicle for work or business.', icon: Truck },
  { title: 'Vehicle Loan Assistance', detail: 'A helpful point of contact to discuss your vehicle finance requirements.', icon: CircleHelp },
]
const advantages = [
  { title: 'Customer-Friendly Assistance', detail: 'A welcoming, approachable experience from your first enquiry.', icon: UserRound },
  { title: 'Transparent Communication', detail: 'Clear conversations to help you understand your options.', icon: ShieldCheck },
  { title: 'Personalized Finance Guidance', detail: 'Support shaped around your vehicle and individual requirements.', icon: Sparkles },
  { title: 'Reliable Customer Support', detail: 'Speak directly with our local team whenever you need assistance.', icon: MessageCircle },
]

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return <a href="#home" className={`brand ${inverse ? 'brand-inverse' : ''}`} aria-label="Pazhani Murugan Auto Finance home">
    <span className="brand-emblem"><span></span><span className="emblem-line"/><span>வேல்</span></span>
    <span className="brand-copy"><strong>Sri Palani Murugan<br className="brand-break"/> Auto Finance</strong><span lang="ta"> ஸ்ரீ  பழனி முருகன் ஆட்டோ பைனான்ஸ்</span></span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="header-inner wrap">
    <BrandMark />
    <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
    <a className="button button-gold header-call" href="tel:+916379570401"><Phone size={16}/> Call Now</a>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{navLinks.map(link => <a onClick={() => setOpen(false)} key={link.href} href={link.href}>{link.label}<ChevronRight size={16}/></a>)}<a className="mobile-call" href="tel:+916379570401"><Phone size={16}/> Call Bhuvanesh</a></nav>}</header>
}

function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function Hero() {
  return <section className="hero" id="home"><div className="hero-pattern" aria-hidden="true"/><div className="wrap hero-grid">
    <div className="hero-copy"><div className="hero-kicker"><span/> A LOCAL FINANCE PARTNER IN THALAYUTHU</div><p className="hero-tamil" lang="ta">ஸ்ரீ  பழனி முருகன் ஆட்டோ பைனான்ஸ்</p><h1>Your trusted partner<br/>for <em>vehicle finance.</em></h1><p className="hero-description">Making your vehicle ownership journey easier with personalized finance assistance and reliable customer support.</p>
      <div className="hero-tagline"><span lang="ta">நம்பிக்கை – நாணயம் – உயர்வு</span><i/></div>
      <div className="hero-actions"><a className="button button-gold" href="tel:+916379570401"><Phone size={17}/> Call Now</a><a className="button button-outline-light" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Enquire on WhatsApp</a></div>
      <div className="hero-note"><ShieldCheck size={17}/><span>Personal guidance. Clear conversations. Local care.</span></div>
    </div>
    <div className="hero-art"><div className="art-frame"><Image
  src="/murugan-finance-hero.png"
  alt="A reverent illustration of Lord Murugan with a golden vel"
  fill
  priority
  sizes="(max-width: 760px) 90vw, 48vw"
  className="murugan-image"
/><div className="art-caption"><span className="caption-mark">வெற்றி வேல்</span><span>Rooted in trust. Here for your journey.</span></div></div><div className="art-side-label">THALAYUTHU, PALANI · TAMIL NADU</div></div>
  </div><a className="scroll-cue" href="#services" aria-label="Scroll to services"><ArrowDown size={16}/></a></section>
}

function Services() {
  return <section className="section services-section" id="services"><div className="wrap"><SectionHeading eyebrow="HOW WE CAN HELP" title="Our finance services" description="Practical assistance for your next vehicle journey. Start a conversation and tell us what you are looking for."/>
    <div className="services-grid">{services.map((service, i) => {const Icon = service.icon; return <article className="service-card" key={service.title}><div className="service-card-top"><span className="service-icon"><Icon size={22}/></span><span className="service-number">0{i + 1}</span></div><h3>{service.title}</h3><p>{service.detail}</p><a href={waLink(`Hello  Pazhani Murugan Auto Finance, I am interested in ${service.title.toLowerCase()}. Please share more details.`)} target="_blank" rel="noreferrer" className="text-link">Enquire now <ArrowRight size={15}/></a></article>})}</div>
    <p className="service-disclaimer">Finance options, terms and eligibility may vary. Please contact us to discuss your requirements.</p>
  </div></section>
}

function About() {
  return <section className="section about-section" id="about"><div className="wrap about-grid"><div className="about-visual"><div className="about-image-wrap"><Image src="/murugan-finance-hero.png" alt="Lord Murugan, a symbol of strength and guidance" fill sizes="(max-width: 760px) 90vw, 40vw" className="about-image"/><div className="about-seal"><span lang="ta">நம்பிக்கை</span><span className="seal-dot">✦</span><span>PALANI · TAMIL NADU</span></div></div><div className="about-side-note">A trusted local presence<br/>for your next journey</div></div>
    <div className="about-copy"><span className="eyebrow">A NAME YOU CAN SPEAK TO</span><h2>Finance guidance,<br/><em>with a personal touch.</em></h2><p>Sri Pazhani Murugan Auto Finance is dedicated to helping customers explore vehicle finance options with personalized assistance and customer-focused service. We believe in building lasting relationships through trust, transparency and reliability.</p><p>Based in MG Valasu, near Thazhaiyuthu in Palani, we are proud to serve our community with a straightforward, human approach to vehicle finance enquiries.</p><div className="about-person"><div className="person-icon"><UserRound size={20}/></div><div><strong>Speak with Bhuvanesh</strong><span>Your local point of contact</span></div><a href="tel:+916379570401" aria-label="Call Bhuvanesh"><ArrowRight size={18}/></a></div></div>
  </div></section>
}

function WhyUs() {
  return <section className="section why-section" id="why-us"><div className="why-ornament" aria-hidden="true"/><div className="wrap"><SectionHeading eyebrow="THE WAY WE WORK" title="Good guidance starts with trust." description="A thoughtful, customer-first approach at every step of your enquiry." light/><div className="advantages-grid">{advantages.map((item, i) => {const Icon = item.icon; return <article className="advantage" key={item.title}><span className="adv-icon"><Icon size={21}/></span><span className="adv-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>})}</div></div></section>
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const message = [
      'Hello Sri Pazhani Murugan Auto Finance, I would like to enquire about vehicle finance.',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `Vehicle type: ${formData.get('vehicle') || 'Not specified'}`,
      `Finance requirement: ${formData.get('requirement') || 'Not specified'}`,
      `Message: ${formData.get('message') || 'No additional message'}`,
    ].join('\n')
    setSubmitted(true)
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }
  return <form className="contact-form" onSubmit={handleSubmit} onChange={() => setSubmitted(false)}><div className="form-top"><span className="eyebrow">SEND AN ENQUIRY</span><h3>Tell us what you need.</h3><p>Your details open in WhatsApp so you can send your enquiry directly.</p></div>
    <div className="form-row"><label>Full name<input name="name" autoComplete="name" placeholder="Your name" required/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9()\s-]{8,18}" placeholder="Your contact number" required/></label></div>
    <div className="form-row"><label>Vehicle type<select name="vehicle" defaultValue=""><option value="" disabled>Select a vehicle</option><option>Two wheeler</option><option>Four wheeler</option><option>Commercial vehicle</option><option>Used vehicle</option><option>Other</option></select></label><label>Finance requirement<input name="requirement" placeholder="A brief overview"/></label></div>
    <label>Message<textarea name="message" rows={3} placeholder="Share a little more about what you are looking for"/></label>
    <button className="button button-navy form-submit" type="submit"><Send size={16}/>{submitted ? 'Open WhatsApp again' : 'Continue on WhatsApp'}<ArrowRight size={16}/></button><p className="privacy-note">Your message is sent only when you press Send in WhatsApp.</p>
  </form>
}

function Contact() {
  const mapQuery = encodeURIComponent('MG Valasu, Thazhaiyuthu, Palani, Tamil Nadu, India')
  return <section className="section contact-section" id="contact"><div className="wrap"><SectionHeading eyebrow="LET'S TALK" title="Your next journey starts here." description="Reach out to discuss your vehicle finance enquiry. We would be glad to help."/><div className="contact-grid"><div className="contact-details"><div className="contact-intro"><span className="contact-avatar"><UserRound size={21}/></span><div><span>YOUR LOCAL CONTACT</span><h3>Bhuvanesh</h3></div></div><div className="contact-methods"><div className="contact-method"><span className="method-icon"><Phone size={18}/></span><div><span>CALL US</span><a href="tel:+916379570401">+91 63795 70401</a><a href="tel:+919344580401">+91 93445 80401</a></div></div><div className="contact-method"><span className="method-icon"><MapPin size={18}/></span><div><span>VISIT US</span><p>MG Valasu, Thazhaiyuthu,<br/>Palani, Tamil Nadu, India.</p><a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={14}/></a></div></div><a className="button button-whatsapp" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat with us on WhatsApp</a></div>
      <div className="map-card"><iframe title="Map showing MG Valasu, Thazhaiyuthu, Palani" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer"><MapPin size={15}/> MG Valasu, Palani <ArrowRight size={14}/></a></div></div><ContactForm/></div></div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="wrap"><div className="footer-main"><div className="footer-brand-col"><BrandMark inverse/><p>Personalized vehicle finance assistance, rooted in trust and local care.</p><span className="footer-tagline" lang="ta">நம்பிக்கை – நாணயம் – உயர்வு</span></div><div className="footer-col"><h3>Explore</h3>{navLinks.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}</div><div className="footer-col"><h3>Our services</h3>{services.slice(0, 4).map(item => <a href="#services" key={item.title}>{item.title}</a>)}</div><div className="footer-col footer-contact"><h3>Get in touch</h3><a href="tel:+916379570401">+91 63795 70401</a><a href="tel:+919344580401">+91 93445 80401</a><span>MG Valasu, Thazhaiyuthu,<br/>Palani, Tamil Nadu, India.</span><a className="footer-wa" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a></div></div><div className="footer-bottom"><span>© 2026 Sri Pazhani Murugan Auto Finance. All Rights Reserved.</span><a href="#home">Back to top ↑</a></div></div></footer>
}

export default function FinanceSite() {
  return <><Header/><main><Hero/><div className="trust-strip"><div className="wrap trust-strip-inner"><span><Check size={15}/> Personal customer assistance</span><i/><span><Check size={15}/> Based in THALAYUTHU, Palani, Tamil Nadu</span><i/><span><Check size={15}/> Speak directly with our team</span></div></div><Services/><About/><WhyUs/><Contact/></main><Footer/><a className="floating-whatsapp" href={waLink()} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={25}/><span>Chat with us</span></a></>
}
