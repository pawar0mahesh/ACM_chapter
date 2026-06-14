import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Team from './components/Team';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('Home');

  return (
    <div>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Home />
        <Team />
        <Events />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;