import React from 'react';
import bgimage from '../assets/bgimage.png'

const Home = () => {
  const upcomingHighlights = [
    { name: "Shiva Tech", date: "July 15, 2026", icon: "fas fa-microchip" },
    { name: "Hackathon 2.0", date: "Nov 28, 2026", icon: "fas fa-code" },
    { name: "Startup Display", date: "Dec 5, 2026", icon: "fas fa-pen-fancy" }
  ];

  return (
    <section id="home">
  <div
    style={{
      position: 'relative',
      height: '70vh',
      backgroundImage: `url(${bgimage})`,
   backgroundSize: 'cover',
   backgroundPosition: 'center top',
   backgroundRepeat: 'no-repeat',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      padding:0,
    }}
  >
    {/* Dark texture overlay */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
    //    background:
    //               'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.35) 50%, rgba(15,23,42,0.95) 100%)',
      }}
    />

    {/* Floating welcome card */}
   <div
  style={{
    position: 'absolute',
    top: '5%',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10,
    maxWidth: '800px',
    width: '90%',
    padding: '2rem',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    background: 'rgba(255,255,255,0.15)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '24px',
    boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
    textAlign: 'center',
  }}

    >
      <h2>
        <i className="fas fa-bullhorn"></i> Welcome to ACM Student Chapter
      </h2>

      <p
        style={{
          marginTop: '0.75rem',
          fontSize: '1.1rem',
        }}
      >
        We are a community of innovators, technologists, and problem-solvers
        passionate about computing. Join us to shape the future of technology.
      </p>
    </div>
  </div>
     <div
  className="container"
  style={{
    marginTop: '-100px',
    position: 'relative',
    zIndex: 5,
  }}
>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', 
          gap: '2rem', 
          marginBottom: '2rem' 
        }}>
          <div
           className="card"
           style={{
             padding: '1.8rem',
             backdropFilter: 'blur(10px)',
             background: 'rgba(255,255,255,0.95)',
             boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
             borderRadius: '20px',
           }}
            >
            <i className="fas fa-eye" style={{ fontSize: '2rem', color: 'var(--accent)' }}></i>
            <h3 style={{ margin: '1rem 0 0.5rem' }}>Vision</h3>
            <p>To be a premier student community that drives technological innovation, research, and professional excellence globally.</p>
          </div>
          
         <div
           className="card"
           style={{
             padding: '1.8rem',
             backdropFilter: 'blur(10px)',
             background: 'rgba(255,255,255,0.95)',
             boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
             borderRadius: '20px',
           }}
            >
            <i className="fas fa-bullseye" style={{ fontSize: '2rem', color: 'var(--accent)' }}></i>
            <h3 style={{ margin: '1rem 0 0.5rem' }}>Mission</h3>
            <p>Empower students through workshops, hackathons, industry networking, and resources that bridge academia and industry.</p>
          </div>
          
         <div
           className="card"
           style={{
             padding: '1.8rem',
             backdropFilter: 'blur(10px)',
             background: 'rgba(255,255,255,0.95)',
             boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
             borderRadius: '20px',
           }}
            >
            <i className="fas fa-chalkboard-user" style={{ fontSize: '2rem', color: 'var(--accent)' }}></i>
            <h3 style={{ margin: '1rem 0 0.5rem' }}>Welcome Message</h3>
            <p>Join ACM to unlock mentorship, cutting-edge sessions, and a vibrant tech family. Let's code, create, and lead together!</p>
          </div>
        </div>

        <h3 className="section-title">🚀 Upcoming Event Highlights</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px,1fr))', 
          gap: '1.5rem', 
          marginTop: '1rem' 
        }}>
          {upcomingHighlights.map((ev, idx) => (
            <div key={idx} className="card" style={{ padding: '1.2rem', textAlign: 'center' }}>
              <i className={ev.icon} style={{ fontSize: '2.2rem', color: 'var(--accent)' }}></i>
              <h4 style={{ margin: '0.8rem 0 0.3rem' }}>{ev.name}</h4>
              <p><i className="far fa-calendar-alt"></i> {ev.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;