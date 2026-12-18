
import {
    Component,
    lazy,
    Suspense,
    useRef,
    useState,
    useEffect,
  } from 'react'
  
  import {
    motion,
    AnimatePresence,
    useReducedMotion,
    useInView,
  } from 'motion/react'
  
  import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    MoveHorizontal,
    Play,
    Pause,
  } from 'lucide-react'
  
  import { projects } from '../projects'
  
  const PortfolioScene = lazy(
    () => import('../scenes/PortfolioScene')
  )
  
  const AUTOPLAY_INTERVAL = 5000
  
  class PortfolioBoundary extends Component {
    state = { failed: false }
  
    static getDerivedStateFromError() {
      return { failed: true }
    }
  
    render() {
      if (this.state.failed) {
        return this.props.fallback
      }
  
      return this.props.children
    }
  }
  
  export default function Portfolio3D() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [isPlaying, setIsPlaying] = useState(true)
    const [isTouching, setIsTouching] = useState(false)
    const [isPageVisible, setIsPageVisible] = useState(
      () => !document.hidden
    )
  
    const touchStart = useRef(null)
    const stageRef = useRef(null)
  
    const reducedMotion = useReducedMotion()
  
    const isInView = useInView(stageRef, {
      amount: 0.3,
    })
  
    const activeProject = projects[activeIndex]
    const total = projects.length
  
    const autoplayActive =
      isPlaying &&
      !isHovered &&
      !isFocused &&
      !isTouching &&
      !reducedMotion &&
      isInView &&
      isPageVisible
  
    // Pause autoplay when the browser tab is hidden
    useEffect(() => {
      function handleVisibilityChange() {
        setIsPageVisible(!document.hidden)
      }
  
      document.addEventListener(
        'visibilitychange',
        handleVisibilityChange
      )
  
      return () => {
        document.removeEventListener(
          'visibilitychange',
          handleVisibilityChange
        )
      }
    }, [])
  
    // Automatic carousel rotation
    useEffect(() => {
      if (!autoplayActive || total < 2) return
  
      const timer = window.setTimeout(() => {
        setActiveIndex(
          (current) => (current + 1) % total
        )
      }, AUTOPLAY_INTERVAL)
  
      return () => window.clearTimeout(timer)
    }, [
      activeIndex,
      autoplayActive,
      total,
    ])
  
    // Manual navigation
    function navigate(direction) {
      setActiveIndex(
        (current) =>
          (current + direction + total) % total
      )
    }
  
    // Keyboard navigation
    function handleKeyDown(event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        navigate(-1)
      }
  
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        navigate(1)
      }
    }
  
    // Mobile swipe controls
    function handleTouchStart(event) {
      setIsTouching(true)
  
      touchStart.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      }
    }
  
    function handleTouchEnd(event) {
      if (touchStart.current !== null) {
        const differenceX =
          touchStart.current.x -
          event.changedTouches[0].clientX
  
        const differenceY =
          touchStart.current.y -
          event.changedTouches[0].clientY
  
        if (
          Math.abs(differenceX) > 50 &&
          Math.abs(differenceX) > Math.abs(differenceY)
        ) {
          navigate(differenceX > 0 ? 1 : -1)
        }
      }
  
      touchStart.current = null
      setIsTouching(false)
    }
  
    function handleTouchCancel() {
      touchStart.current = null
      setIsTouching(false)
    }
  
    // Fallback for unsupported WebGL devices
    const fallback = (
      <div className="showroom-fallback">
        <img
          src={`${import.meta.env.BASE_URL}${activeProject.image.replace(/^\//, '')}`}
          alt={`${activeProject.title} website`}
        />
      </div>
    )
  
    return (
      <div
        className="portfolio-showroom"
        style={{
          '--project-accent': activeProject.color,
        }}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            setIsFocused(false)
          }
        }}
        role="region"
        aria-label="Interactive project showroom"
        tabIndex={0}
      >
        {/* Showroom header */}
        <div className="showroom-topbar">
          <div className="showroom-status">
            <span />
            MONTECH DIGITAL SHOWROOM
          </div>
  
          <div className="showroom-counter">
            {String(activeIndex + 1).padStart(2, '0')}
            <span> / </span>
            {String(total).padStart(2, '0')}
          </div>
        </div>
  
        {/* Interactive 3D stage */}
        <div
          ref={stageRef}
          className="showroom-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
        >
          <div className="showroom-ambient" />
  
          <PortfolioBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <PortfolioScene
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
              />
            </Suspense>
          </PortfolioBoundary>
  
          {/* Previous project */}
          <button
            type="button"
            className="showroom-arrow showroom-arrow-left"
            aria-label="Previous project"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft
              size={25}
              strokeWidth={1.5}
            />
          </button>
  
          {/* Next project */}
          <button
            type="button"
            className="showroom-arrow showroom-arrow-right"
            aria-label="Next project"
            onClick={() => navigate(1)}
          >
            <ChevronRight
              size={25}
              strokeWidth={1.5}
            />
          </button>
        </div>
  
        {/* Project information */}
        <div className="showroom-information">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 15,
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: -15,
                    }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="showroom-project-details"
            >
              <div className="showroom-category">
                {activeProject.category}
              </div>
  
              <h3>{activeProject.title}</h3>
  
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-primary"
              >
                Visit Live Website
                <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </AnimatePresence>
  
          {/* Pagination */}
          <div className="showroom-pagination">
            {projects.map((project, index) => (
              <button
                type="button"
                key={project.id}
                className={
                  index === activeIndex
                    ? 'active'
                    : ''
                }
                aria-label={`Show ${project.title}`}
                aria-current={
                  index === activeIndex
                    ? 'true'
                    : undefined
                }
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
  
          {/* Autoplay progress indicator */}
          {!reducedMotion && (
            <div
              className="showroom-autoplay"
              aria-hidden="true"
            >
              <div className="showroom-progress-track">
                {autoplayActive && (
                  <motion.div
                    key={activeIndex}
                    className="showroom-progress-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: AUTOPLAY_INTERVAL / 1000,
                      ease: 'linear',
                    }}
                  />
                )}
              </div>
            </div>
          )}
  
          {/* Play / pause controls */}
          {!reducedMotion && (
            <button
              type="button"
              className="showroom-playback"
              aria-label={
                isPlaying
                  ? 'Pause automatic rotation'
                  : 'Resume automatic rotation'
              }
              onClick={() =>
                setIsPlaying((current) => !current)
              }
            >
              {isPlaying ? (
                <>
                  <Pause size={12} />
                  Pause autoplay
                </>
              ) : (
                <>
                  <Play size={12} />
                  Resume autoplay
                </>
              )}
            </button>
          )}
  
          <div className="showroom-instructions">
            <MoveHorizontal size={15} />
            EXPLORE THE SHOWROOM
          </div>
        </div>
  
        {/* Project thumbnails */}
      </div>
    )
  }
  