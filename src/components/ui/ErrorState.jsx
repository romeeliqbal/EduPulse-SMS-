export default function ErrorState({ title, description }) {
  return (
    <div className="surface error-state" role="alert">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
