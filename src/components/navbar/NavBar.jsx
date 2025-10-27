import { NavLink } from "react-router-dom";

const Navbar = () => {
 
  return (

    <nav className="navbar">

        <ul className="navbar-list">

          <li className="navbar-item">
            <NavLink to='/' className="navbar-link active" data-nav-link>About</NavLink>
          </li>

          <li className="navbar-item">
            <NavLink to='/resume' className="navbar-link active" data-nav-link>Resume</NavLink>
          </li>

          <li className="navbar-item">
            <NavLink to='/portfolio' className="navbar-link active" data-nav-link>Portfolio</NavLink>
          </li>

          <li className="navbar-item">
            <NavLink to='/blog' className="navbar-link active" data-nav-link>Blog</NavLink>
          </li>

          <li className="navbar-item">
            <NavLink to='/contact' className="navbar-link active" data-nav-link>Contact</NavLink>
          </li>

        </ul>

      </nav>
  );
};

export default Navbar;
