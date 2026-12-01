import { Separator as BaseSeparator } from '@base-ui/react/separator';
import { cn } from '../../lib/cn';

/**
 * Visual horizontal or vertical divider built on Base UI Separator primitives.
 */
export function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}) {
  return (
    <BaseSeparator
      orientation={orientation}
      aria-hidden={decorative ? true : undefined}
      className={cn(
        'shrink-0 bg-sand',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className
      )}
      {...props}
    />
  );
}

export default Separator;
