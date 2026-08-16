import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './layout/AppShell'
import DashboardPage from './pages/DashboardPage'
import ModulePage from './pages/ModulePage'
import NotFoundPage from './pages/NotFoundPage'
import SettingsPage from './pages/SettingsPage'

const moduleRoutes = [
  { path: '/students', moduleKey: 'students' },
  { path: '/teachers', moduleKey: 'teachers' },
  { path: '/departments', moduleKey: 'departments' },
  { path: '/classes', moduleKey: 'classes' },
  { path: '/subjects', moduleKey: 'subjects' },
  { path: '/attendance', moduleKey: 'attendance' },
  { path: '/exams', moduleKey: 'exams' },
  { path: '/results', moduleKey: 'results' },
  { path: '/fees', moduleKey: 'fees' },
  { path: '/admissions', moduleKey: 'admissions' },
  { path: '/announcements', moduleKey: 'announcements' },
  { path: '/reports', moduleKey: 'reports' },
]

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route element={<Navigate replace to="/dashboard" />} path="/" />
        <Route element={<DashboardPage />} path="/dashboard" />
        {moduleRoutes.map((route) => (
          <Route
            element={<ModulePage moduleKey={route.moduleKey} />}
            key={route.path}
            path={route.path}
          />
        ))}
        <Route element={<SettingsPage />} path="/settings" />
        <Route element={<NotFoundPage />} path="*" />
      </Route>
    </Routes>
  )
}
