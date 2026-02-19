import { Link, NavLink } from 'react-router-dom'

export default function SiteShell({ children }) {
  return (
    <div className="page">
      <header className="site-header">
        <Link className="brand" to="/">
          Fortune Nwakanma
        </Link>
        <nav className="nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Fortune Nwakanma</span>
        <span>Minimal portfolio powered by React + Django.</span>
      </footer>
    </div>
  )
}
