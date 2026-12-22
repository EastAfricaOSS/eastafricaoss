import { links } from '../data/links.js'
import SEO from '../components/SEO.jsx'

const ways = [
  ['Join the Discord', 'Chat in real time with developers and security people across the region.', links.discord, 'Join Discord'],
  ['Join the WhatsApp group', 'Get announcements and share opportunities.', links.whatsapp, 'Join WhatsApp'],
  ['Contribute on GitHub', 'Pick an issue, review a pull request or start a new project.', links.github, 'Open GitHub'],
  ['Mentor or be mentored', 'Share what you know or find a guide to help you grow.', links.email, 'Get involved']
]

export default function Community() {
  return (
    <section className="mx-auto max-w-[1000px] px-6 pb-12 pt-8">
      <SEO
        title="Join the East Africa Open Source Community"
        description="Join EastAfricaOSS to learn, contribute and connect with open source developers and security practitioners across East Africa."
        path="/community"
      />
      <h1>Get involved</h1>
      <p className="max-w-[640px] text-[1.15rem] text-muted">There are many ways to be part of EastAfricaOSS. Choose the one that fits you.</p>
      <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
        {ways.map(([title, text, href, cta]) => (
          <div className="rounded-xl border border-line bg-panel p-5 text-cream" key={title}>
            <h3 className="my-[.4rem]">{title}</h3>
            <p className="my-[.3rem] text-muted">{text}</p>
            <a className="mt-2 inline-block rounded-lg border-2 border-ochre bg-ochre px-[.9rem] py-[.4rem] font-semibold text-cream hover:border-ochre-light hover:bg-ochre-light" href={href} target="_blank" rel="noreferrer">{cta}</a>
          </div>
        ))}
      </div>
    </section>
  )
}
