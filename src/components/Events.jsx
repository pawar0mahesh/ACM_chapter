import React from 'react';
import hackthon from '../assets/hachthon.png'
import event from '../assets/event.png'
import tech from '../assets/tech.png'
import idea from '../assets/ideathon.png'

const Events = () => {
  const upcoming = [
{
  title: "Shiva Tech 2026",
  date: "Dec 10, 2025",
  desc: "Hands-on session on LLMs and diffusion models.",
  image: event,
},
{
  title: "Hackathon 2.O",
  date: "Dec 18, 2025",
  desc: "Intra-college coding contest with exciting prizes.",
  image: tech
}  ];
  
const pastEvents = [
  {
    title: "Shiva Tech 2026",
    date: "April 16, 2026",
    desc: "Competition and workshops.",
    image:  event,
  },
  {
    title: "ACM Hackathon 1.O",
    date: "April 16,17, 2026",
    desc: "National Level Hackthon",
    image:  hackthon
  },
  {
    title: "Ideathon",
    date: "Nov 5, 2025",
    desc: "Ideea presentation and startup pitches.",
    image: idea
  }
];
  
  return (
    <section id="events">
      <div className="container">
        <h2 className="section-title">Events & Gallery</h2>
        
        <div style={{ marginBottom: '3rem' }}>
          <h3><i className="fas fa-calendar-plus"></i> Upcoming Events</h3>
          <div className="events-grid">
            {upcoming.map((ev, idx) => (
                      <div className="card event-card" key={idx}>
                       <div className="event-img">
          <img
            src={ev.image}
            alt={ev.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '1rem',
            }}
          />
    </div>
                        <span className="badge"><i className="far fa-clock"></i> Upcoming</span>
                <h3>{ev.title}</h3>
                <p><i className="far fa-calendar"></i> {ev.date}</p>
                <p>{ev.desc}</p>
                
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3><i className="fas fa-history"></i> Past Events & Gallery</h3>
          <div className="events-grid">
            {pastEvents.map((ev, idx) => (
              <div className="card event-card" key={idx}>
               <div className="event-img">
  <img
    src={ev.image}
    alt={ev.title}
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '1rem',
    }}
  />
</div>
                <span className="badge" style={{ background: '#94a3b8' }}>Past</span>
                <h3>{ev.title}</h3>
                <p><i className="far fa-calendar"></i> {ev.date}</p>
                <p>{ev.desc}</p>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;