import React, { useState } from 'react';
import { Promotion } from 'types/casino';
import './PromotionsSection.css';

interface PromotionsSectionProps {
  promotions: Promotion[];
}

const PromotionsSection: React.FC<PromotionsSectionProps> = ({ promotions }) => {
  const [expandedPromo, setExpandedPromo] = useState<string | null>(null);

  const togglePromotion = (promoId: string) => {
    setExpandedPromo(expandedPromo === promoId ? null : promoId);
  };

  return (
    <div className="promotions-section">
      <div className="promotions-list">
        {promotions.map(promo => (
          <div key={promo.id} className="promotion-card">
            <img 
              src={promo.imageUrl} 
              alt={promo.title}
              className="promotion-image"
            />
            <div className="promotion-content">
              <h3 className="promotion-title">{promo.title}</h3>
              <p className="promotion-snippet">{promo.snippet}</p>
              
              <button 
                className="read-more-btn"
                onClick={() => togglePromotion(promo.id)}
              >
                {expandedPromo === promo.id ? 'Read Less' : 'Read More'}
              </button>
              
              {expandedPromo === promo.id && (
                <div className="promotion-full-terms">
                  <h4>Full Terms & Conditions:</h4>
                  <p>{promo.fullTerms}</p>
                  <p className="expiry-date">
                    <strong>Expires:</strong> {new Date(promo.expiryDate).toLocaleDateString('en-GB')}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromotionsSection;