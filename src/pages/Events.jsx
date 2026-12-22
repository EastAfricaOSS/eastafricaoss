import { events } from '../data/events.js'
import SEO from '../components/SEO.jsx'
import { eventSchemas } from '../seo/structuredData.js'

const today = new Date().toISOString().slice(0, 10)

function List({ items }) {
  if (items.length === 0) return <p className="text-muted">Nothing here yet.</p>
  return (
    <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
      {items.map((e) => (
        <a className="rounded-xl border border-line bg-panel p-5 text-cream hover:border-ochre" key={e.title} href={e.url}>
          <span className="inline-block rounded-full bg-ochre px-[.6rem] py-[.15rem] text-xs text-cream">{e.date}</span>
          <h3 className="my-[.4rem]">{e.title}</h3>
          <p className="my-[.3rem] text-muted">{e.description}</p>
          <p className="text-[.85rem]">{e.place}</p>
        </a>
      ))}
    </div>
  )
}

export default function Events() {
  const upcoming = events.filter((e) => e.date >= today)
  const past = events.filter((e) => e.date < today)
  return (
    <section className="mx-auto max-w-[1000px] px-6 pb-12 pt-8">
      <SEO
        title="EastAfricaOSS Events | Community Learning"
        description="Find confirmed EastAfricaOSS meetups, workshops and online sessions for open source and software security in East Africa."
        path="/events"
        schemas={eventSchemas}
      />
      <h1>Events</h1>
      <h2>Upcoming</h2>
      <List items={upcoming} />
      <h2>Past</h2>
      <List items={past} />
    </section>
  )
}
