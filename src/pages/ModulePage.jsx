import { Link } from 'react-router-dom'
import EmptyState from '../components/ui/EmptyState'
import ErrorState from '../components/ui/ErrorState'
import PageHeader from '../components/ui/PageHeader'
import TableWrapper from '../components/ui/TableWrapper'
import { moduleData } from '../data/mockData'

export default function ModulePage({ moduleKey }) {
  const config = moduleData[moduleKey]

  if (!config) {
    return (
      <ErrorState
        description="This route is not configured yet. Please return to Dashboard and choose a valid module."
        title="Page unavailable"
      />
    )
  }

  return (
    <section>
      <PageHeader
        actions={
          <Link className="primary-button" to="/admissions">
            {config.actionLabel}
          </Link>
        }
        description={config.description}
        title={config.title}
      />

      {config.rows.length ? (
        <TableWrapper columns={config.columns} rows={config.rows} />
      ) : (
        <EmptyState
          description="No records are available yet. This section is ready for Phase 2 data and workflows."
          title="Nothing to display"
        />
      )}
    </section>
  )
}
