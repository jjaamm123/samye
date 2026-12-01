import { useParams } from 'react-router-dom';
import ExperienceDetailsView from '../components/ExperienceDetailsView';

function TourDetails() {
  const { id } = useParams();

  return (
    <ExperienceDetailsView
      itemType="tour"
      endpoint="/api/tours"
      id={id}
      errorTitle="Could Not Load Tour"
      notFoundTitle="Tour Not Found"
      notFoundCopy="This tour may have been removed or is temporarily unavailable."
      backTo="/packages"
      backLabel="Browse All Packages"
      renderSidebarPrice={(tour) => {
        const isPOR =
          tour.price?.displayType === 'price_on_request' ||
          tour.price?.displayType === 'por';
        if (isPOR) {
          return (
            <div className="font-serif text-2xl font-normal text-gold">
              Price on Request
            </div>
          );
        }
        return (
          <>
            <span className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Starting from
            </span>
            <div className="font-serif text-3xl font-normal text-gold tabular-nums">
              USD {tour.price?.amount ?? tour.price}
            </div>
            {tour.localPrice && (
              <div className="mt-1 text-sm text-gold tabular-nums">
                NPR {tour.localPrice}
              </div>
            )}
          </>
        );
      }}
    />
  );
}

export default TourDetails;
