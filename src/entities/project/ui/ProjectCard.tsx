import type { KeyboardEvent } from 'react'
import { Skeleton } from '@/shared/ui'
import type { Project } from '../model/types'
import { ProjectThumbnail } from './ProjectThumbnail'
import { ProjectTags } from './ProjectTags'
import styles from './ProjectCard.module.scss'

export interface ProjectCardProps {
  project: Project
  onClick?: (project: Project) => void
}

export const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick?.(project)
    }
  }

  return (
    <div
      className={styles.card}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} — подробнее о проекте`}
      onClick={() => onClick?.(project)}
      onKeyDown={handleKeyDown}
    >
      {/* Thumbnail */}
      <div className={styles.thumbnailWrapper}>
        <ProjectThumbnail source={project.thumbnail} photo={project.photos?.[0]} sizes="284px" alt={project.title} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.information}>
          <div className={styles.header}>
            <h3 className={styles.title}>{project.title}</h3>
            <span className={styles.year}>{project.year}</span>
          </div>

          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.description}>{project.description}</p>
        </div>

        <ProjectTags tags={project.tags} />
      </div>
    </div>
  )
}

export const ProjectCardSkeleton = () => (
  <div className={`${styles.card} ${styles.skeleton}`}>
    <Skeleton className={`${styles.thumbnailWrapper} ${styles.skeletonCover}`} />
    <div className={styles.content}>
      <div className={styles.information}>
        <Skeleton className={styles.skeletonTitle} />
        <Skeleton className={styles.skeletonLine} />
        <Skeleton className={styles.skeletonLine} />
        <Skeleton className={styles.skeletonLine} />
      </div>
      <div className={styles.skeletonTags}>
        <Skeleton />
        <Skeleton />
        <Skeleton />
      </div>
    </div>
  </div>
)
