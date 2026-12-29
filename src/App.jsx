import { Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Layout from './components/layout/Layout.jsx'
import { loadPage } from './loadPage.js'
import Home from './pages/Home.jsx'

// The home page is in the first download. The others are separate files.
const files = {
  about: () => import('./pages/About.jsx'),
  buyersGuide: () => import('./pages/BuyersGuide.jsx'),
  constructionUpdates: () => import('./pages/ConstructionUpdates.jsx'),
  contact: () => import('./pages/Contact.jsx'),
  notFound: () => import('./pages/NotFound.jsx'),
  project: () => import('./pages/Project.jsx'),
  projects: () => import('./pages/Projects.jsx'),
}

const About = loadPage(files.about)
const BuyersGuide = loadPage(files.buyersGuide)
const ConstructionUpdates = loadPage(files.constructionUpdates)
const Contact = loadPage(files.contact)
const NotFound = loadPage(files.notFound)
const Project = loadPage(files.project)
const Projects = loadPage(files.projects)

// Once the first page has settled, fetches the rest so that links open at once.
function useWarmPages() {
  useEffect(() => {
    const timer = setTimeout(() => {
      // A page that fails here is simply asked for again when it is opened.
      for (const load of Object.values(files)) load().catch(() => {})
    }, 3000)
    return () => clearTimeout(timer)
  }, [])
}

export default function App() {
  useWarmPages()

  return (
    <ErrorBoundary>
      {/* Around the layout, not inside it: useScrollMemory needs the page to be there
          when the layout first appears, to return to the visitor's place after a reload. */}
      <Suspense fallback={null}>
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
      </Suspense>
    </ErrorBoundary>
  )
}
