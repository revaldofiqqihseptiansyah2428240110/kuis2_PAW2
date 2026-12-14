import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  const npm = import.meta.env.VITE_NPM;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="nav-left">
          <Link to="/" className="brand">
            Sistem Hotel
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Kamar
            </NavLink>
            <NavLink to="/hotels" className={({ isActive }) => (isActive ? 'active' : '')}>
              Hotel
            </NavLink>
          </nav>
        </div>

        <span className="npm-badge">NPM: {npm}</span>
      </div>
    </header>
  );
}