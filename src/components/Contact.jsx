import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="fade-in-section" style={{ width: '100%' }}>
      {/* Page Header */}
      <header style={{
        padding: '160px 5% 60px',
        background: '#121212',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <h1 style={{ fontSize: '3rem', margin: 0, color: 'white', fontWeight: '900' }}>GET IN TOUCH</h1>
        <p style={{ color: 'var(--accent-gold)', letterSpacing: '2px', marginTop: '10px', fontSize: '1.1rem', fontWeight: 'bold' }}>
          WE ARE HERE TO HELP YOU DRIVE YOUR DREAM
        </p>
      </header>

      {/* Main Wrapper */}
      <section style={{
        display: 'flex',
        flexWrap: 'wrap',
        padding: '80px 8%',
        gap: '60px',
        background: '#0a0a0a',
        maxWidth: '1200px',
        margin: '0 auto',
        boxSizing: 'border-box'
      }} className="contact-wrapper">
        
        {/* Contact Info Column */}
        <div style={{ flex: '1', minWidth: '300px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div>
            <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '15px', fontWeight: '800' }}>Contact Details</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.95rem' }}>
              Have questions about a particular Nissan, Toyota, or Ford model? Reach out to our specialist team for personalized support.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem', color: 'var(--accent-gold)' }}>📍</span>
              <div>
                <strong style={{ color: '#fff', fontSize: '0.95rem', letterSpacing: '0.5px' }}>OUR SHOWROOM</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: '5px', fontSize: '0.9rem' }}>123 Automotive Way, Car City, Business District</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem', color: 'var(--accent-gold)' }}>📞</span>
              <div>
                <strong style={{ color: '#fff', fontSize: '0.95rem', letterSpacing: '0.5px' }}>PHONE NUMBERS</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: '5px', fontSize: '0.9rem' }}>+1 (555) 123-4567 (Sales)</p>
                <p style={{ color: 'var(--text-secondary)', marginTop: '3px', fontSize: '0.9rem' }}>+1 (555) 987-6543 (Service)</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem', color: 'var(--accent-gold)' }}>✉️</span>
              <div>
                <strong style={{ color: '#fff', fontSize: '0.95rem', letterSpacing: '0.5px' }}>EMAIL INQUIRIES</strong>
                <p style={{ color: 'var(--text-secondary)', marginTop: '5px', fontSize: '0.9rem' }}>sales@acubecars.com</p>
                <p style={{ color: 'var(--text-secondary)', marginTop: '3px', fontSize: '0.9rem' }}>support@acubecars.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div style={{
          flex: '1.4',
          minWidth: '320px',
        }}>
          {success ? (
            <div className="glass-card" style={{
              padding: '60px 40px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              border: '1px solid rgba(255, 180, 0, 0.3)',
              animation: 'fadeIn 0.5s ease'
            }}>
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,180,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                color: 'var(--accent-gold)'
              }}>✓</div>
              <h3 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: '800' }}>Message Sent!</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                Thank you for contacting A Cube Cars. One of our luxury vehicle specialists will review your message and reply within 24 business hours.
              </p>
              <button 
                onClick={() => setSuccess(false)}
                className="btn-secondary"
                style={{ marginTop: '10px' }}
              >
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form 
              onSubmit={handleSubmit}
              className="glass-card"
              style={{
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: '800', marginBottom: '5px' }}>Send a Message</h3>
              
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }} className="form-row">
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="custom-input"
                  />
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="custom-input"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="custom-input"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{ resize: 'vertical' }}
                  className="custom-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '16px',
                  fontSize: '1rem',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}
              </button>
            </form>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .form-row {
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  );
}
