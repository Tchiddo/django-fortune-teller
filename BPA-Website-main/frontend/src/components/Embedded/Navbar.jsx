import React from 'react';
import { Link } from 'react-router-dom'; 
import './Navbar.css'; 

function Navbar() {

  return (
    // Uses the 'navbar' class defined in Navbar.css
    <nav className="navbar">
      
      {/* Brand/Logo Link */}
      <div className="nav-brand">
        {/* Use Link to navigate to the homepage */}
        <Link to="/">
          SkillSwap
        </Link>
      </div>
      
      {/* Navigation Links */}
      <div className="nav-links">
        
        {/* Home Link */}
        <Link to="/" className="nav-link">
          Home
        </Link>


      </div>
    </nav>
  );
}

export default Navbar;