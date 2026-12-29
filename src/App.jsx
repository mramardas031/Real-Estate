import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import About from './pages/About.jsx'
import BuyersGuide from './pages/BuyersGuide.jsx'
import ConstructionUpdates from './pages/ConstructionUpdates.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Project from './pages/Project.jsx'
import Projects from './pages/Projects.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<Project />} />
        <Route path="construction-updates" element={<ConstructionUpdates />} />
        <Route path="buyers-guide" element={<BuyersGuide />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
