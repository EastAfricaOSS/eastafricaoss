import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'

export default function AppRoutes({ pages }) {
  const { Home, About, Projects, Events, Community } = pages

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/events" element={<Events />} />
        <Route path="/community" element={<Community />} />
      </Route>
    </Routes>
  )
}
