
import { motion } from 'motion/react'

export default function ProjectScreen({
  project,
  offset,
  active,
  onSelect,
  reducedMotion,
  interactive,
}) {
  const distance = Math.abs(offset)

  const imageUrl = `${import.meta.env.BASE_URL}${project.image.replace(/^\//, '')}`

  return (
    <motion.div
      className={`live-project-panel ${
        active ? 'is-active' : ''
      }`}
      initial={false}
      animate={{
        x: `${offset * 67}%`,
        z: -distance * 280,
        rotateY: offset * -24,
        scale: active ? 1 : 0.88,
        opacity:
          distance === 0
            ? 1
            : distance === 1
              ? 0.65
              : 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 1.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        zIndex: 20 - distance,
        pointerEvents: distance > 1 ? 'none' : 'auto',
        '--panel-accent': project.color,
      }}
      aria-hidden={!active}
    >
      <div className="live-project-media">
        {/* Original preview as a background */}
        <img
          src={imageUrl}
          alt={`${project.title} preview`}
          className="live-project-image"
          draggable={false}
        />

        {/* Live website */}
        {active && (
          <iframe
            key={project.id}
            src={project.url}
            title={`${project.title} live preview`}
            className="live-project-iframe"
            loading="eager"
            tabIndex={interactive ? 0 : -1}
            style={{
              pointerEvents: interactive
                ? 'auto'
                : 'none',
            }}
          />
        )}

        {/* Select neighboring projects */}
        {!active && distance === 1 && (
          <button
            type="button"
            className="live-project-select"
            onClick={onSelect}
            aria-label={`Preview ${project.title}`}
            tabIndex={-1}
          />
        )}
      </div>
    </motion.div>
  )
}
