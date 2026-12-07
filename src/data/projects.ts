export type ProjectPreviewKind = 'studentJourney' | 'codeType'

export interface Project {
  slug: string
  index: number
  kind: string
  title: string
  description: string
  tags: readonly string[]
  href: string
  preview: ProjectPreviewKind
}

export const projects: readonly Project[] = [
  {
    slug: 'sri-sai-krupa',
    index: 1,
    kind: 'WEB APP',
    title: 'Sri Sai Krupa',
    description:
      'I built this page for Sri Sai Krupa Music, Dance & Hobby School so students can register for classes and pay their fees.',
    tags: ['Student registration', 'Fee payments'],
    href: '/projects/sri-sai-krupa',
    preview: 'studentJourney',
  },
  {
    slug: 'codetype',
    index: 2,
    kind: 'WEB APP',
    title: 'CodeType',
    description:
      'Practice typing code snippets and measure your speed in words per minute as you type.',
    tags: ['Typing test', 'WPM tracking'],
    href: '/projects/codetype',
    preview: 'codeType',
  },
]

export const studentJourney = {
  title: '●  SSK / STUDENT JOURNEY',
  caption: 'FLOW OVERVIEW',
  steps: [
    { number: '01', title: 'Register', caption: 'Sign up for classes' },
    { number: '02', title: 'Pay fees', caption: 'Pay class fees online' },
  ],
} as const

export const codeTypeSession = {
  title: '●  codetype',
  caption: 'typing test',
  typed: 'const sum = (a, b) =>',
  remaining: ' a + b;',
  stats: [
    { label: 'WPM', value: '64' },
    { label: 'Errors', value: '2' },
  ],
} as const
