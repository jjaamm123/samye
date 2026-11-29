import PriceDisplay from './PriceDisplay';
import CatalogCard from './CatalogCard';

function TourCard({ tour, index }) {
  const imageUrl = tour.cardImage || tour.featuredImage || '';

  const styleTag =
    tour.travelStyle?.find((s) => s && s !== 'All') ||
    tour.subTheme?.[0]?.replace(/\s+Vacations$/i, '');

  const tags = [tour.difficulty, tour.season?.[0], styleTag]
    .filter(Boolean)
    .slice(0, 3);

  return (
    <CatalogCard
      index={index}
      to={`/tour/${tour._id}`}
      imageUrl={imageUrl}
      eyebrow={tour.destination || 'Himalayas'}
      title={tour.title}
      description={tour.description}
      duration={tour.duration}
      tags={tags}
      priceNode={
        <PriceDisplay
          price={tour.price}
          size="lg"
          className="flex-col items-start gap-0.5 text-xl font-normal leading-none text-white md:text-2xl"
        />
      }
      ctaLabel="View Tour"
    />
  );
}

export default TourCard;
