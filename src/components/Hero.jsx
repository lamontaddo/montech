import { Component, lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'

const HeroScene = lazy(() => import('../scenes/HeroScene'))

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <div className="hero-orb-fallback" />
    }

    return this.props.children
  }
}

export default function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="hero-3d" id="home">
      <div className="hero-ambient" />

      <div className="hero-3d-container">
        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.9 }}
        >
          <div className="hero-eyebrow">
            <span className="hero-status-dot" />
            TECHNOLOGY WITHOUT LIMITS
          </div>

          <h1>
            Built for
            <br />
            the culture.
            <br />
            <span>Engineered for</span>
            <br />
            <span>the future.</span>
          </h1>

          <p className="hero-description">
            We bring world-class technology to businesses,
            entrepreneurs and communities. Powerful websites,
            intelligent applications and digital experiences
            built around your vision.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="hero-primary">
              Let's Build Together
              <ArrowUpRight size={19} />
            </a>

            <a href="#work" className="hero-secondary">
              Explore Our Work
              <ArrowDown size={17} />
            </a>
          </div>

          <div className="hero-disciplines">
            WEB <span />
            MOBILE <span />
            AI <span />
            CLOUD
          </div>
        </motion.div>

        <div className="hero-visual" aria-hidden="true">
          <SceneBoundary>
            <Suspense fallback={<div className="hero-orb-fallback" />}>
              <HeroScene />
            </Suspense>
          </SceneBoundary>

          <div className="hero-visual-label">
            <span>01 / THE DIGITAL CORE</span>
            <span>MONTECH ENTERPRISE</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom-line" />
    </section>
  )
}