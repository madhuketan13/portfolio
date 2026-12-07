import { Link } from 'react-router-dom'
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
          <Button variant="dark" href={`mailto:${profile.email}`} trailing="↗">
            Say hello
          </Button>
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
