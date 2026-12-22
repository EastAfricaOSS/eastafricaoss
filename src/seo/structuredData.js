import { events } from '../data/events.js'
import { projects } from '../data/projects.js'

export const eventSchemas = events
  .filter((event) => event.title && event.date && event.place && event.description && /^https:\/\/\S+/.test(event.url))
  .map((event) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.date,
    location: {
      '@type': 'Place',
      name: event.place
    },
    description: event.description,
    url: event.url,
    organizer: {
      '@type': 'Organization',
      name: 'EastAfricaOSS',
      url: 'https://www.eastafricaoss.tech/'
    }
  }))

export const projectSchemas = projects
  .filter((project) => project.name && project.description && /^https:\/\/\S+/.test(project.url))
  .map((project) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.name,
    description: project.description,
    codeRepository: project.url,
    url: project.url
  }))
