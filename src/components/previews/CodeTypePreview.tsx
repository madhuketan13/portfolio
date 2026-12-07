import { codeTypeSession } from '../../data/projects'
import { Rule } from '../ui/Rule'
import styles from './CodeTypePreview.module.css'

export function CodeTypePreview() {
  return (
    <div className={styles.window} aria-hidden="true">
      <div className={styles.titleBar}>
        <span className={styles.name}>{codeTypeSession.title}</span>
        <span className={styles.caption}>{codeTypeSession.caption}</span>
      </div>
      <Rule tone="card" />
      <div className={styles.snippet}>
        <span className={styles.typed}>{codeTypeSession.typed}</span>
        <span className={styles.cursor}>▍</span>
        <span className={styles.remaining}>{codeTypeSession.remaining}</span>
      </div>
      <dl className={styles.stats}>
        {codeTypeSession.stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dt className={styles.statLabel}>{stat.label}</dt>
            <dd className={styles.statValue}>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
