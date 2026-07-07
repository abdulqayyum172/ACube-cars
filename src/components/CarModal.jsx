import { useState, useEffect } from 'react';

export default function CarModal({ car, onClose }) {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!car) return null;

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setInquirySuccess(true);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryEmail('');
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(5, 5, 5, 0.85)',
      backdropFilter: 'blur(15px)',
      WebkitBackdropFilter: 'blur(15px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '20px',
      boxSizing: 'border-box',
    }} onClick={onClose}>
      
      {/* Modal Card Content */}
      <div 
        style={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh',
          backgroundColor: '#121212',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px',
          boxShadow: '0 25px 50px rgba(0,0,0,0.6), 0 0 20px rgba(255, 180, 0, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflowY: 'auto',
          animation: 'modalSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: '#fff',
            fontSize: '1.2rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            transition: 'all 0.2s'
          }}
          className="modal-close-btn"
        >
          ✕
        </button>

        {/* Two-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        }} className="modal-grid">
          
          {/* Left Column (Visuals and General Info) */}
          <div style={{
            padding: '40px',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }} className="modal-left-col">
            
            <div style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', height: '260px' }}>
              <img 
                src={car.image} 
                alt={car.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              <span style={{
                position: 'absolute',
                top: '15px',
                left: '15px',
                background: 'var(--accent-gold)',
                color: '#111',
                padding: '4px 14px',
                borderRadius: '30px',
                fontSize: '0.75rem',
                fontWeight: '900',
              }}>
                {car.brand.toUpperCase()}
              </span>
            </div>

            <div>
              <h2 style={{ fontSize: '2rem', color: '#fff', margin: '0 0 5px' }}>{car.name}</h2>
              <p style={{ color: 'var(--accent-gold)', fontSize: '1.4rem', fontWeight: '800', margin: 0 }}>
                {car.price}
              </p>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.7', margin: 0 }}>
              {car.description}
            </p>
          </div>

          {/* Right Column (Specs & Interactive Form) */}
          <div style={{
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}>
            {/* Specs Sheet */}
            <div>
              <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                TECHNICAL SPECIFICATIONS
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {Object.entries(car.specs).map(([key, val]) => (
                  <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.02)', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span style={{ color: '#fff', fontWeight: '600', textAlign: 'right', maxWidth: '65%' }}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inquire Form */}
            <div style={{
              backgroundColor: '#161616',
              padding: '24px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.03)'
            }}>
              {inquirySuccess ? (
                <div style={{
                  textAlign: 'center',
                  padding: '10px 0',
                  animation: 'fadeIn 0.3s ease'
                }}>
                  <div style={{ fontSize: '2rem', color: 'var(--accent-gold)', marginBottom: '10px' }}>✓</div>
                  <h4 style={{ color: '#fff', fontSize: '1.1rem', margin: '0 0 5px' }}>Inquiry Submitted!</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: '1.4', margin: 0 }}>
                    Our sales team will contact you shortly to schedule a test drive and discuss financing.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', margin: '0 0 5px' }}>Book a Test Drive / Inquire</h4>
                  
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    required
                    style={{
                      padding: '10px 12px',
                      fontSize: '0.85rem',
                      backgroundColor: '#202020',
                    }}
                    className="custom-input"
                  />
                  
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    required
                    style={{
                      padding: '10px 12px',
                      fontSize: '0.85rem',
                      backgroundColor: '#202020',
                    }}
                    className="custom-input"
                  />

                  <input 
                    type="tel" 
                    placeholder="Phone (Optional)" 
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    style={{
                      padding: '10px 12px',
                      fontSize: '0.85rem',
                      backgroundColor: '#202020',
                    }}
                    className="custom-input"
                  />

                  <button 
                    type="submit" 
                    disabled={submitting}
                    style={{
                      padding: '12px',
                      fontSize: '0.85rem',
                      marginTop: '5px'
                    }}
                    className="btn-primary"
                  >
                    {submitting ? 'SENDING REQUEST...' : 'SUBMIT REQUEST'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalSlideUp {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .modal-close-btn:hover {
          background-color: var(--accent-gold) !important;
          color: #111 !important;
          border-color: var(--accent-gold) !important;
        }
        @media (max-width: 768px) {
          .modal-left-col {
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.05) !important;
            padding: 30px 24px !important;
          }
          .modal-grid {
            grid-template-columns: 1fr !important;
          }
          .modal-grid > div {
            padding: 24px !important;
          }
        }
      `}</style>
    </div>
  );
}
