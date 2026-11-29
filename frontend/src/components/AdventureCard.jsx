import { useContext } from 'react';
import { CurrencyContext } from '../context/currency-context';
import PriceDisplay from './PriceDisplay';
import CatalogCard from './CatalogCard';

function AdventureCard({ adventure, index }) {
  const { formatPrice } = useContext(CurrencyContext);
  const imageUrl = adventure.cardImage || adventure.featuredImage || '';

  // Build feature tags from available data
  const tags = [
    adventure.sportType && adventure.sportType,
    adventure.intensity && adventure.intensity,
    adventure.minAge && `Age ${adventure.minAge}+`,
  ].filter(Boolean);

  const renderPrice = () => {
    if (adventure.price && typeof adventure.price === 'object') {
      return <PriceDisplay price={adventure.price} size="sm" className="text-white" />;
    }
    if (adventure.priceDisplayType === 'POR') {
      return <span className="text-sm font-semibold italic opacity-85 text-white">Price on Request</span>;
    }
    if (adventure.priceDisplayType === 'Starting From') {
      return (
        <span className="text-sm font-semibold tabular-nums text-white">
          {formatPrice(adventure.price)}
        </span>
      );
    }
    return <span className="text-sm font-semibold tabular-nums text-white">{formatPrice(adventure.price)}</span>;
  };

  return (
    <CatalogCard
      index={index}
      to={`/adventure/${adventure._id}`}
      imageUrl={imageUrl}
      eyebrow={adventure.location || adventure.sportType || 'Adventure'}
      title={adventure.title}
      description={adventure.description}
      duration={adventure.duration}
      tags={tags}
      priceNode={renderPrice()}
      ctaLabel="View Details"
    />
  );
}

export default AdventureCard;
