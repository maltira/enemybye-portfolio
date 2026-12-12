import { Fragment, useEffect, useState } from 'react'
import { SkillBadge, SkillBadgeSkeleton, type Skill } from '@/entities/skill'
import styles from './SkillsSection.module.scss'

const placeholderGroups = [2, 3, 2, 3]

export const SkillsSection = () => {
  const [skills, setSkills] = useState<Skill[] | 'loading' | 'error'>('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadSkills() {
      try {
        const response = await fetch('/api/skills', { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)

        const data: Skill[] = await response.json()
        if (!controller.signal.aborted) setSkills(data)
      } catch {
        if (!controller.signal.aborted) setSkills('error')
      }
    }

    void loadSkills()
    return () => controller.abort()
  }, [])

  if (skills === 'loading' || skills === 'error') {
    return (
      <section id="skills" className={styles.section}>
        <p className={styles.status} role="status">
          {skills === 'loading' ? 'Загружаем навыки…' : 'Навыки пока недоступны.'}
        </p>
        {placeholderGroups.map((count, groupIndex) => (
          <Fragment key={groupIndex}>
            {groupIndex > 0 && <div className={styles.divider} aria-hidden="true" />}
            {Array.from({ length: count }, (_, index) => <SkillBadgeSkeleton key={index} />)}
          </Fragment>
        ))}
      </section>
    )
  }

  if (skills.length === 0) return null

  return (
    <section id="skills" className={styles.section}>
      {skills.map((skill, index) => {
        const isNewCategory = index > 0 && skill.category !== skills[index - 1].category

        return (
          <Fragment key={skill.id}>
            {isNewCategory && <div className={styles.divider} />}
            <SkillBadge skill={skill} />
          </Fragment>
        )
      })}
    </section>
  )
}
