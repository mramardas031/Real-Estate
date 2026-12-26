function Icon({ className = 'size-5', children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const ArrowIcon = (props) => (
  <Icon {...props}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
)
export const SearchIcon = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Icon>
)
export const MenuIcon = (props) => (
  <Icon {...props}>
    <path d="M4 8h16M4 16h16" />
  </Icon>
)
export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
)
export const DeedIcon = (props) => (
  <Icon {...props}>
    <path d="M6 3h9l4 4v14H6zM15 3v4h4M9.5 14l2 2 3.5-4" />
  </Icon>
)
export const CameraIcon = (props) => (
  <Icon {...props}>
    <path d="M3 7h4l2-3h6l2 3h4v13H3z" />
    <circle cx="12" cy="13" r="3.5" />
  </Icon>
)
export const PlanIcon = (props) => (
  <Icon {...props}>
    <path d="M3 3h18v18H3zM3 11h7M14 11h7M14 3v8M10 21v-5" />
  </Icon>
)
export const KeyIcon = (props) => (
  <Icon {...props}>
    <circle cx="8" cy="16" r="4.5" />
    <path d="M11.5 12.5 20 4M16 8l3 3" />
  </Icon>
)
