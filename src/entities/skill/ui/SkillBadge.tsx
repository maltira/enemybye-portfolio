import { Skeleton } from '@/shared/ui'
import type { Skill } from '../model/types'
import styles from './SkillBadge.module.scss'
import { cn } from '@/shared/lib'

interface SkillBadgeProps {
  skill: Skill
  className?: string
}

export const SkillBadge = ({ skill, className }: SkillBadgeProps) => {
  return (
    <div className={cn(styles.skillBadge, className)} role="img" aria-label={skill.name} tabIndex={0}>
      <img src={skill.iconUrl} alt="" className={styles.icon} />
      <div className={styles.tooltip} aria-hidden="true">
        {skill.name}
      </div>
    </div>
  )
}

export const SkillBadgeSkeleton = () => (
  <div className={styles.skillBadge}>
    <Skeleton className={styles.placeholderIcon} />
  </div>
)
