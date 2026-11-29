import { useContext } from 'react';
import { CurrencyContext } from '../context/currency-context';
import { getPriceAmount, getPriceDisplayType } from '../utils/priceHelpers';
import { cn } from '../lib/cn';

const SIZE_CLASSES = {
  sm: 'text-sm font-semibold',
  md: 'text-base font-bold',
  lg: 'text-2xl font-bold',
};

function PriceDisplay({ price, className = '', size = 'md' }) {
  const { formatAmount } = useContext(CurrencyContext);

  const displayType = getPriceDisplayType(price);
  const amount = getPriceAmount(price);

  if (displayType === 'por') {
    return (
      <span
        className={cn(
          'inline-flex items-baseline gap-1 italic opacity-85',
          SIZE_CLASSES[size],
          className
        )}
      >
        Price on Request
      </span>
    );
  }

  const formattedAmount = formatAmount(amount);

  if (displayType === 'starting_from') {
    return (
      <span
        className={cn(
          'inline-flex items-baseline gap-1.5 tabular-nums',
          SIZE_CLASSES[size],
          className
        )}
      >
          <span className="font-sans text-[0.75em] font-medium opacity-75">
            Starting from
          </span>
          <span>{formattedAmount}</span>
        </span>
        );
  }

        return (
        <span
          className={cn(
            'inline-flex items-baseline tabular-nums',
            SIZE_CLASSES[size],
            className
          )}
        >
          {formattedAmount}
        </span>
        );
}

        export default PriceDisplay;
