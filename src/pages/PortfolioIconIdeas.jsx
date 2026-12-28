import { Briefcase, FolderOpen, Globe, LayoutGrid, Mail, Monitor, SquareArrowOutUpRight, UserRound } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { LinkedinIcon } from '../components/BrandIcons'
import { team } from '../data/siteData'

// Preview of icons for the "my portfolio" button under each team photo. Not linked in the nav:
// visit /portfolio-icon-ideas. Nothing here changes the real Portfolio page.

const options = [
  ['Globe', 'A website.', Globe],
  ['Briefcase', 'Work and career, like a portfolio case.', Briefcase],
  ['Person', 'A personal page about you. The one on the cards now.', UserRound],
  ['Folder', 'A folder of your work.', FolderOpen],
  ['Grid', 'A gallery of projects.', LayoutGrid],
  ['Screen', 'A site on a computer screen.', Monitor],
  ['Open link', 'An arrow out of a box: "opens another site".', SquareArrowOutUpRight],
]

const iconClass =
  'flex size-9 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white backdrop-blur transition-colors hover:bg-violet'

// The bottom of a team photo with its row of icons, the same as on the Portfolio page
function PhotoStrip({ member, Icon }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-linear-to-br from-[#1a1a45] to-photo-end shadow-2xl">
      <SmartImage src={member.image} alt={member.name} fallbackLabel={member.image} className="size-full object-cover object-top" />
      <div className="absolute inset-x-0 bottom-0 flex justify-center gap-3 bg-linear-to-t from-black/60 to-transparent pt-16 pb-5">
        {[Icon, LinkedinIcon, Mail].map((I, i) => (
          <span key={i} className={`${iconClass} ${i === 0 ? 'ring-2 ring-amber-400/70' : ''}`}>
            <I className="size-4.5" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function PortfolioIconIdeas() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h1 className="text-5xl font-bold">Portfolio Icon Ideas</h1>
          <p className="mx-auto mt-4 max-w-2xl text-fg-muted">
            Icons for the "my portfolio" button under each photo. The one being changed has a yellow ring. Hover them to
            see the color.
          </p>
        </header>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {options.map(([title, description, Icon], i) => (
            <section key={title}>
              <div className="mb-4 flex items-baseline gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-semibold">
                    <Icon className="size-5 text-violet-bright" /> {title}
                  </h2>
                  <p className="mt-1 text-sm text-fg-muted">{description}</p>
                </div>
              </div>
              <PhotoStrip member={team[i % team.length]} Icon={Icon} />
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
