import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CurrencyContext } from '../context/currency-context';
import PriceDisplay from '../components/PriceDisplay';
import ExperienceDetailsView from '../components/ExperienceDetailsView';

function AdventureDetails() {
  const { id } = useParams();
  const { formatPrice } = useContext(CurrencyContext);

  return (
    <ExperienceDetailsView
      itemType="adventure"
      endpoint="/api/adventures"
      id={id}
      errorTitle="Could Not Load Adventure"
      notFoundTitle="Adventure Not Found"
      notFoundCopy="This adventure may have been removed or is temporarily unavailable."
      backTo="/packages?category=adventures"
      backLabel="Browse All Adventures"
      renderSidebarPrice={(adventure, isPOR) => {
        const priceDisplay = () => {
          if (adventure.price && typeof adventure.price === 'object') {
            return <PriceDisplay price={adventure.price} size="lg" className="font-normal text-3xl" />;
          }
          if (adventure.priceDisplayType === 'POR') return 'Price on Request';
          if (adventure.priceDisplayType === 'Starting From') {
            return `Starting from ${formatPrice(adventure.price)}`;
          }
          return formatPrice(adventure.price);
        };

        return (
          <>
              <div className="font-serif text-3xl font-normal text-navy tabular-nums">
                {priceDisplay()}
              </div>
              {adventure.localPrice && !isPOR && (
                <div className="mt-1 text-sm text-muted-ink tabular-nums">
                  NPR {adventure.localPrice}
                </div>
              )}
            </>
            );
      }}
    />
            );
}

            export default AdventureDetails;
