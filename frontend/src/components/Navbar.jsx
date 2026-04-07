import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, LogIn, UserPlus, LayoutDashboard, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import '../index.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    height: '80px',
    backgroundColor: scrolled ? 'rgba(247, 255, 247, 0.9)' : 'var(--color-mint-cream)',
    backdropFilter: scrolled ? 'blur(10px)' : 'none',
    boxShadow: scrolled ? '0 4px 20px rgba(26, 83, 92, 0.05)' : 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    transition: 'all 0.3s ease'
  };

  const navInner = {
    width: '100%',
    maxWidth: '1200px',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '1.5rem',
    fontWeight: '800',
    color: 'var(--color-dark-teal)',
    letterSpacing: '-0.02em'
  };

  const linksStyle = {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center'
  };

  return (
    <nav style={navStyle}>
      <div style={navInner}>
        <Link to="/" style={logoStyle}>
          <Activity color="var(--color-strong-cyan)" size={28} />
          Rewind
        </Link>
        <div style={linksStyle}>
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              <button onClick={logout} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                <LogIn size={18} /> Login
              </Link>
              <Link to="/signup" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                <UserPlus size={18} /> Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
