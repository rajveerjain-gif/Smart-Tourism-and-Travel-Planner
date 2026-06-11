import React, { useState } from 'react';
import { TravelProvider, useTravel } from './context/TravelContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HomePortal } from './pages/HomePortal';
import { CatalogGrid } from './pages/CatalogGrid';
import { ItineraryConsole } from './pages/ItineraryConsole';
import { AdminDashboard } from './pages/AdminDashboard';

function AppLayoutContainer() {
  const [currentView, setCurrentView] = useState('home');
  const { isDarkMode } = useTravel();

  const handleRouteCompilation = () => {
    switch (currentView) {
      case 'home': return <HomePortal setView={setCurrentView} />;
      case 'catalog': return <CatalogGrid />;
      case 'itinerary': return <ItineraryConsole />;
      case 'admin': return <AdminDashboard />;
      default: return <HomePortal setView={setCurrentView} />;
    }
  };

  return (
    <div style={{
      backgroundColor: isDarkMode ? '#1a202c' : '#f7fafc',
      color: isDarkMode ? '#f7fafc' : '#2d3748',
      minHeight: '100vh',
      transition: 'all 0.2s ease',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        {handleRouteCompilation()}
      </main>

      <footer style={{
        textAlign: 'center', padding: '20px', fontSize: '13px', color: '#a0aec0',
        backgroundColor: isDarkMode ? '#111827' : '#2d3748', marginTop: '50px',
        borderTop: '4px solid #f6ad55'
      }}>
        © {new Date().getFullYear()} BharatYatra Logistics Engine. Encapsulated Group Framework Project Production.
      </footer>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <TravelProvider>
        <AppLayoutContainer />
      </TravelProvider>
    </ErrorBoundary>
  );
}

export default App; 