import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Clock, Mail, Phone } from 'lucide-react'
import Logo from '../components/Logo'
import { contactEmail, contactPhone, contactPhoneLink, navLinks } from '../data/siteData'

// Preview of different text styles for the footer's "Pages" and "Contact" words. Not linked in the nav:
// visit /footer-pages-ideas. Every idea keeps the live hover underline and purple current page;
// only the look of the words (font, size, color, weight) changes. Nothing here changes the real footer.

const hours = 'Mon-Fri, 9 AM - 5 PM CT'
const contact = [
  { icon: Mail, text: contactEmail, href: `mailto:${contactEmail}` },
  { icon: Phone, text: contactPhone, href: contactPhoneLink },
  { icon: Clock, text: hours },
]
const gridBg =
  'bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]'

// On this preview page no footer link is the page you're on, so Home stands in for it
const isCurrent = (to) => to === '/'

// The live hover effect: a thin gradient line that grows in from the left under the text
const underline =
  'relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-linear-to-r after:from-brand after:to-violet-bright after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none'

// Each style: the column headings, the words (text size, font, color), and the gap between lines
const styles = [
  {
    title: "What's there now",
    description: 'Small gray words under plain white headings.',
    heading: 'font-semibold',
    words: 'text-sm text-fg-muted',
    current: 'font-medium text-violet-bright',
    gap: 'space-y-2',
  },
  {
    title: 'Brighter',
    description: 'Same size, but lighter and a bit bolder, so the words are easier to read on the dark background.',
    heading: 'font-semibold',
    words: 'text-sm font-medium text-fg/85',
    current: 'font-semibold text-violet-bright',
    gap: 'space-y-2',
  },
  {
    title: 'Bigger',
    description: 'One size up with more room between lines. Clear and easy to tap on phones.',
    heading: 'text-lg font-semibold',
    words: 'text-base text-fg-muted',
    current: 'font-medium text-violet-bright',
    gap: 'space-y-3',
  },
  {
    title: 'Purple Labels',
    description: 'Headings become small purple capitals, like "HOW WE WORK" on the About page. The words are brighter.',
    heading: 'text-xs font-semibold tracking-[0.2em] text-violet-bright uppercase',
    words: 'text-sm text-fg/85',
    current: 'font-semibold text-fg',
    gap: 'space-y-2',
  },
  {
    title: 'All Caps',
    description: 'Small capital letters with wide spacing. Clean and modern.',
    heading: 'text-xs font-semibold tracking-[0.2em] text-fg uppercase',
    words: 'text-xs font-medium tracking-widest text-fg-muted uppercase',
    current: 'text-violet-bright',
    gap: 'space-y-3',
  },
  {
    title: 'Italic Accent',
    description: 'Headings in the same italic font as "Say" and "Work" in your section titles.',
    heading: 'font-serif text-xl font-normal italic text-violet-bright',
    words: 'text-sm text-fg-muted',
    current: 'font-medium text-fg',
    gap: 'space-y-2',
  },
  {
    title: 'Code Font',
    description: 'A typewriter-style coding font, for a developer feel.',
    heading: 'font-mono text-sm font-semibold text-fg',
    words: 'font-mono text-[13px] text-fg-muted',
    current: 'text-violet-bright',
    gap: 'space-y-2',
  },
]

function PagesColumn({ s }) {
  return (
    <ul className={`${s.gap}`}>
      {navLinks.map((l) => (
        <li key={l.to}>
          <Link
            to={l.to}
            className={`transition-colors ${underline} ${s.words} ${isCurrent(l.to) ? s.current : 'hover:text-fg'}`}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function ContactColumn({ s }) {
  return (
    <ul className={`${s.gap}`}>
      {contact.map((c) => (
        <li key={c.text} className={`flex items-center gap-3 ${s.words}`}>
          <c.icon className="size-4 shrink-0 text-violet-bright" />
          {c.href ? (
            <a href={c.href} className={`break-all transition-colors hover:text-fg ${underline}`}>
              {c.text}
            </a>
          ) : (
            c.text
          )}
        </li>
      ))}
    </ul>
  )
}

// The real footer, with the Pages and Contact text styled for the idea being shown
function FooterWith({ s }) {
  return (
    <footer className="theme-dark relative isolate overflow-hidden bg-[#07070d]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-brand via-violet to-pink-500" />
      <div aria-hidden="true" className={`absolute inset-0 -z-10 ${gridBg} [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]`} />
      <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-violet/25 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-14 md:grid-cols-3">
          <div>
            <Logo small />
            <p className="mt-4 max-w-sm text-sm text-fg-muted">Building exceptional websites and apps for clients and companies.</p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-brand to-violet px-6 py-3 font-medium text-white shadow-lg shadow-violet/30 transition hover:shadow-violet/50"
            >
              Start a project <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="md:justify-self-center">
            <h3 className={`mb-4 ${s.heading}`}>Pages</h3>
            <PagesColumn s={s} />
          </div>
          <div className="md:justify-self-end">
            <h3 className={`mb-4 ${s.heading}`}>Contact</h3>
            <ContactColumn s={s} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-sm text-fg-subtle">© {new Date().getFullYear()} DevOps Studio. All rights reserved.</p>
          <span className="rounded-full bg-linear-135 from-brand via-violet to-pink-500 p-px shadow-lg shadow-violet/20">
            <span className="flex items-center gap-3 rounded-full bg-[#07070d] py-1.5 pr-1.5 pl-5 text-sm font-medium text-fg">
              Back to top
              <span className="flex size-8 items-center justify-center rounded-full bg-linear-to-br from-brand to-violet text-white">
                <ArrowUp className="size-4" />
              </span>
            </span>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function FooterPagesIdeas() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h1 className="text-5xl font-bold">Footer Text Style Ideas</h1>
          <p className="mx-auto mt-4 max-w-2xl text-fg-muted">
            Different looks for the words in Pages and Contact. Every one keeps the sliding underline on hover and the
            purple current page (Home here, as an example).
          </p>
        </header>

        {styles.map((s, i) => (
          <section key={s.title} id={`idea-${i + 1}`} className="scroll-mt-20">
            <div className="mb-6 flex items-baseline gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <p className="mt-1 text-fg-muted">{s.description}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-dashed border-line">
              <FooterWith s={s} />
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
