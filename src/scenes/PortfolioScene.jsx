
import { useState, useEffect } from 'react'
import { useReducedMotion } from 'motion/react'

import {
  MousePointer2,
  Eye,
  ArrowUpRight,
} from 'lucide-react'

import ProjectScreen from './ProjectScreen'
import { projects } from '../projects'

export default function PortfolioScene({
  activeIndex,
  onSelect,
}) {
  const reducedMotion = useReducedMotion()
  const [interactive, setInteractive] = useState(false)

  const total = projects.length
  const activeProject = projects[activeIndex]

  useEffect(() => {
    setInteractive(false)
  }, [activeIndex])

  function getOffset(index) {
    let offset = index - activeIndex

    if (offset > total / 2) {
      offset -= total
    }

    if (offset < -total / 2) {
      offset += total
    }

    return offset
  }

  return (
    <div className="live-showroom-scene">
      <div
        className="live-showroom-glow"
        style={{
          '--scene-accent': activeProject.color,
        }}
      />

      <div className="live-showroom-perspective">
        {projects.map((project, index) => (
          <ProjectScreen
            key={project.id}
            project={project}
            offset={getOffset(index)}
            active={index === activeIndex}
            onSelect={() => onSelect(index)}
            reducedMotion={reducedMotion}
            interactive={interactive}
          />
        ))}
      </div>

      <div className="live-showroom-controls">
        <button
          type="button"
          className={`live-interaction-button ${
            interactive ? 'is-interactive' : ''
          }`}
          onClick={() =>
            setInteractive((current) => !current)
          }
          aria-pressed={interactive}
        >
          {interactive ? (
            <>
              <Eye size={15} />
              Preview Mode
            </>
          ) : (
            <>
              <MousePointer2 size={15} />
              Interact With Website
            </>
          )}
        </button>

        <a
          href={activeProject.url}
          target="_blank"
          rel="noopener noreferrer"
          className="live-interaction-button"
        >
          Open Full Website
          <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  )
}
