import { Link } from 'react-router-dom'
import resumeUrl from '../../assets/Madhuketan-Resume.pdf?url'
import { profile } from '../../data/profile'
import { Button } from '../ui/Button'
import { Rule } from '../ui/Rule'
import styles from './ContactSection.module.css'

export function ContactSection() {
  return (
    <footer id="contact" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.invitationRow}>
          <div className={styles.invitation}>
            <p className={styles.eyebrow}>03 / CONTACT</p>
            <h2 className={styles.title}>Have something in mind?</h2>
            <p className={styles.subtitle}>I’d love to hear what you’re working on.</p>
          </div>
          <div className={styles.actions}>
            <Button variant="dark" href={`mailto:${profile.email}`} trailing="↗">Say hello</Button>
            <a className={styles.secondary} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.secondary} href={resumeUrl} target="_blank" rel="noopener noreferrer">
              View resume <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.secondary} href={resumeUrl} download="Madhuketan-Resume.pdf">
              Download resume (PDF) <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <Rule tone="contact" />
        <div className={styles.meta}>
          <span className={styles.label}>{profile.footerLabel}</span>
          <Link to="/" className={styles.backToTop}>
            BACK TO TOP ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
