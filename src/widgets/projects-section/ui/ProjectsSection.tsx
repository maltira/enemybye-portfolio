import { useEffect, useState } from 'react'
import { Container, TextWithIcon, TitleContainer } from '@/shared/ui'
import { layerSparkleIcon } from '@/shared/assets'
import type { Project } from '@/entities/project'
import { ProjectModal } from '@/features/project-modal'
import { ProjectCarousel, ProjectCarouselSkeleton } from './ProjectCarousel'
import styles from './ProjectsSection.module.scss'

type ProjectsState =
  | { status: 'loading' | 'error' }
  | { status: 'loaded'; projects: Project[] }

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [projectsState, setProjectsState] = useState<ProjectsState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    async function loadProjects() {
      try {
        const response = await fetch('/api/projects', { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)

        const projects: Project[] = await response.json()
        if (!controller.signal.aborted) setProjectsState({ status: 'loaded', projects })
      } catch {
        if (!controller.signal.aborted) setProjectsState({ status: 'error' })
      }
    }

    void loadProjects()
    return () => controller.abort()
  }, [])

  return (
    <Container className={styles.section}>
      {/* Title */}
      <TitleContainer as="h2">
        <span>Dev & Design</span>{' '}
        <TextWithIcon>
          <span>Selected</span>{' '}
          <img src={layerSparkleIcon} alt="" />{' '}
          <span>Projects</span>
        </TextWithIcon>
      </TitleContainer>

      {projectsState.status !== 'loaded' && (
        <ProjectCarouselSkeleton isLoading={projectsState.status === 'loading'} />
      )}
      {projectsState.status === 'loaded' && (
        projectsState.projects.length > 0
          ? <ProjectCarousel projects={projectsState.projects} onSelectProject={setSelectedProject} />
          : <p role="status">Пока нет проектов.</p>
      )}

      {/* Project Details Modal Feature */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Container>
  )
}
