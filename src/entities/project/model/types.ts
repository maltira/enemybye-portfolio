export interface ProjectThumbnailSource {
  small: string
  large: string
}

export interface ProjectPhoto {
  url: string
  alt?: string
}

export type ProjectCategory = 'Frontend' | 'Backend' | 'Full-stack' | 'ML'

export interface Project {
  id: string
  title: string
  subtitle: string
  category: ProjectCategory
  description: string
  tags: string[]
  highlights: string[]
  githubUrl?: string
  figmaUrl?: string
  thumbnail?: ProjectThumbnailSource
  photos?: ProjectPhoto[]
  year: string
}
