export interface NavItem {
  label: string
  to: string
}

export const navItems: readonly NavItem[] = [
  { label: '01 / About', to: '/#about' },
  { label: '02 / Work', to: '/#work' },
  { label: '03 / Contact', to: '/#contact' },
]
