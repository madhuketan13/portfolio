import type { CodeLine } from './profileSource'

export const schoolStack: readonly CodeLine[] = [
  { text: '// Sri Sai Krupa · technology stack', tone: 'muted' },
  { text: 'export const stack = {', tone: 'text' },
  { text: '  frontend: "React",', tone: 'accent' },
  { text: '  backend: "Spring Boot",', tone: 'accent' },
  { text: '  platform: "Google Cloud (GCP)",', tone: 'accent' },
  { text: '  hosting: "Firebase Hosting",', tone: 'accent' },
  { text: '  runtime: "Cloud Run",', tone: 'accent' },
  { text: '  builds: "Cloud Build",', tone: 'accent' },
  { text: '  database: "Cloud SQL",', tone: 'accent' },
  { text: '} as const;', tone: 'text' },
]
