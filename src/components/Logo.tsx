import { DOTS, LETTERS } from '../data/wordmark';

/**
 * The Stageindo wordmark. Its two dots keep the brand's red, the letters take the colour
 * of the text around them.
 */
export function Logo({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg
      className={`logo ${className}`}
      viewBox="0 -730 4333 943"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path className="logo__letters" d={LETTERS} />
      {DOTS.map((d) => (
        <path key={d} className="logo__dot" d={d} />
      ))}
    </svg>
  );
}
