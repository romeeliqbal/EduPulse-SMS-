import { Link } from 'react-router-dom'
import ErrorState from '../components/ui/ErrorState'

export default function NotFoundPage() {
  return (
    <section>
      <ErrorState
        description="The requested page does not exist. Use navigation to return to an available module."
        title="404 - Page not found"
      />
      <Link className="primary-button" to="/dashboard">
        Back to Dashboard
      </Link>
    </section>
  )
}
