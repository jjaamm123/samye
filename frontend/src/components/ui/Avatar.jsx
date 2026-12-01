import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { cn } from '../../lib/cn';

/**
 * Circular traveller or user avatar built on Base UI Avatar primitives.
 */
export function Avatar({ className, ...props }) {
  return (
    <BaseAvatar.Root
      className={cn(
        'relative flex size-10 shrink-0 overflow-hidden rounded-full',
        className
      )}
      {...props}
    />
  );
}

export function AvatarImage({ className, alt = '', ...props }) {
  return (
    <BaseAvatar.Image
      alt={alt}
      className={cn('aspect-square size-full object-cover', className)}
      {...props}
    />
  );
}

export function AvatarFallback({ className, ...props }) {
  return (
    <BaseAvatar.Fallback
      className={cn(
        'flex size-full items-center justify-center rounded-full bg-royal font-serif text-base font-normal text-ivory',
        className
      )}
      {...props}
    />
  );
}

export default Avatar;
