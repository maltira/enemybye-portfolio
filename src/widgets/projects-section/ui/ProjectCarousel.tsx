import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import type { Project } from '@/entities/project'
import { ProjectCard, ProjectCardSkeleton } from '@/entities/project'
import { arrowLeftIcon, arrowRightIcon } from '@/shared/assets'
import { cn, useDragScroll } from '@/shared/lib'
import styles from './ProjectCarousel.module.scss'

interface ProjectCarouselProps {
  projects: Project[]
  onSelectProject: (project: Project) => void
}

function closestPosition(positions: number[], left: number) {
  return positions.reduce((closest, position, index) => (
    Math.abs(position - left) < Math.abs(positions[closest] - left) ? index : closest
  ), 0)
}

export const ProjectCarousel = ({ projects, onSelectProject }: ProjectCarouselProps) => {
  const [positions, setPositions] = useState([0])
  const [activeIndex, setActiveIndex] = useState(0)
  const pendingPosition = useRef<number | null>(null)

  const scrollToPosition = useCallback((track: HTMLDivElement, left: number) => {
    pendingPosition.current = Math.abs(track.scrollLeft - left) > 1 ? left : null
    if (pendingPosition.current === null) delete track.dataset.dragging
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' })
  }, [])

  const snapAfterDrag = useCallback((track: HTMLDivElement, releasedAt: number) => {
    scrollToPosition(track, positions[closestPosition(positions, releasedAt)])
  }, [positions, scrollToPosition])

  const { ref: scrollRef, isDraggingRef } = useDragScroll(snapAfterDrag)
  const lastIndex = positions.length - 1
  const currentPosition = activeIndex + 1

  useEffect(() => {
    const track = scrollRef.current
    if (!track) return

    const observer = new ResizeObserver(() => {
      const maxScroll = track.scrollWidth - track.clientWidth
      const cards = Array.from(track.children) as HTMLElement[]
      const start = cards[0]?.offsetLeft ?? 0
      const stops = cards.map((card) => Math.min(card.offsetLeft - start, maxScroll))
      const nextPositions = stops.filter((stop, index) => index === 0 || stop - stops[index - 1] > 1)

      pendingPosition.current = null
      delete track.dataset.dragging
      setPositions(nextPositions.length ? nextPositions : [0])
      setActiveIndex(closestPosition(nextPositions, track.scrollLeft))
    })

    observer.observe(track)
    return () => observer.disconnect()
  }, [projects, scrollRef])

  const handleTrackScroll = () => {
    const track = scrollRef.current
    if (!track) return

    const left = track.scrollLeft
    const index = closestPosition(positions, left)
    if (index !== activeIndex) setActiveIndex(index)
    if (pendingPosition.current !== null && Math.abs(pendingPosition.current - left) <= 1) {
      pendingPosition.current = null
      delete track.dataset.dragging
    }
  }

  const move = (direction: -1 | 1) => {
    const track = scrollRef.current
    if (!track) return

    const index = closestPosition(positions, pendingPosition.current ?? track.scrollLeft)
    const nextIndex = Math.max(0, Math.min(lastIndex, index + direction))
    scrollToPosition(track, positions[nextIndex])
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || lastIndex === 0) return

    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
        break
      case 'Home':
      case 'End':
        event.preventDefault()
        if (scrollRef.current) scrollToPosition(scrollRef.current, positions[event.key === 'Home' ? 0 : lastIndex])
        break
    }
  }

  const cancelPendingScroll = () => {
    pendingPosition.current = null
    if (scrollRef.current) delete scrollRef.current.dataset.dragging
  }

  const preventDragClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.detail === 0 || !isDraggingRef.current) return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div className={styles.carouselRoot} onKeyDown={handleKeyDown}>
      <div
        className={styles.scrollTrack}
        ref={scrollRef}
        role="group"
        aria-label="Список проектов"
        tabIndex={lastIndex > 0 ? 0 : undefined}
        onScroll={handleTrackScroll}
        onPointerDown={cancelPendingScroll}
        onWheel={cancelPendingScroll}
        onFocus={cancelPendingScroll}
        onClickCapture={preventDragClick}
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={onSelectProject}
          />
        ))}
      </div>
      {lastIndex > 0 && (
        <div className={styles.controls}>
          <div className={styles.position}>
            <div
              className={styles.progress}
              role="progressbar"
              aria-valuenow={currentPosition}
              aria-valuemax={positions.length}
              aria-label="Позиция в списке проектов"
              aria-valuetext={`${currentPosition} из ${positions.length}`}
            >
              <span
                className={styles.progressFill}
                style={{ transform: `translateX(${100 * (currentPosition / positions.length - 1)}%)` }}
                aria-hidden="true"
              />
            </div>
            <span aria-hidden="true">{currentPosition} / {positions.length}</span>
          </div>
          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrowButton}
              onClick={() => move(-1)}
              disabled={activeIndex === 0}
              aria-label="Предыдущий проект"
            >
              <img src={arrowLeftIcon} alt="" />
            </button>
            <button
              type="button"
              className={styles.arrowButton}
              onClick={() => move(1)}
              disabled={activeIndex === lastIndex}
              aria-label="Следующий проект"
            >
              <img src={arrowRightIcon} alt="" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export const ProjectCarouselSkeleton = ({ isLoading }: { isLoading: boolean }) => (
  <div className={styles.carouselRoot}>
    <p className={styles.status} role="status">
      {isLoading ? 'Загружаем проекты…' : 'Проекты пока недоступны.'}
    </p>
    <div className={cn(styles.scrollTrack, styles.skeletonTrack)} aria-hidden="true">
      {[0, 1, 2, 3].map((index) => <ProjectCardSkeleton key={index} />)}
    </div>
  </div>
)
