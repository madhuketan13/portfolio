import { Link } from 'react-router-dom'
import { StudentJourneyPreview } from '../components/previews/StudentJourneyPreview'
import { Button } from '../components/ui/Button'
import { CodeEditor } from '../components/sections/CodeEditor'
import { schoolStack } from '../data/schoolStack'
import type { CodeLine } from '../data/profileSource'
import { CodeTypePreview } from '../components/previews/CodeTypePreview'
import { useScrollToHash } from '../hooks/useScrollToHash'
import styles from './ProjectDetailPage.module.css'

const codeTypeStack: readonly CodeLine[] = [
  { text: '// CodeType · browser application', tone: 'muted' },
  { text: 'const stack = {', tone: 'text' },
  { text: '  markup: "HTML",', tone: 'accent' },
  { text: '  styles: "CSS",', tone: 'accent' },
  { text: '  logic: "Vanilla JavaScript",', tone: 'accent' },
  { text: '  hosting: "GitHub Pages",', tone: 'accent' },
  { text: '};', tone: 'text' },
]

const details = {
  school: {
    number: '01', title: 'Sri Sai Krupa', path: 'SSK / SRC', stack: schoolStack,
    description: 'I built a school portal for Sri Sai Krupa Music, Dance & Hobby School. Students use it to enroll in courses and pay their fees. School administrators manage those registrations and payments in the same application.',
    url: 'https://ssk-hobby-school.web.app/', action: 'Visit school website',
    Preview: StudentJourneyPreview, previewLabel: 'STUDENT JOURNEY',
    caption: 'Students register for classes, then pay the fees for the courses they selected.',
    lesson: 'I learned to look at the same registration from both sides of the desk. A student wants to know which courses they chose and what they owe. An administrator needs to match a payment to that enrollment. Thinking through both tasks helped me decide what each screen needed to show.',
    facts: [
      ['01 / REGISTER', 'Create a student account and select the courses you want to take.'],
      ['02 / PAY COURSE FEES', 'Pay the fees for your selected courses through the school website.'],
      ['03 / ADMINISTER', 'School staff can manage course registrations and fee payments on the administrative side of the portal.'],
    ],
  },
  codeType: {
    number: '02', title: 'CodeType', path: 'CODETYPE / SRC', stack: codeTypeStack,
    description: 'Most typing tests use everyday words. CodeType lets you practice the brackets, punctuation, and keywords you type when writing code. Pick a language and see how many words per minute you can type in a one-minute session.',
    url: 'https://madhuketan13.github.io/CodeType/', action: 'Try the typing test',
    Preview: CodeTypePreview, previewLabel: 'SAMPLE SESSION',
    caption: 'Example session: 64 words per minute with two typing errors.',
    lesson: 'I learned that WPM alone tells only half the story when you’re typing code. A missed bracket is just one keystroke, but it changes the snippet. Showing errors alongside speed gives the next practice run a purpose: type the same passage more accurately, not just faster.',
    facts: [
      ['01 / CHOOSE A LANGUAGE', 'Enter JavaScript, Python, C#, or Java at the prompt and press Enter.'],
      ['02 / TYPE THE CODE', 'Follow the sample one character at a time. Watch the timer and error count as you type.'],
      ['03 / CHECK YOUR PACE', 'Compare your words per minute (WPM) and characters per minute (CPM), then choose Try Again for another run.'],
    ],
  },
} as const

export function ProjectDetailPage({ project }: { project: keyof typeof details }) {
  useScrollToHash()
  const detail = details[project]
  return (
    <div className={styles.page}>
      <nav aria-label="Project navigation" className={styles.nav}>
        <Link to="/#work">← Selected work</Link>
        <span>PORTFOLIO / PROJECT {detail.number}</span>
      </nav>
      <main className={styles.overview}>
        <div className={styles.hero}>
          <header className={styles.intro}>
            <small>{detail.number} / WEB APP</small>
            <h1>{detail.title}.</h1>
            <p>{detail.description}</p>
            <div><Button href={detail.url} trailing="↗">{detail.action}</Button></div>
          </header>
          <CodeEditor title="STACK EDITOR" path={detail.path} filename={project === 'school' ? 'stack.ts' : 'stack.js'} lines={detail.stack} />
        </div>
        <dl className={styles.facts}>
          {detail.facts.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
        </dl>
        <figure className={styles.preview}>
          <div className={styles.previewLabel}><span>{detail.number} / WEBSITE PREVIEW</span><span>{detail.previewLabel}</span></div>
          <detail.Preview />
          <figcaption>{detail.caption}</figcaption>
        </figure>
        <section className={styles.reflection} aria-labelledby="lesson-title">
          <h2 id="lesson-title">What I learned</h2>
          <p>{detail.lesson}</p>
        </section>
      </main>
    </div>
  )
}
