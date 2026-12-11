import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  ['Home', '/'],
  ['About', '/#about'],
  ['Projects', '/#projects'],
  ['Skills', '/#skills'],
  ['Experience', '/#experience'],
  ['Contact', '/#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname, location.hash])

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
              <a key={label} href={to} className="nav-link" onClick={() => setOpen(false)}>{label}</a>
            ) : (
              <NavLink key={label} to={to} end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                {label}
              </NavLink>
            )
          ))}
          <a className="nav-cta mobile-only" href="mailto:Charlottemarie.malbog@cvsu.edu.ph">
            Let&apos;s Talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <a className="nav-cta desktop-only" href="mailto:Charlottemarie.malbog@cvsu.edu.ph">
          Let&apos;s Talk <ArrowUpRight size={15} />
        </a>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
