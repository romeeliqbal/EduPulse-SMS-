import PageHeader from '../components/ui/PageHeader'
import StatusBadge from '../components/ui/StatusBadge'

const settingsItems = [
  { label: 'Institution profile', value: 'Configured' },
  { label: 'Academic session', value: '2026-2027' },
  { label: 'Result policy', value: 'Marks & percentage based' },
  { label: 'Notification channels', value: 'Review' },
]

export default function SettingsPage() {
  return (
    <section>
      <PageHeader
        title="Settings"
        description="Core configuration controls for institution profile, sessions, and notification defaults."
      />
      <div className="surface settings-list">
        {settingsItems.map((item) => (
          <div className="settings-list-item" key={item.label}>
            <p>{item.label}</p>
            <StatusBadge value={item.value} />
          </div>
        ))}
      </div>
    </section>
  )
}
