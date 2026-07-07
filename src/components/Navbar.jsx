import { useState, useEffect } from 'react';

export default function Navbar({ currentPage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'cars', label: 'CARS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'contact', label: 'CONTACT' }
  ];

  const handleNavClick = (pageId) => {
    setPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.7)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      padding: scrolled ? '15px 5%' : '22px 5%',
      position: 'fixed',
      width: '100%',
      top: 0,
      zIndex: 1000,
      boxSizing: 'border-box',
      borderBottom: scrolled ? '1px solid rgba(255, 180, 0, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)',
      transition: 'all 0.4s ease',
    }}>
      {/* Logo */}
      <div 
        onClick={() => handleNavClick('home')}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
      >
        <img src="/logo.png" alt="A Cube Cars Logo" style={{ height: '36px', transition: 'transform 0.3s ease' }} className="logo-hover" />
        <span style={{ 
          color: 'var(--accent-gold)', 
          fontSize: '22px', 
          fontWeight: '900', 
          letterSpacing: '2px',
          fontFamily: 'var(--font-heading)'
        }}>A CUBE CARS</span>
      </div>

      {/* Desktop Menu */}
      <ul style={{ 
        display: 'flex', 
        listStyle: 'none', 
        gap: '30px',
        margin: 0,
        padding: 0
      }} className="desktop-menu">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === item.id ? 'var(--accent-gold)' : '#ffffff',
                fontSize: '14px',
                fontWeight: '700',
                letterSpacing: '1px',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                padding: '8px 0',
                position: 'relative'
              }}
              className="hover-gold-text"
            >
              {item.label}
              {currentPage === item.id && (
                <span style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'var(--accent-gold)',
                  animation: 'fadeIn 0.3s ease'
                }} />
              )}
            </button>
          </li>
        ))}
      </ul>

      {/* Hamburger Icon */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'none', // Managed by CSS media query below
          flexDirection: 'column',
          gap: '6px',
          padding: '5px',
          zIndex: 1001
        }}
        className="hamburger-btn"
      >
        <span style={{
          width: '25px',
          height: '2px',
          backgroundColor: '#fff',
          transition: 'all 0.3s ease',
          transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
        }} />
        <span style={{
          width: '25px',
          height: '2px',
          backgroundColor: '#fff',
          transition: 'all 0.3s ease',
          opacity: mobileMenuOpen ? 0 : 1
        }} />
        <span style={{
          width: '25px',
          height: '2px',
          backgroundColor: '#fff',
          transition: 'all 0.3s ease',
          transform: mobileMenuOpen ? 'rotate(-45deg) translate(6px, -7px)' : 'none'
        }} />
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(10, 10, 10, 0.98)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '30px',
          zIndex: 999,
          animation: 'fadeIn 0.3s ease'
        }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === item.id ? 'var(--accent-gold)' : '#ffffff',
                fontSize: '24px',
                fontWeight: '800',
                letterSpacing: '2px',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Media query styling in JSX style block */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .hamburger-btn {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}
