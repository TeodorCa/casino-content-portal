import React, { useState, useMemo } from 'react';
import { CasinoGame } from 'types/casino';
import './GamesSection.css';

interface GamesSectionProps {
  games: CasinoGame[];
}

const GamesSection: React.FC<GamesSectionProps> = ({ games }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = useMemo(() => {
    const allCategories = games.flatMap(game => game.categories);
    return Array.from(new Set(allCategories));
  }, [games]);

  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || game.categories.includes(selectedCategory);
      return matchesSearch && matchesCategory;
    });
  }, [games, searchTerm, selectedCategory]);

  return (
    <div className="games-section">
      <div className="games-filters">
        <input
          type="text"
          placeholder="Search games..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-select"
        >
          <option value="all">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="games-grid">
        {filteredGames.map(game => (
          <div key={game.id} className="game-card">
            <img 
              src={game.imageUrl} 
              alt={game.title}
              className="game-image"
            />
            <div className="game-info">
              <h3 className="game-title">{game.title}</h3>
              <p className="game-provider">{game.provider}</p>
              {game.isNew && <span className="game-badge new">New</span>}
              {game.isPopular && <span className="game-badge popular">Popular</span>}
            </div>
          </div>
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="no-results">
          No games found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default GamesSection;