/**
 * Standard Indian FSSAI-style pure vegetarian symbol:
 * green square border enclosing a solid green circle.
 */
interface PureVegIconProps {
  className?: string;
  title?: string;
}

export function PureVegIcon({
  className = 'h-4 w-4',
  title = '100% Pure Vegetarian',
}: PureVegIconProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[2px] border border-[#247A3B] bg-white p-[2px] ${className}`}
      role="img"
      aria-label={title}
      title={title}
    >
      <span className="block h-full w-full rounded-full bg-[#247A3B]" />
    </span>
  );
}
