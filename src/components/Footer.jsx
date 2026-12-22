import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaGithub, FaDiscord, FaXTwitter, FaLinkedin, FaWhatsapp, FaYoutube } from 'react-icons/fa6'
import { links } from '../data/links.js'

const columns = [
  {
    title: 'Community',
    items: [
      { label: 'GitHub Organization', href: links.github },
      { label: 'Discord Server', href: links.discord },
      { label: 'Events & Meetups', to: '/events' }
    ]
  },
  {
    title: 'Resources',
    items: [
      { label: 'Projects', to: '/projects' },
      { label: 'About Us', to: '/about' },
      { label: 'Contributing Guide', href: links.github }
    ]
  },
  {
    title: 'Legal',
    items: [
      { label: 'Code of Conduct', href: links.github },
      { label: 'Privacy Policy', href: links.github }
    ]
  }
]

const socials = [
  [FaDiscord, links.discord, 'Discord'],
  [FaXTwitter, links.x, 'X'],
  [FaGithub, links.github, 'GitHub'],
  [FaLinkedin, links.linkedin, 'LinkedIn'],
  [FaWhatsapp, links.whatsapp, 'WhatsApp'],
  [FaYoutube, links.youtube, 'YouTube']
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setDone(true)
    setEmail('')
  }

  return (
    <footer className="mt-12 bg-footer">
      <div className="h-3 bg-[repeating-linear-gradient(45deg,#9c5c21_0_12px,#c98a45_12px_24px)]" />

      <section className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-8 px-6 pb-4 pt-12">
        <h2 className="m-0 max-w-[420px] text-[2rem]">
          Stay in the loop with <span className="bg-mark px-[.4rem] text-ochre-light">EastAfricaOSS</span>
        </h2>
        <form className="flex min-w-[280px] max-w-[560px] flex-1 gap-3" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            aria-label="Email address for community updates"
            className="min-w-0 flex-1 rounded-lg border border-input-border bg-bg px-4 py-[.8rem] text-base text-cream"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="inline-block cursor-pointer rounded-lg border-2 border-ochre bg-ochre px-5 py-[.7rem] text-base font-semibold text-cream hover:border-ochre-light hover:bg-ochre-light" type="submit">Subscribe</button>
        </form>
        {done && <p className="m-0 w-full text-ochre-light">Thank you. We will keep you updated.</p>}
      </section>

      <div className="mx-auto grid max-w-[1100px] grid-cols-[1.4fr_repeat(3,1fr)] gap-8 px-6 py-8 max-[800px]:grid-cols-2">
        <div>
          <img src="/logo.svg" alt="EastAfricaOSS logo" width="96" height="96" className="rounded-2xl" />
          <p className="max-w-[280px] text-muted">Building a secure and open future for East Africa.</p>
          <Link to="/community" className="inline-block rounded-lg border-2 border-ochre bg-ochre px-5 py-[.7rem] font-semibold text-cream hover:border-ochre-light hover:bg-ochre-light">Join Us ↗</Link>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-[.6rem]">
            <h4 className="mb-[.4rem] mt-0 text-[1.1rem] text-cream">{col.title}</h4>
            {col.items.map((item) =>
              item.to ? (
                <Link key={item.label} to={item.to}>{item.label}</Link>
              ) : (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
              )
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 border-t border-line px-6 pb-8 pt-5 text-[.9rem] text-muted">
        <p className="m-0">© {new Date().getFullYear()} EastAfricaOSS. All rights reserved.</p>
        <p className="m-0">Built by the community, for the community.</p>
        <div className="flex gap-4">
          {socials.map(([Icon, href, label]) => (
            <a className="flex text-muted hover:text-ochre-light" key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon size={22} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}