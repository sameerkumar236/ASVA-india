import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

const links = [ ['Home', '/'], ['Products', '/products'], ['About Us', '/about'], ['Contact', '/contact'] ]
export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="nav-shell">
      <Logo />
      <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link to="/contact" className="nav-mobile-cta" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={16}/></Link>
      </nav>
      <Link to="/contact" className="nav-cta">Enquire now <ArrowUpRight size={16}/></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
