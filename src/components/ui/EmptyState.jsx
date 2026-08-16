export default function EmptyState({ title, description }) {
  return (
    <div className="surface empty-state" role="status" aria-live="polite">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
