import { META, EXPERIENCE, PROJECTS, ACHIEVEMENTS, EDUCATION } from '@/lib/data'

export function executeCommand(input: string): string {
  const [cmd, ...args] = input.trim().split(/\s+/)
  const arg = args.join(' ')

  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  whoami        - About Parshvi',
        '  ls projects   - List projects',
        '  ls experience - List experience',
        '  ls education  - List education',
        '  ls achievements - List achievements',
        '  cat <project> - Project details',
        '  man parshvi   - Full manual',
        '  contact       - Contact info',
        '  history       - Command history',
        '  clear         - Clear terminal',
        '  exit          - Exit terminal',
      ].join('\n')

    case 'whoami':
      return `Parshvi Jain\nProduct Owner @ OneBanc | AI/ML Engineer | Published Researcher\n${META.url}`

    case 'ls':
      if (arg === 'projects') {
        return PROJECTS.map((p, i) => `${i}  ${p.name.padEnd(28)} ${p.metric ?? ''}`).join('\n')
      }
      if (arg === 'experience') {
        return EXPERIENCE.map((e) => `${e.role.padEnd(28)} ${e.company.padEnd(18)} ${e.period}`).join('\n')
      }
      if (arg === 'education') {
        return EDUCATION.map((e) => `${e.institution.padEnd(36)} ${e.degree}`).join('\n')
      }
      if (arg === 'achievements') {
        return ACHIEVEMENTS.map((a) => `[${a.type}]  ${a.label}`).join('\n')
      }
      return `ls: ${arg || '(empty)'}: try 'ls projects', 'ls experience', 'ls education', 'ls achievements'`

    case 'cat': {
      const proj = PROJECTS.find(
        (p) => p.name.toLowerCase().includes(arg.toLowerCase())
      )
      if (!proj) return `cat: ${arg}: project not found. Try 'ls projects'`
      return [
        proj.name,
        '='.repeat(proj.name.length),
        proj.tagline,
        '',
        `Stack: ${proj.stack.join(', ')}`,
        proj.metric ? `Metric: ${proj.metric}` : '',
        `GitHub: ${proj.github}`,
        proj.caseStudy ? `Case study: ${META.url}${proj.caseStudy}` : '',
      ].filter(Boolean).join('\n')
    }

    case 'man':
      if (arg === 'parshvi') {
        return [
          'PARSHVI(1)              Portfolio Manual              PARSHVI(1)',
          '',
          'NAME',
          '       Parshvi Jain - Product Owner, AI/ML Engineer, Researcher',
          '',
          'SYNOPSIS',
          '       parshvi [--role product-owner|ml-engineer|researcher]',
          '',
          'DESCRIPTION',
          '       Product Owner at OneBanc (Gurugram). Published AI researcher',
          '       (CRC Press book chapter on renewable energy forecasting).',
          '       Built XAI Forensics: LIME + counterfactual + dual-model',
          '       divergence toolkit. 20-module FastAPI backend at Trurism.',
          '',
          'EDUCATION',
          '       B.Tech CSE, ABES Engineering College (CGPA 8.48)',
          '       BS Data Science, IIT Madras Online',
          '',
          'SEE ALSO',
          `       ${META.linkedin}`,
          `       ${META.github}`,
        ].join('\n')
      }
      return `What manual page do you want? Try 'man parshvi'`

    case 'contact':
      return `Email: ${META.email}\nLinkedIn: ${META.linkedin}\nGitHub: ${META.github}\nCal: ${META.calUrl}`

    case 'clear':
      return '__CLEAR__'

    case 'exit':
      return '__EXIT__'

    case '':
      return ''

    default:
      return `${cmd}: command not found. Type 'help' for available commands.`
  }
}
