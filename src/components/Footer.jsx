import React from 'react';

const Footer = () => {
  return (
    <div className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} ACM Student Chapter — Advancing Computing as a Science & Profession</p>
        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Follow innovation, join the community</p>
      </div>
    </div>
  );
};

export default Footer;