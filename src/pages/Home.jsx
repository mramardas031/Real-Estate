import Evening from '../components/Evening.jsx'
import Hero from '../components/Hero.jsx'
import Homecoming from '../components/Homecoming.jsx'
import Projects from '../components/Projects.jsx'
import SiteProgress from '../components/SiteProgress.jsx'
import Visit from '../components/Visit.jsx'

// The page follows one evening: sunset in the hero, dusk over the projects, then
// nightfall, and the hero's villa again at the end with its lights on. The page around
// the sections is white, except for the black band that holds the two in the middle.
export default function Home() {
  return (
    <>
      <title>Legacy Residences | Modern villas and apartments</title>
      <Hero />

      <div className="px-2 lg:px-3">
        <Projects />
      </div>
      <div className="grid grid-cols-1 gap-2 bg-ink p-2 lg:gap-3 lg:p-3">
        <Evening />
        <SiteProgress />
      </div>
      <div className="grid grid-cols-1 gap-2 px-2 pt-2 lg:gap-3 lg:px-3 lg:pt-3">
        <Homecoming />
        <Visit />
      </div>
    </>
  )
}
