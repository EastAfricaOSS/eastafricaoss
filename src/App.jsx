import { lazy, Suspense } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import AppRoutes from './AppRoutes.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Projects = lazy(() => import('./pages/Projects.jsx'))
const Events = lazy(() => import('./pages/Events.jsx'))
const Community = lazy(() => import('./pages/Community.jsx'))

export default function App() {
  return (
    <>
      <Suspense fallback={<p className="p-6 text-muted">Loading page…</p>}>
        <AppRoutes pages={{ Home, About, Projects, Events, Community }} />
      </Suspense>
      <Analytics />
      <SpeedInsights />
    </>
  )
}
