import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Cars from './components/Cars';
import Services from './components/Services';
import Contact from './components/Contact';
import CarModal from './components/CarModal';

function App() {
  const [page, setPage] = useState('home');
  const [selectedCar, setSelectedCar] = useState(null);

  // Render current tab/page
  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home setPage={setPage} />;
      case 'about':
        return <About setPage={setPage} />;
      case 'cars':
        return <Cars onViewCar={(car) => setSelectedCar(car)} />;
      case 'services':
        return <Services setPage={setPage} />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <Navbar currentPage={page} setPage={setPage} />

      {/* Main Page Area */}
      <main style={{ 
        flexGrow: 1, 
        minHeight: '80vh',
        boxSizing: 'border-box'
      }}>
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer setPage={setPage} />

      {/* Interactive Car Detail Modal */}
      {selectedCar && (
        <CarModal 
          car={selectedCar} 
          onClose={() => setSelectedCar(null)} 
        />
      )}
    </>
  );
}

export default App;
