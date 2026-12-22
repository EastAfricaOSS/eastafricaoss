import React, { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { StaticRouter } from 'react-router'
import AppRoutes from './AppRoutes.jsx'
import About from './pages/About.jsx'
import Community from './pages/Community.jsx'
import Events from './pages/Events.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'

const pages = { Home, About, Projects, Events, Community }

export function render(path) {
  const helmetContext = {}
  const rendered = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={path}>
        <div id="prerender-root">
          <Suspense fallback={<p className="p-6 text-muted">Loading page…</p>}>
            <AppRoutes pages={pages} />
          </Suspense>
        </div>
      </StaticRouter>
    </HelmetProvider>
  )
  const wrapper = '<div id="prerender-root">'
  const wrapperStart = rendered.indexOf(wrapper)

  if (wrapperStart < 0) throw new Error(`Failed to render route: ${path}`)

  const wrapperEnd = rendered.lastIndexOf('</div>')
  const app = rendered.slice(wrapperStart + wrapper.length, wrapperEnd)
  const helmet = helmetContext.helmet
  const head = helmet
    ? [helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()].filter(Boolean).join('\n')
    : rendered.slice(0, wrapperStart)

  return { app, head }
}
