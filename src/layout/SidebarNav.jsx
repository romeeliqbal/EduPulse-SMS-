import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navGroups } from '../config/navigation'

function isAllowed(itemRoles, role) {
  return itemRoles.includes(role)
}

export default function SidebarNav({ role, isDrawerOpen, onCloseDrawer }) {
  return (
    <>
      <aside className="sidebar surface desktop-sidebar" aria-label="Primary navigation">
        <SidebarContent role={role} onNavigate={onCloseDrawer} />
      </aside>

      <div className={`mobile-drawer-backdrop ${isDrawerOpen ? 'open' : ''}`} hidden={!isDrawerOpen} onClick={onCloseDrawer} />

      <aside aria-label="Mobile navigation" className={`sidebar mobile-sidebar ${isDrawerOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-header">
          <p>Menu</p>
          <button aria-label="Close navigation" className="icon-button" onClick={onCloseDrawer} type="button">
            <X size={18} />
          </button>
        </div>
        <SidebarContent role={role} onNavigate={onCloseDrawer} />
      </aside>
    </>
  )
}

function SidebarContent({ role, onNavigate }) {
  return (
    <nav>
      {navGroups.map((group) => {
        const visibleItems = group.items.filter((item) => isAllowed(item.roles, role))

        if (!visibleItems.length) {
          return null
        }

        return (
          <section className="nav-group" key={group.group}>
            <h2>{group.group}</h2>
            <ul>
              {visibleItems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.path}>
                    <NavLink
                      className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                      onClick={onNavigate}
                      to={item.path}
                    >
                      <Icon aria-hidden="true" size={16} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </nav>
  )
}
