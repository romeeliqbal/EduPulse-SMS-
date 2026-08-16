import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { attendanceOverview, dashboardKpisByRole } from '../data/mockData'
import { useRole } from '../context/RoleContext'
import LoadingState from '../components/ui/LoadingState'
import PageHeader from '../components/ui/PageHeader'
import StatCard from '../components/ui/StatCard'

const chartColors = ['#2563eb', '#0d9488', '#64748b']

export default function DashboardPage() {
  const { role } = useRole()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 220)
    return () => clearTimeout(timer)
  }, [role])

  const kpis = useMemo(
    () => dashboardKpisByRole[role] || dashboardKpisByRole.default,
    [role],
  )

  return (
    <section>
      <PageHeader
        title="Dashboard"
        description="Operational snapshot for academic and administrative activities."
      />

      {loading ? (
        <LoadingState lines={4} />
      ) : (
        <>
          <div className="stat-grid">
            {kpis.map((item) => (
              <StatCard key={item.title} title={item.title} trend={item.trend} value={item.value} />
            ))}
          </div>

          <div className="surface chart-card">
            <div className="chart-card-header">
              <h2>Class Attendance Overview</h2>
              <p>Weekly attendance trends by class section (%)</p>
            </div>
            <div className="chart-wrap">
              <ResponsiveContainer height={280} width="100%">
                <BarChart data={attendanceOverview} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="className" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="percentage" radius={[8, 8, 0, 0]}>
                    {attendanceOverview.map((entry, index) => (
                      <Cell key={`${entry.className}-${index}`} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
