import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { profileSource } from '../../data/profileSource'
import { Button } from '../ui/Button'
import { CodeEditor } from './CodeEditor'
import styles from './HeroSection.module.css'

export function HeroSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="hero-title">
      <div className={styles.columns}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>01 / ABOUT ME</p>
          <h1 id="hero-title" className={styles.headline}>
            <span className={styles.greeting}>Hi, I’m</span>
            <span className={styles.name}>{profile.name}.</span>
          </h1>
          <p className={styles.intro}>{profile.intro}</p>
          <Button to="/#work" trailing="↓">
            Explore my projects
          </Button>
        </div>
        <CodeEditor title="PROFILE EDITOR" path="PORTFOLIO / SRC" filename="about.ts" lines={profileSource} />
      </div>
      <div className={styles.cue}>
        <Link to="/#work" className={styles.cueLink}>
          {'↓  SCROLL TO SELECTED WORK'}
        </Link>
        <span className={styles.next}>NEXT / 02</span>
      </div>
    </section>
  )
}
