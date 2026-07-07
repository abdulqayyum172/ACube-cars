export default function Services({ setPage }) {
  const servicesList = [
    {
      icon: '🚗',
      title: 'Premium Sales',
      desc: 'A curated selection of Nissan, Toyota, and Ford vehicles verified through rigorous 150-point structural and mechanical inspections.'
    },
    {
      icon: '🛡️',
      title: 'Extended Warranty',
      desc: 'Comprehensive multi-tier warranty packages covering major mechanical, hybrid, and electrical components for up to 3 years.'
    },
    {
      icon: '🔍',
      title: 'Bespoke Sourcing',
      desc: 'Track down your exact desired model, year, trim, and color through our exclusive national and international automotive network.'
    },
    {
      icon: '💳',
      title: 'Smart Financing',
      desc: 'Low-interest rates and flexible repayment schedules tailored to personal, corporate, or fleet budgets. Pre-approvals within 24 hours.'
    },
    {
      icon: '✨',
      title: 'Pro Detailing',
      desc: 'State-of-the-art paint protection film (PPF), multi-layer ceramic coatings, machine polish correction, and complete interior disinfection.'
    },
    {
      icon: '🔄',
      title: 'Trade-In Program',
      desc: 'Honest market valuations for your current vehicle. Apply your trade-in credit directly toward any premium car in our inventory.'
    },
    {
      icon: '🛠️',
      title: 'Expert Maintenance',
      desc: 'Regular scheduled inspections, software diagnostic sweeps, and specialized engine servicing performed by certified mechanics.'
    },
    {
      icon: '📋',
      title: 'Insurance Assistance',
      desc: 'Our direct partnerships with leading underwriters guarantee quick quote comparisons and comprehensive policy coverage setup.'
    },
    {
      icon: '🏢',
      title: 'Fleet Solutions',
      desc: 'Corporate supply, operational leasing contracts, and integrated vehicle management programs for organizations of all sizes.'
    }
  ];

  return (
    <div className="fade-in-section" style={{ width: '100%' }}>
      {/* Page Header */}
      <header style={{
        padding: '160px 5% 60px',
        background: '#121212',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <h1 style={{ fontSize: '3rem', margin: 0, color: 'white', fontWeight: '900' }}>OUR SERVICES</h1>
        <p style={{ color: 'var(--accent-gold)', letterSpacing: '2px', marginTop: '10px', fontSize: '1rem', fontWeight: 'bold' }}>
          BEYOND THE SALE
        </p>
      </header>

      {/* Services Grid Section */}
      <section style={{ padding: '80px 8% 100px', background: '#0a0a0a' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto'
        }} className="services-grid">
          {servicesList.map((srv, index) => (
            <div
              key={srv.title}
              className="glass-card service-card"
              style={{
                padding: '40px 30px',
                textAlign: 'center',
                borderRadius: '8px',
                borderBottom: '4px solid var(--accent-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{srv.icon}</div>
              <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{srv.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.92rem', margin: 0 }}>
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        backgroundColor: 'var(--accent-gold)',
        padding: '60px 8%',
        textAlign: 'center',
        color: '#111'
      }} className="cta-section">
        <h2 style={{ fontSize: '2.2rem', margin: 0, fontWeight: '800' }}>READY TO GET STARTED?</h2>
        <p style={{ margin: '15px 0 30px', fontWeight: '800', fontSize: '1.1rem' }}>
          Contact our specialized sales team today for a custom service quote or vehicle inquiry.
        </p>
        <button 
          onClick={() => setPage('contact')} 
          className="btn-primary"
          style={{
            backgroundColor: '#111',
            color: 'white',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}
        >
          GET A QUOTE
        </button>
      </section>

      <style>{`
        .service-card:hover {
          transform: translateY(-8px);
          background: rgba(255, 255, 255, 0.02) !important;
        }
      `}</style>
    </div>
  );
}
