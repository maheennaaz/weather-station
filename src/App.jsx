import { useState } from 'react';
import { CloudRain, Compass, History, Map, Search, Waves } from 'lucide-react';
import CurrentWeather from './views/CurrentWeather';
import Forecast from './views/Forecast';
import Historical from './views/Historical';
import Marine from './views/Marine';

function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [searchQuery, setSearchQuery] = useState('');
  const [committedLocation, setCommittedLocation] = useState('London');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCommittedLocation(searchQuery);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'current':
        return <CurrentWeather location={committedLocation} />;
      case 'forecast':
        return <Forecast location={committedLocation} />;
      case 'historical':
        return <Historical location={committedLocation} />;
      case 'marine':
        return <Marine location={committedLocation} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', padding: '0 8px' }}>
          <div style={{ background: 'linear-gradient(135deg, #38bdf8 0%, #3b82f6 100%)', padding: '10px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(56, 189, 248, 0.4)' }}>
            <CloudRain size={24} color="#0f172a" strokeWidth={2.5} />
          </div>
          <h1 style={{ fontSize: '1.5rem', margin: 0, fontWeight: 700 }} className="text-gradient">Atmos.</h1>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            className={`glass-button ${activeTab === 'current' ? 'active' : ''}`}
            onClick={() => setActiveTab('current')}
            style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'current' ? 'rgba(255,255,255,0.08)' : 'transparent', textAlign: 'left' }}
          >
            <Compass size={18} /> Current Weather
          </button>
          <button
            className={`glass-button ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
            style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'forecast' ? 'rgba(255,255,255,0.08)' : 'transparent', textAlign: 'left' }}
          >
            <Map size={18} /> Forecast
          </button>
          <button
            className={`glass-button ${activeTab === 'historical' ? 'active' : ''}`}
            onClick={() => setActiveTab('historical')}
            style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'historical' ? 'rgba(255,255,255,0.08)' : 'transparent', textAlign: 'left' }}
          >
            <History size={18} /> Historical
          </button>
          <button
            className={`glass-button ${activeTab === 'marine' ? 'active' : ''}`}
            onClick={() => setActiveTab('marine')}
            style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'marine' ? 'rgba(255,255,255,0.08)' : 'transparent', textAlign: 'left' }}
          >
            <Waves size={18} /> Marine
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top bar with Search */}
        <header className="top-nav glass-panel" style={{ padding: '16px 24px', borderRadius: '20px' }}>
          <form className="glass-input-wrapper" style={{ maxWidth: '480px', margin: 0 }} onSubmit={handleSearch}>
            <Search className="glass-input-icon" size={18} />
            <input
              type="text"
              className="glass-input"
              placeholder="Search for a city, e.g. London, Tokyo, New York..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" style={{ display: 'none' }}>Search</button>
          </form>
          <button className="glass-button primary" onClick={handleSearch}>
            Search
          </button>
        </header>

        {/* Dashboard Content Container */}
        <div className="glass-panel" style={{ flexGrow: 1, padding: '32px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
