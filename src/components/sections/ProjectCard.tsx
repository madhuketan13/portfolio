import { Link } from 'react-router-dom'
import type { Project } from '../../data/projects'
import { CodeTypePreview } from '../previews/CodeTypePreview'
import { StudentJourneyPreview } from '../previews/StudentJourneyPreview'
import { Rule } from '../ui/Rule'
import { Tag } from '../ui/Tag'
import styles from './ProjectCard.module.css'

const previews = {
  studentJourney: StudentJourneyPreview,
  codeType: CodeTypePreview,
} as const

export function ProjectCard({ project }: { project: Project }) {
  const Preview = previews[project.preview]
  const headingId = `project-${project.slug}`

  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <div className={styles.preview}>
        <div className={styles.label}>
          <span>PROJECT / {String(project.index).padStart(2, '0')}</span>
          <span>{project.kind}</span>
        </div>
        <Preview />
      </div>
      <div className={styles.details}>
        <ul className={styles.tags} aria-label="Project features">
          {project.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </ul>
        <h3 id={headingId} className={styles.title}>
          {project.title}
        </h3>
        <p className={styles.description}>{project.description}</p>
        <Rule tone="card" />
        <Link
          to={project.href}
          className={styles.link}
          target={project.href.startsWith('https:') ? '_blank' : undefined}
          rel={project.href.startsWith('https:') ? 'noopener noreferrer' : undefined}
          aria-label={`View project: ${project.title}`}
        >
          {'View project  →'}
        </Link>
      </div>
    </article>
  )
}
