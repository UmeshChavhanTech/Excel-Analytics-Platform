import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/Navbar.css";

function Navbar({ user, setUser }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Left: Logo */}
      <div className="navbar-logo">
        <motion.span 
          role="img" 
          aria-label="Excel Work" 
          className="logo-icon"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          📊
        </motion.span>
        <span className="logo-text">
          EAP <span className="highlight">Dashboard</span>
        </span>
      </div>

      {/* Center: Links */}
      <motion.div 
        className={`navbar-links ${isOpen ? "active" : ""}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/about" className="nav-link">Features</NavLink>
      </motion.div>

      {/* Right: User / Auth */}
      <div className="navbar-user">
        {user ? (
          <>
            <span className="navbar-username">👋 Hi, {user.name}</span>
            <motion.button 
              className="logout-btn" 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.9 }}
              onClick={handleLogout}
            >
              Logout
            </motion.button>
          </>
        ) : (
          <NavLink to="/login" className="nav-btn">Login / Signup</NavLink>
        )}
      </div>

      {/* Mobile Hamburger */}
      <div 
        className={`hamburger ${isOpen ? "open" : ""}`} 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span><span></span><span></span>
      </div>
    </motion.nav>
  );
}

export default Navbar;
