import { albumNotFoundIcon } from '@/shared/assets'
import type { ProjectPhoto, ProjectThumbnailSource } from '../model/types'
import styles from './ProjectThumbnail.module.scss'
import { cn } from '@/shared/lib'

interface ProjectThumbnailProps {
  source?: ProjectThumbnailSource
  photo?: ProjectPhoto
  sizes: string
  alt?: string
  className?: string
  contain?: boolean
}

export const ProjectThumbnail = ({ source, photo, sizes, alt = 'Project cover', className, contain }: ProjectThumbnailProps) => {
  const imageUrl = source?.large ?? photo?.url

  return (
    <div className={cn(styles.imageWrapper, className)}>
      {imageUrl ? (
        <img
          src={imageUrl}
          srcSet={source ? `${source.small} 600w, ${source.large} 1280w` : undefined}
          sizes={source ? sizes : undefined}
          alt={source ? alt : photo?.alt ?? alt}
          loading="lazy"
          decoding="async"
          className={cn(styles.image, contain && styles.contain)}
        />
      ) : (
        <div className={styles.placeholder}>
          <img src={albumNotFoundIcon} alt={alt} className={styles.placeholderIcon} />
        </div>
      )}
    </div>
  )
}
