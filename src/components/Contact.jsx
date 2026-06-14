import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert("Please fill all fields");
    }
  };
  
  const socials = [
    { icon: "fab fa-linkedin", link: "#", label: "LinkedIn" },
    { icon: "fab fa-twitter", link: "#", label: "Twitter" },
    { icon: "fab fa-instagram", link: "#", label: "Instagram" },
    { icon: "fab fa-github", link: "#", label: "GitHub" },
    { icon: "fab fa-youtube", link: "#", label: "YouTube" }
  ];
  
  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        <div className="flex-contact">
          <div className="contact-form">
            <h3>Send us a message</h3>
            {submitted && <div style={{ background: '#d1fae5', padding: '0.7rem', borderRadius: '1rem', marginBottom: '1rem' }}>✓ Message sent! We'll reach out soon.</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <textarea name="message" rows="4" placeholder="Your message..." value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn"><i className="fas fa-paper-plane"></i> Submit</button>
            </form>
          </div>
          
          <div>
            <div className="contact-info">
              <h3><i className="fas fa-map-marker-alt"></i> Official Contact</h3>
              <p><strong>ACM Student Chapter</strong><br />
              Department of Computer Science & Engineering<br />
             Shivalik University, Block C<br />
              Email: acm.chapter@shivalikuniversity.edu<br />
              Phone: +1 (555) 789-1234</p>
              <hr style={{ margin: '1rem 0', borderColor: '#cbd5e1' }} />
              <h3>Follow us</h3>
              <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', marginTop: '0.8rem' }}>
                {socials.map((s, i) => (
                  <a key={i} href={s.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.7rem', color: '#334155', transition: '0.2s' }}>
                    <i className={s.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;