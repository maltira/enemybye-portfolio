import { useRef, useState, type KeyboardEvent } from 'react'
import { arrowLeftIcon, arrowRightIcon } from '@/shared/assets'
import { cn } from '@/shared/lib'
import type { Project, ProjectPhoto, ProjectThumbnailSource } from '../model/types'
import { ProjectThumbnail } from './ProjectThumbnail'
import styles from './ProjectGallery.module.scss'

export const ProjectGallery = ({ project, sizes }: { project: Project; sizes: string }) => {
  const slides: { source?: ProjectThumbnailSource; photo?: ProjectPhoto }[] = [
    ...(project.thumbnail ? [{ source: project.thumbnail }] : []),
    ...(project.photos ?? []).map((photo) => ({ photo })),
  ]
  const trackRef = useRef<HTMLDivElement>(null)
  const pendingIndex = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const lastIndex = slides.length - 1
  const getSlideStep = (track: HTMLDivElement) => (track.scrollWidth - track.clientWidth) / lastIndex

  const move = (offset: -1 | 1) => {
    const track = trackRef.current
    if (!track) return

    const index = pendingIndex.current ?? activeIndex
    const next = Math.max(0, Math.min(lastIndex, index + offset))
    if (next === index) return

    pendingIndex.current = next
    track.scrollTo({ left: next * getSlideStep(track) })
  }

  const handleScroll = () => {
    const track = trackRef.current
    if (!track) return

    const step = getSlideStep(track)
    if (!step) return

    const index = Math.max(0, Math.min(lastIndex, Math.round(track.scrollLeft / step)))
    if (index !== activeIndex) setActiveIndex(index)
    if (pendingIndex.current !== null && Math.abs(track.scrollLeft - pendingIndex.current * step) <= 1) {
      pendingIndex.current = null
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const cancelPendingMove = () => {
    pendingIndex.current = null
  }

  return (
    <div className={styles.gallery}>
      <div
        ref={trackRef}
        className={cn(styles.track, project.id === 'clinic-schedule' && styles.clinicTrack)}
        role="group"
        aria-label="Фотографии проекта"
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onPointerDown={cancelPendingMove}
        onWheel={cancelPendingMove}
      >
        {slides.map(({ source, photo }, index) => (
          <div className={styles.slide} key={index} aria-hidden={index !== activeIndex}>
            <ProjectThumbnail source={source} photo={photo} sizes={sizes} alt={`${project.title}, фото ${index + 1}`} contain />
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <p role="status" style={{ opacity: 0.6 }}>Фото {activeIndex + 1} из {slides.length}</p>
        <div className={styles.arrows}>
          <button type="button" className={styles.arrow} aria-label="Предыдущее фото" disabled={activeIndex === 0} onClick={() => move(-1)}>
            <img src={arrowLeftIcon} alt="" />
          </button>
          <button type="button" className={styles.arrow} aria-label="Следующее фото" disabled={activeIndex === lastIndex} onClick={() => move(1)}>
            <img src={arrowRightIcon} alt="" />
          </button>
        </div>
      </div>
    </div>
  )
}
