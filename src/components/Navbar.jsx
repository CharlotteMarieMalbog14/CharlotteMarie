import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  ['Home', '/'],
  ['About', '/#about'],
  ['Projects', '/#projects'],
  ['Skills', '/#skills'],
  ['Experience', '/#experience'],
  ['Contact', '/#contact'],
]

const sectionLinks = links.filter(([, to]) => to.includes('#'))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(null)
      return
    }

    const updateActiveSection = () => {
      let active = 'home'

      sectionLinks.forEach(([, to]) => {
        const sectionId = to.slice(to.indexOf('#') + 1)
        const section = document.getElementById(sectionId)
        if (section && section.getBoundingClientRect().top <= 110) active = sectionId
      })

      setActiveSection(active)
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash) return
    const timer = window.setTimeout(() => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 350)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.pathname])

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/" aria-label="Go to homepage">
          CHARLOTTE MALBOG
          <span className="brand-dot" />
        </Link>

        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          {links.map(([label, to]) => (
            to.includes('#') ? (
              <a key={label} href={to} className={`nav-link${activeSection === to.slice(to.indexOf('#') + 1) ? ' active' : ''}`} onClick={() => setOpen(false)}>{label}</a>
            ) : (
              <NavLink key={label} to={to} end className={({ isActive }) => `nav-link${isActive && activeSection === 'home' ? ' active' : ''}`}>
                {label}
              </NavLink>
            )
          ))}
        </nav>

        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
