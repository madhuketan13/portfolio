import { profileSource } from '../../data/profileSource'
import { Rule } from '../ui/Rule'
import styles from './CodeEditor.module.css'

export function CodeEditor() {
  return (
    <figure className={styles.editor} aria-label="Profile editor showing about.ts">
      <div className={styles.titleBar}>
        <span className={styles.title}>{'◇  PROFILE EDITOR'}</span>
        <span className={styles.path}>PORTFOLIO / SRC</span>
      </div>
      <Rule />
      <div className={styles.tabRow}>
        <span className={styles.tabLang}>TS</span>
        <span className={styles.tabName}>about.ts</span>
      </div>
      <Rule />
      <div className={styles.source}>
        {profileSource.map((line, i) => (
          <div key={i} className={styles.line}>
            <span className={styles.lineNumber} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={`${styles.code} ${styles[line.tone]}`}>{line.text}</span>
          </div>
        ))}
      </div>
      <Rule />
      <div className={styles.statusBar}>
        <span className={styles.branch}>{'●  main'}</span>
        <span className={styles.encoding}>{'UTF-8    TypeScript'}</span>
      </div>
    </figure>
  )
}
