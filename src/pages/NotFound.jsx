import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>Page not found.</h1>
      <Link className="button button-primary" to="/"><ArrowLeft size={17}/> Return to portfolio</Link>
    </section>
  )
}
