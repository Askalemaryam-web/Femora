import { NavLink } from 'react-router-dom'

export default function AppNavigation({ items, getLabel, onNavigate }) {
  return (
    <nav aria-label="Application navigation">
      {items.map(([path, key, Icon]) => (
        <NavLink key={path} to={path} onClick={onNavigate}>
          <Icon size={19} />
          <span>{getLabel(key)}</span>
        </NavLink>
      ))}
    </nav>
  )
}
