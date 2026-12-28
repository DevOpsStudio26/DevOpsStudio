import { Member } from './Portfolio'
import { team } from '../data/siteData'

// Preview of the team cards with the new roles: Tyler leans front end, Blair leans back end, both full-stack.
// Not linked in the nav: visit /team-roles-ideas. Nothing here changes the real Portfolio page.
// The skills and achievements below are a draft swap of the current lists: check them before going live.

const [tyler, blair] = team

const proposed = [
  {
    ...tyler,
    role: 'Co-Founder & Frontend Lead',
    bio: 'Full-stack developer who focuses on the front end: the pages, design and everything clients see and click. Passionate about clean code and sites that look great on every screen.',
    skills: ['React', 'Tailwind CSS', 'TypeScript', 'UI/UX Design', 'Figma', 'Responsive Design', 'Motion Design', 'Accessibility'],
    achievements: [
      'Co-founded DevOps Studio',
      'Leads the look and feel of every DevOps Studio site',
      'Builds with React, Tailwind CSS and TypeScript',
    ],
  },
  {
    ...blair,
    role: 'Co-Founder & Backend Lead',
    bio: 'Full-stack developer who focuses on the back end: the servers, databases and behind-the-scenes systems that keep every site fast, secure and reliable.',
    skills: ['Node.js', 'Python', 'Django', 'PostgreSQL', 'REST APIs', 'AWS', 'Docker', 'Cloudflare'],
    achievements: [
      'Co-founded DevOps Studio',
      'Leads the back end of every DevOps Studio site',
      'Builds with Node.js, Python and PostgreSQL',
    ],
  },
]

function Divider({ number, title, description }) {
  return (
    <div className="flex items-baseline gap-3 border-b border-dashed border-line pb-4">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
        {number}
      </span>
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="mt-1 text-fg-muted">{description}</p>
      </div>
    </div>
  )
}

export default function TeamRolesIdeas() {
  return (
    <div className="overflow-x-clip py-16">
      <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h1 className="text-5xl font-bold">Team Roles Preview</h1>
          <p className="mx-auto mt-4 max-w-2xl text-fg-muted">
            Tyler on the front end, Blair on the back end, both full-stack. The real Portfolio page hasn't changed.
          </p>
          <p className="mx-auto mt-4 w-fit rounded-full bg-amber-400/15 px-4 py-1.5 text-sm text-amber-400">
            Draft skills and achievements: check they're accurate for each of you before going live.
          </p>
        </header>

        <section className="space-y-16">
          <Divider number={1} title="New roles" description="What the Portfolio page would show." />
          {proposed.map((m, i) => (
            <Member key={m.name} member={m} reverse={i % 2 === 1} />
          ))}
        </section>

        <section className="space-y-16">
          <Divider number={2} title="What's there now" description="The current cards, for comparison." />
          {team.map((m, i) => (
            <Member key={m.name} member={m} reverse={i % 2 === 1} />
          ))}
        </section>
      </div>
    </div>
  )
}
