import styles from './Rule.module.css'

type Tone = 'default' | 'card' | 'contact'

export function Rule({ tone = 'default' }: { tone?: Tone }) {
  return <hr className={`${styles.rule} ${styles[tone]}`} />
}
