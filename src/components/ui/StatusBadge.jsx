export default function StatusBadge({ value }) {
  const normalized = String(value).toLowerCase()
  let tone = 'neutral'

  if (normalized.includes('active') || normalized.includes('paid') || normalized.includes('pass') || normalized.includes('published') || normalized.includes('completed')) {
    tone = 'success'
  } else if (normalized.includes('pending') || normalized.includes('review') || normalized.includes('draft') || normalized.includes('shortlisted') || normalized.includes('scheduled')) {
    tone = 'warning'
  } else if (normalized.includes('overdue') || normalized.includes('risk') || normalized.includes('leave')) {
    tone = 'danger'
  }

  return <span className={`status-badge ${tone}`}>{value}</span>
}
