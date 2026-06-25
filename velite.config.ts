import { defineConfig, defineCollection, s } from 'velite'

const careerCollection = defineCollection({
  name: 'Career',
  pattern: 'career/**/*.mdx',
  schema: s.object({
    slug: s.string(),
    company: s.string(),
    role: s.string(),
    startDate: s.string(),
    endDate: s.string().optional(),
    order: s.number(),
    summary: s.string(),
    tags: s.array(s.string()),
    highlights: s.array(s.string()),
    note: s.string().optional(),
  }),
})

const projectsCollection = defineCollection({
  name: 'Projects',
  pattern: 'projects/**/*.mdx',
  schema: s.object({
    slug: s.string(),
    title: s.string(),
    summary: s.string(),
    coverImage: s.string().optional(),
    tags: s.array(s.string()),
    category: s.string().default('security'),
    status: s.string().default('completed'),
    date: s.string(),
    order: s.number(),
    results: s.array(s.string()),
  }),
})

const aiLabCollection = defineCollection({
  name: 'AILab',
  pattern: 'ai-lab/**/*.mdx',
  schema: s.object({
    slug: s.string(),
    title: s.string(),
    badge: s.string(),
    badgeColor: s.string().default('blue'),
    summary: s.string(),
    features: s.array(s.string()),
    techStack: s.array(s.string()),
    result: s.string(),
    order: s.number(),
  }),
})

const blogCollection = defineCollection({
  name: 'Blog',
  pattern: 'blog/**/*.mdx',
  schema: s.object({
    slug: s.string(),
    title: s.string(),
    date: s.string(),
    summary: s.string(),
    category: s.string().default('security'),
    tags: s.array(s.string()).default([]),
  }),
})

export default defineConfig({
  collections: [careerCollection, projectsCollection, aiLabCollection, blogCollection],
})
