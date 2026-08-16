export default function LoadingState({ lines = 3 }) {
  return (
    <div className="surface loading-state" aria-busy="true" aria-live="polite">
      {Array.from({ length: lines }, (_, index) => (
        <div key={`skeleton-${index}`} className="loading-line" />
      ))}
    </div>
  )
}
