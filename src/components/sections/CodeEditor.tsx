import type { CodeLine } from '../../data/profileSource'
import { Rule } from '../ui/Rule'
import styles from './CodeEditor.module.css'

interface CodeEditorProps {
  title: string
  path: string
  filename: string
  lines: readonly CodeLine[]
}

export function CodeEditor({ title, path, filename, lines }: CodeEditorProps) {
  const isJavaScript = filename.endsWith('.js')
  return (
    <figure className={styles.editor} aria-label={`${title} showing ${filename}`}>
      <div className={styles.titleBar}>
        <span className={styles.title}>{`◇  ${title}`}</span>
        <span className={styles.path}>{path}</span>
      </div>
      <Rule />
      <div className={styles.tabRow}>
        <span className={styles.tabLang}>{isJavaScript ? 'JS' : 'TS'}</span>
        <span className={styles.tabName}>{filename}</span>
      </div>
      <Rule />
      <div className={styles.source}>
        {lines.map((line, i) => (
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
        <span className={styles.encoding}>{`UTF-8    ${isJavaScript ? 'JavaScript' : 'TypeScript'}`}</span>
      </div>
    </figure>
  )
}
