import { useEffect, useRef } from 'react'
import './choice.css'
import { useChoiceMotion } from './useVisitMotion.js'

// One choice out of a few. The options are all the same size, so a single pill can slide
// from one to the next. With `hover` the mouse chooses by resting on an option; touch and the
// keyboard choose as usual. With `bare` only the chosen option has a box.
// With `outlined` the options are outlined buttons.
export default function Choice({ legend, name, options, value, onChange, className, optionClassName = '', hover = false, bare = false, outlined = false, children }) {
  const root = useRef(null)
  useChoiceMotion(root, value)

  // A short rest, so crossing the options on the way elsewhere chooses nothing.
  const resting = useRef(0)
  useEffect(() => () => clearTimeout(resting.current), [])
  const rest = (option) => ({
    onPointerEnter: (event) => {
      if (event.pointerType !== 'mouse') return
      clearTimeout(resting.current)
      if (option.value !== value) resting.current = setTimeout(() => onChange(option.value), 130)
    },
    onPointerLeave: () => clearTimeout(resting.current),
  })

  return (
    <fieldset
      data-rise
      className={`flex min-w-0 ${outlined ? 'choice-outlined' : ''} ${bare ? 'choice-bare flex-col sm:flex-row sm:items-center' : 'flex-col'}`}
    >
      <legend className={bare ? 'float-left w-24 shrink-0 font-light text-mist max-sm:mb-1' : 'mb-3 text-base text-mist'}>{legend}</legend>
      <div ref={root} className={`relative isolate flex-1 ${className}`}>
        <span data-pill aria-hidden="true" className="absolute top-0 left-0 choice-pill -z-10 rounded-2xl bg-casper" />
        {options.map((option) => (
          <label
            key={option.value}
            data-lit={option.value === value || undefined}
            className={`choice-option ${optionClassName}`}
            {...(hover && rest(option))}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              aria-label={option.label}
              className="sr-only"
            />
            {children(option)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
