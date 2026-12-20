
import { NavLink } from 'react-router-dom'

function Navbar() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Technologies', path: '/technologies' },
  ]

  return (
    <header className="navbar">

      <NavLink to="/" className="brand">
        <img src="/logo.png" alt="TrustyPro Logo" />
      </NavLink>

      <nav className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/contact" className="contact-btn">
        Let's Talk ↗
      </NavLink>

    </header>
  )
}

export default Navbar
