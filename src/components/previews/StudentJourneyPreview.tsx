import { studentJourney } from '../../data/projects'
import { Rule } from '../ui/Rule'
import styles from './StudentJourneyPreview.module.css'

export function StudentJourneyPreview() {
  return (
    <div className={styles.window} aria-hidden="true">
      <div className={styles.titleBar}>
        <span className={styles.name}>{studentJourney.title}</span>
        <span className={styles.caption}>{studentJourney.caption}</span>
      </div>
      <Rule tone="card" />
      <div className={styles.steps}>
        {studentJourney.steps.map((step, i) => (
          <div key={step.number} className={styles.stepGroup}>
            {i > 0 && <span className={styles.arrow}>→</span>}
            <div className={styles.step}>
              <span className={styles.number}>{step.number}</span>
              <span className={styles.stepTitle}>{step.title}</span>
              <span className={styles.stepCaption}>{step.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
