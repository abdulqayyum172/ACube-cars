import { useState } from 'react';
import { carsData } from '../data/cars';

export default function Cars({ onViewCar }) {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const brands = ['All', 'Nissan', 'Toyota', 'Ford'];

  // Filter cars based on search and brand selection
  const filteredCars = carsData.filter((car) => {
    const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  return (
    <div className="fade-in-section" style={{ width: '100%' }}>
      {/* Page Header */}
      <header style={{
        padding: '160px 5% 60px',
        background: '#121212',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)',
        position: 'relative'
      }}>
        <h1 style={{ fontSize: '3rem', margin: 0, color: 'white', fontWeight: '900' }}>OUR INVENTORY</h1>
        <p style={{ color: 'var(--accent-gold)', letterSpacing: '2px', marginTop: '10px', fontSize: '1rem', fontWeight: 'bold' }}>
          FIND YOUR PERFECT MATCH
        </p>
      </header>

      {/* Filter and Search Bar Section */}
      <section style={{
        padding: '40px 8% 20px',
        background: '#0a0a0a',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Brand Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              style={{
                padding: '10px 24px',
                borderRadius: '4px',
                border: '1px solid',
                borderColor: selectedBrand === brand ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                backgroundColor: selectedBrand === brand ? 'var(--accent-gold)' : 'rgba(255,255,255,0.02)',
                color: selectedBrand === brand ? '#111' : '#fff',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                letterSpacing: '0.5px'
              }}
              className="brand-tab-btn"
            >
              {brand.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Live Search Input */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '350px' }}>
          <input
            type="text"
            placeholder="Search inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '12px 16px 12px 40px',
              backgroundColor: '#141414',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '4px',
              color: '#fff',
              outline: 'none',
              width: '100%',
              fontSize: '0.9rem',
              transition: 'border-color 0.2s'
            }}
            className="search-input"
          />
          <span style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#555',
            fontSize: '1.1rem'
          }}>🔍</span>
        </div>
      </section>

      {/* Brand Logos/Banners for Showroom Feel (Show when 'All' is selected and no search query) */}
      {selectedBrand === 'All' && !searchQuery && (
        <section style={{ padding: '20px 8% 0', background: '#0a0a0a', maxWidth: '1200px', margin: '0 auto' }}>
          {['Nissan', 'Toyota', 'Ford'].map((brandName) => {
            const logoMap = {
              Nissan: '/cars logo5.jpg',
              Toyota: '/cars logo.jpg',
              Ford: '/cars logo2.jpg'
            };
            const sloganMap = {
              Nissan: 'INNOVATION THAT EXCITES',
              Toyota: 'ALWAYS A BETTER WAY',
              Ford: 'GO FURTHER'
            };
            return (
              <div 
                key={brandName} 
                onClick={() => setSelectedBrand(brandName)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '15px 25px',
                  background: 'linear-gradient(90deg, rgba(255,255,255,0.02) 0%, transparent 100%)',
                  borderRadius: '6px',
                  borderLeft: '4px solid var(--accent-gold)',
                  marginBottom: '20px',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                className="showroom-banner"
              >
                <img src={logoMap[brandName]} alt={brandName} style={{ height: '40px', objectFit: 'contain' }} />
                <div>
                  <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: 0 }}>{brandName.toUpperCase()} SHOWROOM</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: '1px', margin: '3px 0 0' }}>{sloganMap[brandName]}</p>
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Grid Display */}
      <section style={{ padding: '40px 8% 100px', background: '#0a0a0a', minHeight: '400px' }}>
        {filteredCars.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '80px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🔍</div>
            <h3>No Vehicles Found</h3>
            <p style={{ marginTop: '10px' }}>We couldn't find any vehicles matching your search criteria. Try a different term or filter.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '30px',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {filteredCars.map((car) => (
              <div
                key={car.id}
                className="glass-card car-card"
                style={{
                  borderRadius: '10px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  background: 'var(--bg-secondary)',
                  position: 'relative'
                }}
              >
                {/* Brand Badge */}
                <span style={{
                  position: 'absolute',
                  top: '15px',
                  left: '15px',
                  background: 'rgba(0, 0, 0, 0.75)',
                  backdropFilter: 'blur(5px)',
                  color: 'var(--accent-gold)',
                  padding: '4px 12px',
                  borderRadius: '30px',
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  zIndex: 2,
                  border: '1px solid rgba(255, 180, 0, 0.3)'
                }}>
                  {car.brand.toUpperCase()}
                </span>

                {/* Car Image Container */}
                <div style={{ overflow: 'hidden', height: '200px', width: '100%', position: 'relative' }}>
                  <img
                    src={car.image}
                    alt={car.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    className="car-img"
                  />
                </div>

                {/* Card Body */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '15px' }}>
                  <div>
                    <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0 0 5px' }}>{car.name}</h3>
                    <p style={{ 
                      color: car.price.includes('$') ? 'var(--accent-gold)' : 'var(--text-secondary)', 
                      fontSize: '1.15rem', 
                      fontWeight: '800', 
                      margin: 0 
                    }}>
                      {car.price}
                    </p>
                  </div>
                  
                  <p style={{ 
                    color: 'var(--text-secondary)', 
                    fontSize: '0.85rem', 
                    lineHeight: '1.6', 
                    margin: 0,
                    flexGrow: 1
                  }}>
                    {car.description}
                  </p>

                  <button
                    onClick={() => onViewCar(car)}
                    style={{
                      background: car.isSpecial ? 'var(--accent-gold)' : '#1c1c1c',
                      color: car.isSpecial ? '#111' : '#fff',
                      border: car.isSpecial ? 'none' : '1px solid rgba(255,255,255,0.08)',
                      padding: '12px',
                      width: '100%',
                      fontWeight: '700',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      borderRadius: '4px',
                      transition: 'all 0.2s ease',
                      marginTop: '10px'
                    }}
                    className="view-car-btn"
                  >
                    {car.isSpecial ? 'SPECIAL ORDER' : car.isCollection ? 'SEE MORE' : 'VIEW DETAILS'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <style>{`
        .search-input:focus {
          border-color: var(--accent-gold) !important;
        }
        .car-card:hover .car-img {
          transform: scale(1.08);
        }
        .brand-tab-btn:hover {
          border-color: var(--accent-gold) !important;
          color: var(--accent-gold) !important;
        }
        .view-car-btn:hover {
          background-color: var(--accent-gold) !important;
          color: #111 !important;
          border-color: var(--accent-gold) !important;
          box-shadow: 0 4px 12px rgba(255, 180, 0, 0.15);
        }
        .showroom-banner:hover {
          background: rgba(255, 180, 0, 0.04) !important;
        }
      `}</style>
    </div>
  );
}
