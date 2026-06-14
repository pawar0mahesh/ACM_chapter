import React from 'react';
import coordinatorimg from '../assets/coordinator.png'
import cperson from '../assets/chairman.png'
import vcperson from '../assets/vicechairman.png'
import treasur from '../assets/treasurer.png'
import secretary from '../assets/secretary.png'

const ProfileCard = ({ person }) => (
  <div className="card profile-card">
    <div className="avatar">
  {person.image ? (
    <img src={person.image} alt={person.name} className="profile-image" />
  ) : (
    <i className="fas fa-user-circle"></i>
  )}
</div>
    <h3>{person.name}</h3>
    <p style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem' }}>{person.position}</p>
    <div className="social-links">
      {person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>}
      {person.twitter && <a href={person.twitter} target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>}
      {person.github && <a href={person.github} target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>}
    </div>
  </div>
);

const Team = () => {
  const faculty = {image:coordinatorimg, name: "Mr. Kshitij Jain", position: "Faculty Coordinator (ACM)", linkedin: "#", twitter: "#", github: "#" };
  
  const executive = [
    { image: cperson,name: "Rifat Parvez", position: "Chairperson", linkedin: "#", twitter: "#", github: "#" },
    { image: vcperson,name: "Shivam Kumar", position: "Vice Chair", linkedin: "#", twitter: "#", github: "#" },
    { image: secretary,name: "Gaurav Kumar", position: "Secretary", linkedin: "#", twitter: "#", github: "#" },
    { image: treasur, name: "Aman Bhardwaj", position: "Treasurer", linkedin: "#", twitter: "#", github: "#" },
  ];
  
  const technicalTeam = [
    { name: "Anuj Negi", position: "Technical Lead (AI/ML)", linkedin: "#", github: "#" },
    { name: "Mahesh Singh Pawar", position: "Web Dev Lead", linkedin: "#", github: "#" },
    { name: "Prashant Shekhar", position: "CP & Algorithms Head", linkedin: "#", github: "#" },
  ];
  
  const members = [
    { name: "Khushi Kumari", position: "Core Member", linkedin: "#", twitter: "#" },
    { name: "Sneha Rawat", position: "Design Lead", linkedin: "#", twitter: "#" },
    { name: "Ansh Panday", position: "Outreach Coordinator", linkedin: "#", twitter: "#" },
    { name: "Shivam Raj", position: "Event Manager", linkedin: "#", twitter: "#" },
  ];

  return (
    <section id="team">
      <div className="container">
        <h2 className="section-title">Our Leadership & Team</h2>
        
        <h3 style={{ margin: '1rem 0 1rem' }}>🎓 Faculty Coordinator</h3>
        <div style={{ maxWidth: '320px', marginBottom: '2rem' }}>
          <ProfileCard person={faculty} />
        </div>
        
        <h3>🌟 ACM Executive Board</h3>
        <div className="team-grid" style={{ marginBottom: '2rem' }}>
          {executive.map((p, idx) => <ProfileCard key={idx} person={p} />)}
        </div>

        <h3>⚙️ Technical Team Members</h3>
        <div className="team-grid" style={{ marginBottom: '2rem' }}>
          {technicalTeam.map((p, idx) => <ProfileCard key={idx} person={p} />)}
        </div>

        <h3>🤝 General Members</h3>
        <div className="member-grid">
          {members.map((p, idx) => <ProfileCard key={idx} person={p} />)}
        </div>
      </div>
    </section>
  );
};

export default Team;