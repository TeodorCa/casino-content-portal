import React from 'react';
import { ActiveSection } from 'types/casino';
import './Navigation.css';

interface NavigationProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, onSectionChange }) => {
  return (
    <nav className="navigation">
      <button 
        className={`nav-button ${activeSection === 'games' ? 'active' : ''}`}
        onClick={() => onSectionChange('games')}
      >
        Casino Games
      </button>

      <button 
        className={`nav-button ${activeSection === 'promotions' ? 'active' : ''}`}
        onClick={() => onSectionChange('promotions')}
      >
        Promotions
      </button>
      
      <button 
        className={`nav-button ${activeSection === 'news' ? 'active' : ''}`}
        onClick={() => onSectionChange('news')}
      >
        News
      </button>
    </nav>
  );
};

export default Navigation;