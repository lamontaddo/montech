
import { motion, useReducedMotion } from 'motion/react'
import {
  Globe,
  Smartphone,
  Cloud,
  Layers3,
  ShoppingBag,
  BrainCircuit,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

import Hero from './components/Hero'
import Portfolio3D from './components/Portfolio3D'
import bg from './assets/montech-icon.webp'
import './App.css'

const email = 'montech.enterprise.company@gmail.com'

const contactLink = `mailto:${email}?subject=${encodeURIComponent(
  'Project Inquiry — MonTech Enterprise'
)}`

// Services
const services = [
  {
    number: '01',
    title: 'Web Experiences',
    description:
      'Modern websites and powerful web applications that elevate your brand, connect with your audience and grow your business.',
    icon: Globe,
  },
  {
    number: '02',
    title: 'Mobile Applications',
    description:
      'Beautiful, intuitive iOS and Android applications designed around your business and the people you serve.',
    icon: Smartphone,
  },
  {
    number: '03',
    title: 'Cloud & Infrastructure',
    description:
      'Secure backend systems, databases, APIs and cloud solutions built to support your business as it grows.',
    icon: Cloud,
  },
  {
    number: '04',
    title: 'Digital Design',
    description:
      'Immersive interfaces, interactive 3D experiences and thoughtful digital design that make your brand impossible to ignore.',
    icon: Layers3,
  },
  {
    number: '05',
    title: 'E-commerce',
    description:
      'Online stores, booking systems, subscriptions and payment solutions that make doing business easier.',
    icon: ShoppingBag,
  },
  {
    number: '06',
    title: 'AI & Automation',
    description:
      'Intelligent tools, custom AI integrations and automated workflows that help you work smarter and reclaim your time.',
    icon: BrainCircuit,
  },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div
      className="site"
      style={{ '--bg': `url(${bg})` }}
    >
      <div className="bg-watermark" />

      {/* Navigation */}
      <header className="header">
        <div className="container header-inner">
          <a
            className="brand"
            href="#home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-mark" />
            monTech
            <span className="brand-sub">Enterprise</span>
          </a>

          <nav
            id="main-navigation"
            className={`nav ${menuOpen ? 'nav-open' : ''}`}
            aria-label="Main navigation"
          >
            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </a>

            <a
              href="#work"
              onClick={() => setMenuOpen(false)}
            >
              Work
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>

            <a
              href="#contact"
              className="btn btn--outline"
              onClick={() => setMenuOpen(false)}
            >
              Start a Project
              <ArrowUpRight size={15} />
            </a>
          </nav>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      <main>
        {/* Interactive 3D Hero */}
        <Hero />

        {/* Services */}
        <section
          id="services"
          className="section services-section"
        >
          <div className="container">
            <Reveal>
              <div className="section-kicker">
                <span />
                01 / OUR CAPABILITIES
              </div>

              <h2 className="display-heading">
                Your vision.
                <br />
                <em>Our technology.</em>
              </h2>

              <p className="section-description">
                From your first website to your next big
                innovation, we create technology that moves
                your business forward.
              </p>
            </Reveal>

            <div className="grid services-grid">
              {services.map((service, index) => (
                <Service
                  key={service.number}
                  {...service}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Interactive 3D Portfolio Showroom */}
        <section
          id="work"
          className="section work-section"
        >
          <div className="container">
            <Reveal>
              <div className="section-kicker">
                <span />
                02 / SELECTED WORK
              </div>

              <h2 className="display-heading">
                Ideas made
                <br />
                <em>real.</em>
              </h2>

              <p className="section-description">
                Explore the digital experiences we've brought
                to life. Real businesses. Real innovation.
                Real impact.
              </p>
            </Reveal>
          </div>

          {/* Full-width interactive WebGL showroom */}
          <Portfolio3D />

          <div className="container">
            <Reveal>
              <div className="portfolio-action">
                <a
                  href="https://lamontaddo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-secondary"
                >
                  Explore More Work
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* About / Mission */}
        <section
          id="about"
          className="section mission-section"
        >
          <div className="container mission-grid">
            <Reveal>
              <div className="section-kicker">
                <span />
                03 / OUR MISSION
              </div>

              <h2 className="display-heading">
                Technology
                <br />
                belongs to
                <br />
                <em>everyone.</em>
              </h2>
            </Reveal>

            <Reveal>
              <div className="mission-content">
                <p className="mission-lead">
                  Great technology shouldn't be reserved for
                  companies with massive budgets.
                </p>

                <p>
                  MonTech Enterprise exists to bring powerful,
                  modern technology to urban businesses,
                  entrepreneurs, churches, nonprofits and
                  growing organizations.
                </p>

                <p>
                  Whether you're launching your first business,
                  modernizing your organization or building the
                  next big idea, we meet you where you are.
                </p>

                <p>
                  We work with your vision, your goals and your
                  budget to create solutions that make sense
                  for you.
                </p>

                <a
                  href="#contact"
                  className="mission-link"
                >
                  Let's talk about your vision
                  <ArrowRight size={18} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Our Process */}
        <section className="section process-section">
          <div className="container">
            <Reveal>
              <div className="section-kicker">
                <span />
                04 / HOW WE BUILD
              </div>

              <h2 className="display-heading">
                From concept
                <br />
                <em>to creation.</em>
              </h2>
            </Reveal>

            <div className="process-grid">
              <ProcessStep
                number="01"
                title="Discover"
                description="We listen to your ideas, understand your business and identify what you actually need."
              />

              <ProcessStep
                number="02"
                title="Design"
                description="We turn your vision into a thoughtful, modern digital experience."
              />

              <ProcessStep
                number="03"
                title="Develop"
                description="We engineer your solution with performance, security and scalability in mind."
              />

              <ProcessStep
                number="04"
                title="Launch"
                description="We bring your product to life and help prepare your business for what comes next."
              />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="section contact-section"
        >
          <div className="contact-glow" />

          <div className="container contact">
            <Reveal>
              <div className="section-kicker contact-kicker">
                <span />
                05 / LET'S CONNECT
              </div>

              <h2 className="contact-heading">
                The future
                <br />
                <em>starts here.</em>
              </h2>

              <p className="contact-description">
                Every great idea starts with a conversation.
                Tell us what you're building, what you need
                and where you want to go.
              </p>

              <p className="contact-description">
                Let's figure out what's possible together.
              </p>

              <div className="contact-actions">
                <a
                  href={contactLink}
                  className="hero-primary"
                >
                  Start a Conversation
                  <ArrowUpRight size={20} />
                </a>
              </div>

              <a
                href={`mailto:${email}`}
                className="contact-email"
              >
                {email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-mark" />
              monTech
              <span className="brand-sub">Enterprise</span>
            </a>

            <span className="footer-tagline">
              Built for the culture. Engineered for the future.
            </span>
          </div>

          <div className="footer-links">
            <a
              href="https://lamontaddo.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </a>

            <a href={`mailto:${email}`}>
              Contact
            </a>

            <a href="#home">
              Back to top ↑
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          © {new Date().getFullYear()} MonTech Enterprise LLC.
          All rights reserved.
        </div>
      </footer>
    </div>
  )
}

// Scroll reveal
function Reveal({ children }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 35 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

// Interactive service card
function Service({
  number,
  title,
  description,
  icon: Icon,
  index,
}) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.article
      className="card service-card"
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 35 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -8, scale: 1.015 }
      }
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.45,
        delay: reducedMotion ? 0 : index * 0.06,
      }}
    >
      <div className="service-card-glow" />

      <div className="service-card-top">
        <div className="service-icon">
          <Icon size={30} strokeWidth={1.4} />
        </div>

        <span className="service-number">
          {number}
        </span>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <a
        href="#contact"
        className="service-arrow"
        aria-label={`Discuss ${title}`}
      >
        <ArrowUpRight size={19} />
      </a>
    </motion.article>
  )
}

// Process step
function ProcessStep({
  number,
  title,
  description,
}) {
  return (
    <Reveal>
      <div className="process-step">
        <span className="process-number">
          {number}
        </span>

        <div className="process-line" />

        <h3>{title}</h3>

        <p>{description}</p>
      </div>
    </Reveal>
  )
}
