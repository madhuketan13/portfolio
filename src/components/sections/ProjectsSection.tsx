import { projects } from '../../data/projects'
import { Rule } from '../ui/Rule'
import { ProjectCard } from './ProjectCard'
import styles from './ProjectsSection.module.css'

export function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="projects-title">
      <Rule tone="card" />
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>02 / PROJECTS</p>
            <h2 id="projects-title" className={styles.title}>
              Selected work.
            </h2>
          </div>
          <p className={styles.blurb}>
            A closer look at what I’ve built,
            <br />
            why I built it, and what I learned.
          </p>
        </div>
        <div className={styles.cards}>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
