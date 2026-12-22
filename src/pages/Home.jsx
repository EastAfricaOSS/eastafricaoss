import { Link } from 'react-router-dom'
import WhatIs from '../components/WhatIs.jsx'
import SEO from '../components/SEO.jsx'

const cards = [
  ['Build together', 'Pick up an issue, review a pull request or start a new project with people across the region.'],
  ['Learn and mentor', 'Find a mentor or guide a beginner. Every skill level is welcome.'],
  ['Stay secure', 'We care about safe code, privacy and good practice from the first commit.']
]

export default function Home() {
  return (
    <>
      <SEO
        title="EastAfricaOSS | Open Source in East Africa"
        description="EastAfricaOSS connects developers and security practitioners across East Africa to learn, contribute to open source, and build secure software."
        path="/"
      />
      <section className="mx-auto flex min-h-[calc(100svh-69px)] w-full max-w-[1280px] flex-wrap items-center justify-center gap-10 px-6 py-10 lg:gap-16">
        <img
          src="/logo.svg"
          alt="EastAfricaOSS logo"
          width="220"
          height="220"
          className="h-40 w-40 rounded-3xl sm:h-64 sm:w-64 lg:h-80 lg:w-80"
        />
        <div className="w-full min-w-0 flex-1">
          <h1 className="text-[clamp(2.4rem,3.8vw,3.75rem)] leading-tight">Open source for East Africa</h1>
          <p className="max-w-[760px] text-[clamp(1.15rem,1.3vw,1.5rem)] text-muted">
            A community of developers, students and security people in Uganda, Kenya, Tanzania and
            beyond, building and securing the software we all depend on.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link to="/community" className="inline-block rounded-lg border-2 border-ochre bg-ochre px-6 py-4 text-lg font-semibold text-cream hover:border-ochre-light hover:bg-ochre-light">Join the community</Link>
            <Link to="/projects" className="inline-block rounded-lg border-2 border-ochre bg-transparent px-6 py-4 text-lg font-semibold text-cream hover:border-ochre-light hover:bg-ochre-light">Browse projects</Link>
          </div>
        </div>
      </section>
      <WhatIs />
      <section className="mx-auto max-w-[1000px] px-6 pb-12 pt-0">
        <h2 className="mt-0">What we do</h2>
        <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {cards.map(([title, text]) => (
            <div className="rounded-xl border border-line bg-panel p-5 text-cream" key={title}>
              <h3 className="my-[.4rem]">{title}</h3>
              <p className="my-[.3rem] text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
