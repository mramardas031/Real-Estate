import Assurance from '../components/Assurance.jsx'
import Buyers from '../components/Buyers.jsx'
import Evening from '../components/Evening.jsx'
import Hero from '../components/Hero.jsx'
import Projects from '../components/Projects.jsx'
import SiteProgress from '../components/SiteProgress.jsx'
import Visit from '../components/Visit.jsx'

// The page follows one evening: sunset in the hero, dusk over the projects, then
// nightfall, and the hero's villa again at the end with its lights on.
export default function Home() {
  return (
    <>
      <title>Legacy Residences | Modern villas and apartments</title>
      <Hero />

      <div className="grid grid-cols-1 gap-2 px-2 lg:gap-3 lg:px-3">
        <Projects />
        <Evening />
        <SiteProgress />
        <Assurance />
        <Buyers />
        <Visit />
      </div>
    </>
  )
}
