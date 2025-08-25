import React, { useState } from 'react';
import { CasinoNews } from 'types/casino';
import './NewsSection.css';

interface NewsSectionProps {
  news: CasinoNews[];
}

const NewsSection: React.FC<NewsSectionProps> = ({ news }) => {
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null);

  const toggleArticle = (articleId: string) => {
    setExpandedArticle(expandedArticle === articleId ? null : articleId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="news-section">
      <div className="news-list">
        {news.map(article => (
          <div key={article.id} className="news-card">
            <div className="news-header">
              <h3 className="news-title">{article.title}</h3>
              <span className="news-date">{formatDate(article.date)}</span>
            </div>      
            <button 
              className="read-article-btn"
              onClick={() => toggleArticle(article.id)}
            >
              {expandedArticle === article.id ? 'Hide Article' : 'Read Article'}
            </button>
            
            {expandedArticle === article.id && (
              <div className="news-full-content">
                {/* <div className="content-separator"></div> */}
                <p>{article.fullContent}</p>
                <div className="news-tags">
                  {article.tags.map(tag => (
                    <span key={tag} className="news-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;