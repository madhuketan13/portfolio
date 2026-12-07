import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'primary' | 'dark'

interface ButtonProps {
  variant?: Variant
  /** Internal route or hash target, e.g. `/#work`. */
  to?: string
  /** External URL. Opens in a new tab. */
  href?: string
  /** Trailing glyph such as an arrow. Decorative. */
  trailing?: string
  children: ReactNode
}

export function Button({ variant = 'primary', to, href, trailing, children }: ButtonProps) {
  const className = `${styles.button} ${styles[variant]}`
  const content = (
    <>
      <span>{children}</span>
      {trailing && (
        <span className={styles.trailing} aria-hidden="true">
          {trailing}
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    )
  }

  const isExternal = href?.startsWith('http')
  return (
    <a
      href={href}
      className={className}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}
