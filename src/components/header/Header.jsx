import React from 'react'

const Header = () => {
  return (
  <nav>
      <Link to="/">About</Link>
      <Link to="/resume">Resume</Link>
      <Link to="/portfolio">Portfolio</Link>
      <Link to="/blog">Blog</Link>
      <Link to="/contact">Contact</Link>
    </nav>
 
);

}

export default Header
