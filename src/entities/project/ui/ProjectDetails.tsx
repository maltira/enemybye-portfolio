import type { Project } from '../model/types'
import { LinkButton, Tag } from '@/shared/ui'
import { githubGrayIcon, figmaIcon } from '@/shared/assets'
import { cn } from '@/shared/lib'
import { ProjectGallery } from './ProjectGallery'
import { ProjectThumbnail } from './ProjectThumbnail'
import styles from './ProjectDetails.module.scss'

interface ProjectDetailsProps {
  project: Project
}

export const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  const githubLabel = project.githubUrl?.endsWith('/releases/latest') ? `Скачать ${project.title}` : 'GitHub'
  const sizes = '(max-width: 768px) calc(100vw - 72px), 616px'
  const photoCount = (project.thumbnail ? 1 : 0) + (project.photos?.length ?? 0)
  const isPromptGuard = project.id === 'prompt-guard'

  return (
    <div className={styles.details}>
      {/* Thumbnail */}
      {photoCount > 1 ? (
        <ProjectGallery key={project.id} project={project} sizes={sizes} />
      ) : (
        <div className={cn(styles.thumbnailWrapper, (project.id === 'veil' || isPromptGuard) && styles.fullThumbnail)}>
          <ProjectThumbnail source={project.thumbnail} photo={project.photos?.[0]} sizes={sizes} alt={project.title} contain={isPromptGuard} />
        </div>
      )}

      {/* Header / Title */}
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </div>
        <div className={styles.meta}>
          <Tag>{project.category}</Tag>
          <Tag>{project.year}</Tag>
        </div>
      </div>

      {/* About project */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>О проекте</h4>
        <p className={styles.description}>{project.description}</p>
      </div>

      {/* Highlights */}
      {project.highlights.length > 0 && (
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Ключевые особенности</h4>
          <ul className={styles.highlights}>
            {project.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Technologies */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Стек технологий</h4>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      {(project.githubUrl || project.figmaUrl) && (
        <div className={styles.actions}>
          {project.githubUrl && (
            <LinkButton href={project.githubUrl} iconSrc={githubGrayIcon}>
              {githubLabel}
            </LinkButton>
          )}
          {project.figmaUrl && (
            <LinkButton href={project.figmaUrl} iconSrc={figmaIcon} iconTone="color">
              Figma
            </LinkButton>
          )}
        </div>
      )}
    </div>
  )
}
