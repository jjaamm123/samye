import React from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CurrencyContext } from '../context/CurrencyContext';
import PriceDisplay from './PriceDisplay';

function AdventureCard({ adventure }) {
  const { formatPrice } = useContext(CurrencyContext);

  const imageUrl = adventure.cardImage || adventure.featuredImage || '';

  const intensityColor = {
    Easy: '#2ecc71',
    Moderate: '#f39c12',
    Hard: '#e63946',
    Challenging: '#c0392b',
    Intense: '#c0392b',
    Extreme: '#9b1c1c'
  }[adventure.intensity] || '#9c826b';

  const renderPrice = () => {
    if (adventure.price && typeof adventure.price === 'object') {
      return <PriceDisplay price={adventure.price} size="sm" />;
    }
    if (adventure.priceDisplayType === 'POR') return 'Price on Request';
    if (adventure.priceDisplayType === 'Starting From') return `Starting from ${formatPrice(adventure.price)}`;
    return formatPrice(adventure.price);
  };

  return (
    <Link to={`/adventure/${adventure._id}`} className="relative block w-full h-[400px] sm:h-[450px] rounded-2xl overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-500">
      
      {/* Base Image */}
      <img src={imageUrl} alt={adventure.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 z-0" loading="lazy" />

      {/* Base State (Always readable on touch/mobile; fades out when hover details appear) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-black/35 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300 group-hover:opacity-0">
        <p className="text-[#eeddaa] text-xs uppercase tracking-[0.15em] mb-1 font-semibold">{adventure.sportType || adventure.location || 'Adventure'}</p>
        <h3 className="text-white font-serif text-2xl leading-snug drop-shadow-md">{adventure.title}</h3>
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mt-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-gray-200 text-xs font-medium whitespace-nowrap">{adventure.duration}</span>
            {adventure.intensity && (
              <span style={{ backgroundColor: intensityColor }} className="text-white px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide shrink-0">
                {adventure.intensity}
              </span>
            )}
          </div>
          <span className="text-white text-sm font-bold whitespace-nowrap">{renderPrice()}</span>
        </div>
      </div>

      {/* Hover Overlay State (Reveals full summary & action) */}
      <div className="absolute inset-0 z-20 bg-black/85 p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        
        <p className="text-[#eeddaa] text-xs uppercase tracking-[0.15em] mb-2 font-semibold">{adventure.sportType || adventure.location || 'Adventure'}</p>
        <h3 className="text-white font-serif text-2xl mb-3">{adventure.title}</h3>
        <p className="text-gray-300 text-sm line-clamp-3 mb-6 font-light leading-relaxed">{adventure.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span style={{ backgroundColor: intensityColor }} className="text-white px-3 py-1 rounded-md text-xs font-bold tracking-wide">
              {adventure.intensity}
            </span>
            <span className="text-white font-bold">
              {renderPrice()}
            </span>
          </div>
          
          <span className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:text-[#eeddaa] transition-colors">
            View Details 
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>

      </div>

    </Link>
  );
}

export default AdventureCard;
