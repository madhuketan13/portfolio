import { Button } from '../components/ui/Button'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>404 / NOT FOUND</p>
      <h1 className={styles.title}>Nothing here.</h1>
      <p className={styles.text}>The page you’re looking for doesn’t exist.</p>
      <Button to="/" trailing="↩">
        Back home
      </Button>
    </section>
  )
}
