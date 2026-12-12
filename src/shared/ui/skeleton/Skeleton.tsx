import { cn } from '@/shared/lib'
import styles from './Skeleton.module.scss'

export const Skeleton = ({ className }: { className?: string }) => (
  <span className={cn(styles.skeleton, className)} aria-hidden="true" />
)
