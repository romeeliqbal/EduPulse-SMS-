import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { roles } from '../data/mockData'

const RoleContext = createContext(null)
const ROLE_STORAGE_KEY = 'edupulse-demo-role'

export function RoleProvider({ children }) {
  const [role, setRole] = useState(() => localStorage.getItem(ROLE_STORAGE_KEY) || roles[0].id)

  useEffect(() => {
    localStorage.setItem(ROLE_STORAGE_KEY, role)
  }, [role])

  const value = useMemo(() => ({ role, setRole }), [role])
  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
}

export function useRole() {
  const context = useContext(RoleContext)
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider')
  }
  return context
}
