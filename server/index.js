import express from 'express'
import { createPool } from 'mysql2/promise'

const { DB_HOST, DB_PORT, DB_SOCKET, DB_USER, DB_PASSWORD, DB_NAME, HOST, PORT } = process.env

if (!DB_USER || !DB_PASSWORD || !DB_NAME) {
  throw new Error('Set DB_USER, DB_PASSWORD and DB_NAME before starting the API')
}

const pool = createPool({
  host: DB_HOST || '127.0.0.1',
  port: Number(DB_PORT || 3306),
  socketPath: DB_SOCKET || undefined,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  charset: 'utf8mb4',
  jsonStrings: true,
  connectTimeout: 3000,
  connectionLimit: 4,
  queueLimit: 12,
})

const projectsQuery = `
  SELECT p.id, p.title, p.subtitle, p.category, p.description, p.tags, p.highlights, p.year,
         p.github_url, p.figma_url, p.thumbnail_small, p.thumbnail_large,
         photo.image_url AS photo_url, photo.alt_text AS photo_alt
  FROM projects AS p
  LEFT JOIN project_photos AS photo ON photo.project_id = p.id
  ORDER BY p.sort_order, p.id, photo.sort_order
`

const skillsQuery = `
  SELECT id, name, category, icon_url AS iconUrl
  FROM skills
  ORDER BY category, sort_order, id
`

function toProject({ github_url, figma_url, thumbnail_small, thumbnail_large, tags, highlights, ...project }) {
  return {
    ...project,
    tags: JSON.parse(tags),
    highlights: JSON.parse(highlights),
    githubUrl: github_url ?? undefined,
    figmaUrl: figma_url ?? undefined,
    thumbnail: thumbnail_small && thumbnail_large
      ? { small: thumbnail_small, large: thumbnail_large }
      : undefined,
  }
}

function toProjects(rows) {
  const projects = new Map()

  for (const { photo_url, photo_alt, ...row } of rows) {
    const project = projects.get(row.id) ?? toProject(row)
    if (photo_url) {
      project.photos ??= []
      project.photos.push({ url: photo_url, alt: photo_alt ?? undefined })
    }
    projects.set(project.id, project)
  }

  return [...projects.values()]
}

const app = express()
app.enable('case sensitive routing')
app.enable('strict routing')
app.disable('x-powered-by')
app.disable('etag')

app.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store')
  next()
})

function readList(resource, sql, format = (rows) => rows) {
  return async (request, response) => {
    if (request.method !== 'GET') {
      response.set('Allow', 'GET').status(405).json({ error: 'Method not allowed' })
      return
    }

    try {
      const [rows] = await pool.query({ sql, timeout: 3000 })
      response.json(format(rows))
    } catch (error) {
      console.error(`${resource} unavailable:`, error.code || error.name)
      response.status(503).json({ error: `${resource} unavailable` })
    }
  }
}

app.all('/api/projects', readList('Projects', projectsQuery, toProjects))
app.all('/api/skills', readList('Skills', skillsQuery))

app.use((_request, response) => {
  response.status(404).json({ error: 'Not found' })
})

app.listen(Number(PORT || 3001), HOST || '127.0.0.1')
