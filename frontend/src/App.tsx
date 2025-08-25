import React, { useState, useEffect } from 'react';
import { CasinoContent, ActiveSection } from 'types/casino';
import { fetchCasinoContent } from 'services/api';
import Navigation from 'components/Navigation';
import GamesSection from 'components/GamesSection';
import PromotionsSection from 'components/PromotionsSection';
import NewsSection from 'components/NewsSection';
import './App.css';

function App() {
  const [content, setContent] = useState<CasinoContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<ActiveSection>('games');

  useEffect(() => {
    const loadContent = async () => {
      try {
        console.log('Loading casino data...');
        
        const data = await fetchCasinoContent();
        setContent(data);
      } catch (err) {
        setError('Failed to load content. Please try refreshing the page.');
        console.error('Error loading content:', err);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="app">
        <div className="error">No content available</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Casino Portal</h1>

        <Navigation 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
      </header>
      
      <main className="app-main">
        {activeSection === 'games' && (
          <GamesSection games={content.casinoGames} />
        )}

        {activeSection === 'promotions' && (
          <PromotionsSection promotions={content.promotions} />
        )}
        
        {activeSection === 'news' && (
          <NewsSection news={content.casinoNews} />
        )}
      </main>
    </div>
  );
}

export default App;
