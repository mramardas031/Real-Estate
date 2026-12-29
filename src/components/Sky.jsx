import './homecoming.css'

// The home page's evening sky, standing still behind the words that open a page. The panel
// around it needs `relative isolate overflow-hidden`.
export default function Sky() {
  return (
    <>
      <div aria-hidden="true" className="homecoming-sky absolute inset-0 -z-20">
        <div className="homecoming-clouds" />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-[rgb(42_28_32/0.6)] to-[rgb(42_28_32/0.45)]" />
    </>
  )
}
