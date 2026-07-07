import { useEffect, useState } from 'react';

export default function Home({ setPage }) {
  const [animateHero, setAnimateHero] = useState(false);

  useEffect(() => {
    // Trigger hero entrance transition on load
    const timer = setTimeout(() => setAnimateHero(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const brands = [
    { name: 'Toyota', logo: '/cars logo.jpg' },
    { name: 'Ford', logo: '/cars logo2.jpg' },
    { name: 'Mazda', logo: '/cars logo3.jpg' },
    { name: 'BMW', logo: '/cars logo4.jpg' },
    { name: 'Nissan', logo: '/cars logo5.jpg' },
    { name: 'Audi', logo: '/cars logo6.jpg' }
  ];

  return (
    <div className="fade-in-section" style={{ width: '100%' }}>
      {/* Hero Header */}
      <header style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        background: 'radial-gradient(circle at center, #252525 0%, #0a0a0a 100%)',
        color: 'white',
        padding: '0 20px',
        position: 'relative',
        boxSizing: 'border-box'
      }}>
        {/* Glow effect */}
        <div style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 180, 0, 0.05)',
          filter: 'blur(80px)',
          top: '30%',
          zIndex: 0
        }} />

        <img 
          src="/logo.png" 
          alt="A Cube Cars Logo" 
          style={{ 
            width: '160px', 
            marginBottom: '25px', 
            opacity: animateHero ? 1 : 0, 
            transform: animateHero ? 'scale(1)' : 'scale(0.8)', 
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            zIndex: 1
          }} 
        />
        <h1 style={{ 
          fontSize: '4.5rem', 
          margin: 0, 
          color: 'var(--accent-gold)', 
          opacity: animateHero ? 1 : 0, 
          transform: animateHero ? 'translateY(0)' : 'translateY(30px)', 
          transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          letterSpacing: '3px',
          lineHeight: '1.1',
          zIndex: 1,
          fontFamily: 'var(--font-heading)'
        }}>A CUBE CARS</h1>
        
        <p style={{ 
          fontSize: '1.4rem', 
          marginTop: '20px', 
          opacity: animateHero ? 0.9 : 0, 
          transform: animateHero ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
          color: '#ffffff',
          fontWeight: '300',
          letterSpacing: '1px',
          maxWidth: '600px',
          lineHeight: '1.6',
          zIndex: 1
        }}>
          Defining the geometry of luxury and performance.
        </p>

        <div style={{
          marginTop: '35px',
          opacity: animateHero ? 1 : 0,
          transform: animateHero ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.6s',
          display: 'flex',
          gap: '15px',
          zIndex: 1
        }}>
          <button onClick={() => setPage('cars')} className="btn-primary">EXPLORE INVENTORY</button>
          <button onClick={() => setPage('contact')} className="btn-secondary">BOOK A TEST DRIVE</button>
        </div>
      </header>

      {/* Featured Brands */}
      <section style={{
        padding: '100px 5%',
        background: '#0d0d0d',
        textAlign: 'center',
        borderBottom: '1px solid rgba(255, 255, 255, 0.03)'
      }}>
        <h2 style={{ 
          fontSize: '2.2rem', 
          marginBottom: '50px', 
          letterSpacing: '2px', 
          color: '#ffffff',
          fontWeight: '800',
          textTransform: 'uppercase'
        }}>Featured Brands</h2>
        
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '40px 60px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {brands.map((brand, i) => (
            <div 
              key={brand.name} 
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
                borderRadius: '8px',
                padding: '20px 40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '180px',
                height: '100px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                animation: `fadeIn 0.6s ease forwards ${i * 0.1}s`,
                opacity: 0,
              }}
              onClick={() => setPage('cars')}
              className="brand-card"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                style={{ 
                  maxHeight: brand.name === 'Audi' ? '28px' : '45px', 
                  maxWidth: '100%',
                  objectFit: 'contain',
                  filter: 'grayscale(30%) brightness(95%)',
                  transition: 'all 0.3s ease'
                }} 
                className="brand-logo-img"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Services Summary */}
      <section style={{
        padding: '100px 8%',
        textAlign: 'center',
        background: '#121212',
      }}>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '15px', color: '#fff', fontWeight: '800' }}>OUR PREMIUM SERVICES</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '60px', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 60px' }}>
          We provide a comprehensive ownership experience that extends far beyond the sales floor.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '35px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div className="glass-card" style={{ padding: '40px 30px', textAlign: 'left', borderTop: '3px solid var(--accent-gold)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '20px' }}>🚗</div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#fff' }}>Exclusive Inventory</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
              Hand-picked luxury, sport, and reliable daily vehicles, thoroughly inspected for premium quality.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '40px 30px', textAlign: 'left', borderTop: '3px solid var(--accent-gold)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '20px' }}>💳</div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#fff' }}>Bespoke Financing</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
              Highly tailored financial planning options, competitive interest rates, and flexible approval policies.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '40px 30px', textAlign: 'left', borderTop: '3px solid var(--accent-gold)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '20px' }}>🛠️</div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#fff' }}>Certified Servicing</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
              Complete vehicle care by factory-trained technicians, using original parts to guarantee performance.
            </p>
          </div>
        </div>

        <button 
          onClick={() => setPage('services')} 
          style={{ marginTop: '50px' }}
          className="btn-secondary"
        >
          VIEW ALL SERVICES
        </button>
      </section>

      {/* Promotional CTA */}
      <section style={{
        padding: '100px 8%',
        background: 'linear-gradient(135deg, #1e1e1e 0%, #0d0d0d 100%)',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.03)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '20px', fontWeight: '800' }}>EXPERIENCE TRUE EXCELLENCE</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '40px' }}>
            At A Cube Cars, our team values long-term client relations above all. Visit our modern showroom or schedule a private showing to test drive the vehicle of your dreams.
          </p>
          <button onClick={() => setPage('cars')} className="btn-primary">BROWSE CARS</button>
        </div>
      </section>

      <style>{`
        .brand-card:hover {
          border-color: var(--accent-gold) !important;
          background: rgba(255, 180, 0, 0.03) !important;
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.4);
        }
        .brand-card:hover .brand-logo-img {
          filter: grayscale(0%) brightness(100%) !important;
        }
      `}</style>
    </div>
  );
}
