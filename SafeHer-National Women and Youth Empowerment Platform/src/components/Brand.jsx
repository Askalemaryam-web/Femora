import { NavLink } from 'react-router-dom'

export default function Brand({ compact = false }) {
  return (
    <NavLink to="/" className="brand" aria-label="SafeHer home">
      <img className="brand-logo-image" src="/images/safeher-logo.webp" alt="SafeHer logo" />
      {!compact && (
        <span>
          <b>SAFE</b><em>HER</em>
          <small>National Empowerment Platform</small>
        </span>
      )}
    </NavLink>
  )
}
