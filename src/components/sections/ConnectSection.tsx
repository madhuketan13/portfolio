import resumeUrl from '../../assets/Madhuketan-Resume.pdf?url'
import { profile } from '../../data/profile'
import styles from './ConnectSection.module.css'

export function ConnectSection() {
  return (
    <section id="connect" aria-labelledby="connect-title" className={styles.section}>
      <div>
        <p className={styles.label}>03 / CONNECT</p>
        <h2 id="connect-title">Let’s connect.</h2>
        <p>Find me on LinkedIn, or view and download my résumé.</p>
      </div>
      <div className={styles.actions}>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        <a href={resumeUrl} target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>
        <a href={resumeUrl} download="Madhuketan-Resume.pdf">Download résumé (PDF) <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  )
}
