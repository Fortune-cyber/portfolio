const API_BASE =
  import.meta.env.VITE_API_BASE || 'http://localhost:8000'

async function safeJson(response) {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  if (!res.ok) {
    const data = await safeJson(res)
    const message = data?.detail || `Request failed: ${res.status}`
    throw new Error(message)
  }
  return safeJson(res)
}

function withApiBase(url) {
  if (!url) return url
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  if (url.startsWith('/')) return `${API_BASE}${url}`
  return url
}

export async function fetchProfile() {
  const data = await request('/api/profile/')
  if (data) {
    return {
      ...data,
      image: withApiBase(data.image),
      about_image: withApiBase(data.about_image),
    }
  }
  return data
}

export async function fetchProjects() {
  return request('/api/projects/')
}

export async function fetchFeaturedProjects() {
  return request('/api/projects/?featured=true')
}

export async function fetchHomepageSections() {
  const data = await request('/api/homepage-sections/')
  if (Array.isArray(data)) {
    return data.map((section) => ({
      ...section,
      image: withApiBase(section.image),
    }))
  }
  return data
}

export async function submitContact(payload) {
  return request('/api/contact/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export const fallbackProfile = {
  name: 'Fortune Nwakanma',
  title: 'Fullstack Web Developer',
  location: 'United States',
  summary:
    'I build clean, minimal interfaces and sturdy backends. I care about clarity, performance, and thoughtful UX.',
  image_url: '',
  image: '',
  about_image: '',
  focus: ['React', 'Django', 'Python', 'JavaScript', 'Express'],
  email: 'hello@example.com',
}

export const fallbackProjects = [
  {
    id: 1,
    name: 'Signal Workspace',
    description:
      'A calm, distraction-free writing app with realtime sync and offline-first storage.',
    stack: ['React', 'Django', 'PostgreSQL'],
    year: '2025',
    url: '#',
    github_url: '#',
  },
  {
    id: 2,
    name: 'Studio Kit',
    description:
      'A modular design system and component library for internal teams.',
    stack: ['React', 'Vite', 'Storybook'],
    year: '2024',
    url: '#',
    github_url: '#',
  },
  {
    id: 3,
    name: 'Edge Ops',
    description:
      'A dashboard that tracks job pipelines, incidents, and alert latency in real time.',
    stack: ['Django', 'Celery', 'Redis'],
    year: '2024',
    url: '#',
    github_url: '#',
  },
]
