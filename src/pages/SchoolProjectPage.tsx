import { Link } from 'react-router-dom'
import homepage from '../assets/ssk-homepage.png'
import { Button } from '../components/ui/Button'
import { useScrollToHash } from '../hooks/useScrollToHash'
import styles from './SchoolProjectPage.module.css'

export function SchoolProjectPage() {
  useScrollToHash()
  return (
    <div className={styles.page}>
      <nav aria-label="Project navigation" className={styles.nav}>
        <Link to="/#work">← Selected work</Link>
        <span>PORTFOLIO / PROJECT 01</span>
      </nav>
      <main className={styles.overview}>
        <header>
          <small>01 / WEB APP</small>
          <h1>Sri Sai Krupa.</h1>
          <p>I built a web page for Sri Sai Krupa Music, Dance &amp; Hobby School where students can register for classes and pay their fees.</p>
          <div>
            <Button href="https://project-e94d0bfd-dc5f-4b52-86b.web.app/" trailing="↗">
              Visit school website
            </Button>
          </div>
        </header>
        <dl className={styles.facts}>
          <div><dt>MY ROLE</dt><dd>Web development</dd></div>
          <div><dt>WHO IT’S FOR</dt><dd>Students</dd></div>
          <div><dt>CORE FEATURES</dt><dd>Class registration and fee payments</dd></div>
        </dl>
        <figure className={styles.preview}>
          <div><span>01 / WEBSITE PREVIEW</span><span>DESKTOP HOMEPAGE</span></div>
          <img src={homepage} alt="Sri Sai Krupa homepage with registration and sign-in options beside an illustration of a music and dance class." />
          <figcaption>The school homepage, where students can sign in or register for classes.</figcaption>
        </figure>
      </main>
    </div>
  )
}
