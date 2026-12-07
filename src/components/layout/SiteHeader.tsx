import { Link } from 'react-router-dom'
import { navItems } from '../../data/navigation'
import { profile } from '../../data/profile'
import { Rule } from '../ui/Rule'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  return (
    <header>
      <div className={styles.row}>
        <Link to="/" className={styles.wordmark} aria-label="Home">
          {profile.wordmark}
        </Link>
        <nav aria-label="Primary">
          <ul className={styles.links}>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Rule />
    </header>
  )
}
