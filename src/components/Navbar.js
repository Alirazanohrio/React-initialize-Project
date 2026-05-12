import { NavLink } from "react-router-dom";

function Navbar() {
  const activeClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <span className="navbar-brand">Ali Raza · Perfumer</span>
      <div className="navbar-links">
        <NavLink to="/" className={activeClass} end>
          Home
        </NavLink>
        <NavLink to="/about" className={activeClass}>
          About
        </NavLink>
        <NavLink to="/services" className={activeClass}>
          Expertise
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
