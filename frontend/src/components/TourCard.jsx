import PriceDisplay from './PriceDisplay';
import CatalogCard from './CatalogCard';

function TourCard({ tour, index }) {
  const imageUrl = tour.cardImage || tour.featuredImage || '';

  // Build feature tags from available data
  const tags = [
    tour.difficulty && tour.difficulty,
    tour.duration && tour.duration,
  ].filter(Boolean);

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
      priceNode={<PriceDisplay price={tour.price} size="sm" className="text-white" />}
      ctaLabel="View Tour"
    />
  );
}

export default TourCard;
