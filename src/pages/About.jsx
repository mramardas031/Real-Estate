import { useRef } from 'react'
import AboutNumbers from '../components/AboutNumbers.jsx'
import AboutOpening from '../components/AboutOpening.jsx'
import BuildLine from '../components/BuildLine.jsx'
import PlacesList from '../components/PlacesList.jsx'
import { useReveal } from '../components/useReveal.js'
import VisitBand from '../components/VisitBand.jsx'
import '../components/about.css'

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <div ref={root} className="grid grid-cols-1 gap-2 p-2 pb-0 lg:gap-3 lg:p-3 lg:pb-0">
      <title>About | Legacy Residences</title>
      <AboutOpening />
      <AboutNumbers />
      <BuildLine />
      <PlacesList />
      <VisitBand size="small" title="Meet the people who build." text="They show you the site themselves. Choose a project and a day." />
    </div>
  )
}
