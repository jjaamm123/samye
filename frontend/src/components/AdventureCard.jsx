import { useContext } from 'react';
import { CurrencyContext } from '../context/currency-context';
import PriceDisplay from './PriceDisplay';
import CatalogCard from './CatalogCard';

  function AdventureCard({ adventure, index }) {
    const { formatPrice } = useContext(CurrencyContext);
    const imageUrl = adventure.cardImage || adventure.featuredImage || '';

    const ageTag = adventure.minAge
      ? `Age ${String(adventure.minAge).endsWith('+') ? adventure.minAge : `${adventure.minAge}+`}`
      : null;

        const tags = [adventure.sportType, adventure.intensity, ageTag]
          .filter(Boolean)
          .slice(0, 3);

        const renderPrice = () => {
          if (adventure.price && typeof adventure.price === 'object') {
            return (
              <PriceDisplay
                price={adventure.price}
                size="lg"
                className="flex-col items-start gap-0.5 text-xl font-normal leading-none text-white md:text-2xl"
              />
            );
          }
          if (adventure.priceDisplayType === 'POR') {
            return (
              <span className="text-base font-normal italic leading-tight text-white/90">
                Price on Request
              </span>
            );
          }
          if (adventure.priceDisplayType === 'Starting From') {
            return (
              <span className="inline-flex flex-col items-start gap-0.5 leading-none tabular-nums text-white">
                <span className="font-sans text-[11px] font-medium text-white/75">
                  Starting from
                </span>
                <span>{formatPrice(adventure.price)}</span>
              </span>
            );
          }
          return (
            <span className="font-normal leading-none tabular-nums text-white">
              {formatPrice(adventure.price)}
            </span>
          );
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
