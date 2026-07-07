import { useState } from 'react';

export default function Footer({ setPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNavClick = (pageId) => {
    setPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      padding: '80px 8% 40px',
      backgroundColor: '#0a0a0a',
      color: '#bbb',
      fontFamily: 'var(--font-sans)',
      borderTop: '2px solid var(--accent-gold)',
      fontSize: '0.9rem',
      position: 'relative',
      zIndex: 1
    }}>
      {/* Footer Main Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '50px',
        textAlign: 'left',
        marginBottom: '60px',
      }}>
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/logo.png" alt="A Cube Cars Logo" style={{ height: '35px' }} />
            <h3 style={{ color: '#fff', fontSize: '1.4rem', margin: 0 }}>A CUBE CARS</h3>
          </div>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            Premium automotive dealership specializing in Toyota, Nissan, and Ford. We provide high-quality
            vehicles with an unwavering commitment to transparency and excellence.
          </p>
          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <a href="#" style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 'bold' }} className="hover-gold-text">FACEBOOK</a>
            <a href="#" style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 'bold' }} className="hover-gold-text">INSTAGRAM</a>
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h4 style={{ 
            color: '#fff', 
            marginBottom: '25px', 
            fontSize: '1.1rem', 
            borderBottom: '2px solid var(--accent-gold)', 
            display: 'inline-block', 
            paddingBottom: '5px' 
          }}>EXPLORE</h4>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.5', margin: 0 }}>
            <li>
              <button 
                onClick={() => handleNavClick('home')} 
                style={{ background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', font: 'inherit' }}
                className="hover-gold-text"
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('cars')} 
                style={{ background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', font: 'inherit' }}
                className="hover-gold-text"
              >
                View Inventory
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('services')} 
                style={{ background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', font: 'inherit' }}
                className="hover-gold-text"
              >
                Our Services
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('about')} 
                style={{ background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', font: 'inherit' }}
                className="hover-gold-text"
              >
                About Us
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('contact')} 
                style={{ background: 'none', border: 'none', color: '#bbb', cursor: 'pointer', font: 'inherit' }}
                className="hover-gold-text"
              >
                Book a Test Drive
              </button>
            </li>
          </ul>
        </div>

        {/* Business Hours */}
        <div>
          <h4 style={{ 
            color: '#fff', 
            marginBottom: '25px', 
            fontSize: '1.1rem', 
            borderBottom: '2px solid var(--accent-gold)', 
            display: 'inline-block', 
            paddingBottom: '5px' 
          }}>BUSINESS HOURS</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
            <p style={{ margin: 0 }}>Mon - Fri: <span style={{ color: '#fff', float: 'right' }}>9:00 AM - 6:00 PM</span></p>
            <p style={{ margin: 0 }}>Saturday: <span style={{ color: '#fff', float: 'right' }}>10:00 AM - 4:00 PM</span></p>
            <p style={{ margin: 0 }}>Sunday: <span style={{ color: 'var(--accent-gold)', float: 'right', fontWeight: 'bold' }}>Closed</span></p>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={{ 
            color: '#fff', 
            marginBottom: '25px', 
            fontSize: '1.1rem', 
            borderBottom: '2px solid var(--accent-gold)', 
            display: 'inline-block', 
            paddingBottom: '5px' 
          }}>NEWSLETTER</h4>
          <p style={{ marginBottom: '15px', color: 'var(--text-secondary)' }}>Subscribe to receive alerts on new luxury stock arrivals.</p>
          {subscribed ? (
            <div style={{
              padding: '12px',
              backgroundColor: 'rgba(255, 180, 0, 0.1)',
              border: '1px dashed var(--accent-gold)',
              borderRadius: '4px',
              color: 'var(--accent-gold)',
              fontWeight: 'bold',
              textAlign: 'center',
              animation: 'fadeIn 0.3s ease'
            }}>
              ✓ Subscribed Successfully!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '6px' }}>
              <input 
                type="email" 
                placeholder="Your Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  padding: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px',
                  backgroundColor: '#161616',
                  color: 'white',
                  width: '100%',
                  outline: 'none',
                  fontSize: '0.9rem',
                }}
                className="footer-input"
              />
              <button 
                type="submit" 
                style={{
                  background: 'var(--accent-gold)',
                  color: '#111',
                  border: 'none',
                  padding: '0 20px',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'background-color 0.2s'
                }}
                className="newsletter-btn"
              >
                GO
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer Bottom Info */}
      <div style={{ 
        borderTop: '1px solid rgba(255,255,255,0.05)', 
        paddingTop: '35px', 
        textAlign: 'center' 
      }}>
        <div style={{ 
          marginBottom: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '20px 40px',
          color: 'var(--text-secondary)'
        }} className="contact-details-row">
          <span>📍 123 Car Street, Automall City</span>
          <span>📞 +1 234 567 890</span>
          <span>📧 info@acubecars.com</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          &copy; {new Date().getFullYear()} A CUBE CARS. All Rights Reserved. | Designed for Luxury & Performance.
        </p>
      </div>

      <style>{`
        .footer-input:focus {
          border-color: var(--accent-gold) !important;
        }
        .newsletter-btn:hover {
          background-color: var(--accent-gold-hover) !important;
        }
      `}</style>
    </footer>
  );
}
