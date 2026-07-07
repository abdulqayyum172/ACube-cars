import { useEffect, useState } from 'react';

export default function About({ setPage }) {
  const [animateHeader, setAnimateHeader] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateHeader(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const coreValues = [
    {
      title: 'Quality Assurance',
      desc: 'Every vehicle in our collection undergoes a meticulous 150-point inspection covering mechanical, electrical, and cosmetic standards.'
    },
    {
      title: 'Customer First',
      desc: 'We prioritize transparency and honesty in every interaction, building long-term relationships that outlast a single sales transaction.'
    },
    {
      title: 'Expert Sourcing',
      desc: 'Our experienced network allows us to source exclusive trims, rare colors, and bespoke configurations that other dealerships cannot access.'
    }
  ];

  return (
    <div className="fade-in-section" style={{ width: '100%' }}>
      {/* Page Header */}
      <header style={{
        padding: '180px 5% 100px',
        background: 'linear-gradient(rgba(10,10,10,0.6), rgba(10,10,10,1)), url("/Ford SUVs.avif")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <h1 style={{
          fontSize: '3.8rem',
          margin: 0,
          color: '#fff',
          letterSpacing: '2px',
          opacity: animateHeader ? 1 : 0,
          transform: animateHeader ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
          fontFamily: 'var(--font-heading)'
        }}>DRIVEN BY EXCELLENCE</h1>
        <p style={{
          color: 'var(--accent-gold)',
          fontSize: '1.2rem',
          marginTop: '15px',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          opacity: animateHeader ? 1 : 0,
          transform: animateHeader ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          fontWeight: '700'
        }}>The Story of A CUBE CARS</p>
      </header>

      {/* Main Content */}
      <section style={{ padding: '80px 10%', background: '#0a0a0a' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '60px',
          alignItems: 'center',
          marginBottom: '80px'
        }} className="about-container">
          <div style={{ flex: '1', minWidth: '320px', textAlign: 'left' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '25px', color: '#fff', fontWeight: '800' }}>
              Your Premier Automotive Partner
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.8' }}>
              At <strong>A CUBE CARS</strong>, we don't just sell vehicles; we provide a gateway to a superior driving experience. Established with a philosophy of merging luxury, geometry, and performance, we curate our showroom to represent only the highest caliber of design and mechanics.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              Specializing in premium Nissan, Toyota, and Ford platforms, we take pride in offering a tailored boutique experience. Our specialists assist in tailoring every aspect of your purchase, from smart financing schemes to custom vehicle delivery.
            </p>
          </div>
          <div style={{ flex: '1', minWidth: '320px', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              position: 'relative',
              padding: '20px',
              backgroundColor: 'rgba(255,255,255,0.01)',
              borderRadius: '50%',
              border: '2px dashed rgba(255, 180, 0, 0.2)',
              animation: 'spinSlow 30s linear infinite'
            }}>
              <img 
                src="/logo.png" 
                alt="A Cube Cars Logo" 
                style={{ 
                  width: '100%', 
                  maxWidth: '300px',
                  filter: 'drop-shadow(0 0 25px rgba(255, 180, 0, 0.15))',
                  animation: 'counterSpinSlow 30s linear infinite' 
                }} 
              />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div style={{
          backgroundColor: '#111111',
          padding: '80px 5%',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
          marginBottom: '80px'
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '60px', fontSize: '2.2rem', color: '#fff', fontWeight: '800' }}>
            OUR CORE VALUES
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '35px'
          }}>
            {coreValues.map((val) => (
              <div 
                key={val.title}
                className="value-card glass-card"
                style={{
                  textAlign: 'center',
                  padding: '45px 30px',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px'
                }}
              >
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.4rem', fontWeight: '700' }}>{val.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '0.95rem', margin: 0 }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        backgroundColor: '#0d0d0d',
        borderTop: '1px solid var(--border-color)',
        padding: '80px 5%',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.4rem', marginBottom: '25px', color: '#fff', fontWeight: '800' }}>
          READY TO START YOUR JOURNEY?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
          Browse our complete high-performance catalog to find the exact engineering configuration that suits you.
        </p>
        <button 
          onClick={() => setPage('cars')} 
          className="btn-primary"
          style={{ padding: '15px 40px', fontSize: '1rem' }}
        >
          VIEW ALL CARS
        </button>
      </section>

      <style>{`
        @keyframes spinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes counterSpinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
        .value-card:hover {
          transform: translateY(-8px);
        }
      `}</style>
    </div>
  );
}
