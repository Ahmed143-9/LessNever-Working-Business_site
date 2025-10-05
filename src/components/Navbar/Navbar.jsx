import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.access_token) {
          setIsLoggedIn(true);
          setUsername(user.name || user.email || 'User');
        } else {
          localStorage.removeItem('user');
          setIsLoggedIn(false);
          setUsername('');
        }
      } catch (error) {
        console.error('Auth error:', error);
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        setUsername('');
      }
    };

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setMenuOpen(false);
        setSubMenuOpen(false);
      }
    };

    checkAuth();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUsername('');
    setSubMenuOpen(false);
    navigate('/');
  };

  const toggleSubMenu = (e) => {
    e.preventDefault();
    setSubMenuOpen(!subMenuOpen);
  };

  return (
    <header className={`mocktest-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-wrapper">
          <Link to="/" className="logo">
            <img src="/assets/images/logoless.png" alt="E-com Logo" />
          </Link>
  
          <div className={`menu-trigger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
          </div>
  
          <nav className={`main-nav ${menuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
              <li>
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/storage" className={location.pathname === '/storage' ? 'active' : ''}>
                  Storage
                </Link>
              </li>
              {isLoggedIn && (
                <li>
                  <Link to="/product" className={location.pathname === '/product' ? 'active' : ''}>
                    Product
                  </Link>
                </li>
              )}
              <li>
                <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
                  About Us
                </Link>
              </li>
              {isLoggedIn ? (
                <li className={`has-sub ${subMenuOpen ? 'active' : ''}`}>
                  <button className="user-menu-btn" onClick={toggleSubMenu}>{username}</button>
                  <ul className="sub-menu">
                    <li ><Link to="/profile">Profile</Link></li>
                    <li><Link to="/order">Order dashboard</Link></li>
                    <li><Link to="/wallet">Wallet dashboard</Link></li>
                    <li><button onClick={handleLogout}>Logout</button></li>
                  </ul>
                </li>
              ) : (
                <>
                  {/* <li><Link to="/login">Login</Link></li>
                  <li><Link to="/register">Register</Link></li> */}
                </>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;