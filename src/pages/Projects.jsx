import { useState } from 'react'
import { projects } from '../data/projects.js'
import SEO from '../components/SEO.jsx'
import { projectSchemas } from '../seo/structuredData.js'

export default function Projects() {
  const [query, setQuery] = useState('')
  const shown = projects.filter((p) =>
    (p.name + p.description + p.tags.join(' ')).toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section className="mx-auto max-w-[1000px] px-6 pb-12 pt-8">
      <SEO
        title="EastAfricaOSS Projects | Open Source Software"
        description="Explore open source software from EastAfricaOSS and find ways to contribute to projects built with security and community in mind."
        path="/projects"
        schemas={projectSchemas}
      />
      <h1>Open source projects</h1>
      <p className="max-w-[640px] text-[1.15rem] text-muted">Projects our community is building. Want to add yours? Send a pull request.</p>
      <input
        type="search"
        aria-label="Search open source projects"
        className="my-4 w-full max-w-[420px] rounded-lg border border-line bg-panel px-[.9rem] py-[.6rem] text-cream"
        placeholder="Search projects..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
        {shown.map((p) => (
          <a className="rounded-xl border border-line bg-panel p-5 text-cream hover:border-ochre" key={p.name} href={p.url} target="_blank" rel="noreferrer">
            <span className="inline-block rounded-full bg-ochre px-[.6rem] py-[.15rem] text-xs text-cream">{p.status}</span>
            <h3 className="my-[.4rem]">{p.name}</h3>
            <p className="my-[.3rem] text-muted">{p.description}</p>
            <p className="text-[.85rem]">{p.tags.join(' · ')}</p>
          </a>
        ))}
        {shown.length === 0 && <p className="text-muted">No projects found.</p>}
      </div>
    </section>
  )
}
