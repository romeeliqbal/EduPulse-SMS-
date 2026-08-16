import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { routeLabelMap } from '../../config/navigation'

export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length === 0 || pathname === '/dashboard') {
    return null
  }

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        <li>
          <Link to="/dashboard">
            <Home size={14} aria-hidden="true" /> Dashboard
          </Link>
        </li>
        {segments.map((segment, index) => {
          const path = `/${segments.slice(0, index + 1).join('/')}`
          const label = routeLabelMap[path] || segment.charAt(0).toUpperCase() + segment.slice(1)
          const isCurrent = index === segments.length - 1

          return (
            <li key={path}>
              <ChevronRight size={14} aria-hidden="true" />
              {isCurrent ? <span aria-current="page">{label}</span> : <Link to={path}>{label}</Link>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
