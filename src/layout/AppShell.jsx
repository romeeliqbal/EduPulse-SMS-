import { Menu, Moon, Sun } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { roles } from '../data/mockData'
import { useRole } from '../context/RoleContext'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import SidebarNav from './SidebarNav'

const THEME_KEY = 'edupulse-theme'

export default function AppShell() {
  const { role, setRole } = useRole()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light')

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const selectedRole = useMemo(() => roles.find((item) => item.id === role), [role])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SidebarNav role={role} isDrawerOpen={drawerOpen} onCloseDrawer={() => setDrawerOpen(false)} />

      <div className="content-shell">
        <header className="app-header surface">
          <div className="app-header-left">
            <button
              aria-label="Open navigation"
              className="icon-button mobile-only"
              onClick={() => setDrawerOpen(true)}
              type="button"
            >
              <Menu size={18} />
            </button>
            <div>
              <p className="app-title">EduPulse</p>
              <p className="app-subtitle">School & College Management</p>
            </div>
          </div>

          <div className="app-header-right">
            <label className="role-switcher" htmlFor="role-switcher">
              <span>Demo role</span>
              <select id="role-switcher" value={role} onChange={(event) => setRole(event.target.value)}>
                {roles.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="icon-button"
              onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
              type="button"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <main className="app-main" id="main-content">
          <p className="role-caption">Viewing as: {selectedRole ? selectedRole.label : role}</p>
          <Breadcrumbs />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
