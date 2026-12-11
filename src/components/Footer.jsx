import { ArrowUp, ExternalLink, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link className="brand" to="/">CHARLOTTE MALBOG</Link>
        <div className="footer-role">
          <span>Frontend Developer</span>
          <span>BSIT Student</span>
        </div>
        <div className="footer-socials">
          <a href="https://github.com/CharlotteMarieMalbog14/CharlotteMarie" target="_blank" rel="noreferrer" aria-label="GitHub source repository"><ExternalLink size={18} /></a>
          <a href="mailto:Charlottemarie.malbog@cvsu.edu.ph" aria-label="Email"><Mail size={18} /></a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Charlotte Marie P. Malbog</span>
        <span>Designed and developed with purpose.</span>
      </div>
    </footer>
  )
}
