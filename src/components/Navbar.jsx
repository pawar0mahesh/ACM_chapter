import React, { useState } from 'react';
import logo from '../assets/logo.png'

const Navbar = ({ activeSection, setActiveSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = ['Home', 'Team', 'Events', 'Contact'];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileOpen(false);
    const element = document.getElementById(section.toLowerCase());
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      background: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
      borderBottom: '1px solid var(--gray-border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(4px)',
      background: 'rgba(255,255,255,0.95)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 1.5rem',
        maxWidth: '1280px',
        margin: '0 auto'
      }}>
       <div
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontWeight: 800,
    fontSize: '1.6rem',
    color: 'var(--primary)',
  }}
>
  <img
    src= {logo}
    alt="ACM Logo"
    style={{
      width: '45px',
      height: '45px',
      objectFit: 'contain',
    }}
  />

  <div>
    ACM<span style={{ color: 'var(--accent)' }}> Chapter</span>
  </div>
</div>
        
        <div style={{ display: 'none', fontSize: '1.6rem', cursor: 'pointer' }} 
             className="menu-icon" onClick={() => setMobileOpen(!mobileOpen)}>
          <i className={`fas ${mobileOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
        
        <ul style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none',
          margin: 0,
          padding: 0
        }} className="nav-links">
          {navItems.map(item => (
            <li key={item}>
              <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection(item); }}
                 style={{
                   textDecoration: 'none',
                   fontWeight: activeSection === item ? '700' : '500',
                   color: activeSection === item ? 'var(--accent)' : '#1e293b',
                   transition: '0.2s'
                 }}>
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            left: ${mobileOpen ? '0' : '-100%'};
            flex-direction: column;
            background: white;
            width: 100%;
            text-align: center;
            gap: 1.5rem;
            padding: 2rem;
            transition: 0.3s;
            box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
          }
          .menu-icon {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;