/**
 * Content utilities — loads Velite-generated JSON data.
 */

import careersData from '../../.velite/0.json'
import projectsData from '../../.velite/1.json'
import aiLabData from '../../.velite/2.json'
import blogsData from '../../.velite/3.json'

// ── Types (matching velite.config.ts schemas) ──

export interface Career {
  slug: string
  company: string
  role: string
  startDate: string
  endDate?: string
  order: number
  summary: string
  tags: string[]
  highlights: string[]
  note?: string
}

export interface Project {
  slug: string
  title: string
  summary: string
  coverImage?: string
  tags: string[]
  category: string
  status: string
  date: string
  order: number
  results: string[]
}

export interface AILabProject {
  slug: string
  title: string
  badge: string
  badgeColor: string
  summary: string
  features: string[]
  techStack: string[]
  result: string
  order: number
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  summary: string
  category: string
  tags: string[]
}

// ── Typed collections ──

export const careers: Career[] = careersData as Career[]
export const projects: Project[] = projectsData as Project[]
export const aiLabProjects: AILabProject[] = aiLabData as AILabProject[]
export const blogs: BlogPost[] = blogsData as BlogPost[]
