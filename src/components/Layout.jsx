import { NavLink, Link, Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'

const nav = [
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/community', 'Community'],
  ['/events', 'Events']
]

export default function Layout() {
  return (
    <>
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-line bg-bg px-6 py-4">
        <Link to="/" className="flex items-center gap-[.6rem] text-[1.15rem] font-bold text-cream">
          <img src="/logo.svg" alt="" width="36" height="36" className="rounded-lg" />
          <span>EastAfricaOSS</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-5">
          {nav.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => isActive ? 'border-b-2 border-ochre text-cream' : ''}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/community" className="mt-2 inline-block rounded-lg border-2 border-ochre bg-ochre px-[.9rem] py-[.4rem] font-semibold text-cream hover:border-ochre-light hover:bg-ochre-light">Join Us</Link>
        </nav>
      </header>
      <main id="main-content"><Outlet /></main>
      <Footer />
    </>
  )
}