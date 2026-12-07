export type CodeTone = 'text' | 'muted' | 'accent'

export interface CodeLine {
  text: string
  tone: CodeTone
}

export const profileSource: readonly CodeLine[] = [
  { text: '// A quick introduction', tone: 'muted' },
  { text: ' ', tone: 'muted' },
  { text: 'const profile = {', tone: 'text' },
  { text: '  name: "Madhuketan",', tone: 'accent' },
  { text: '  role: "Full Stack Developer",', tone: 'accent' },
  { text: '  focus: "Building for the future"', tone: 'accent' },
  { text: '};', tone: 'text' },
  { text: ' ', tone: 'muted' },
  { text: 'export default profile;', tone: 'text' },
]
