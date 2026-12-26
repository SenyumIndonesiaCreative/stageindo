import type { FittedTitle } from '../data/types';

interface Props {
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  wide: FittedTitle;
  narrow: FittedTitle;
  id?: string;
}

const same = (a: FittedTitle, b: FittedTitle) => JSON.stringify(a) === JSON.stringify(b);

function Lines({ title, only }: { title: FittedTitle; only?: 'wide' | 'narrow' }) {
  return (
    <span
      className={`title__set ${only ? `title__set--${only}` : ''}`}
      style={{ '--size': title.size } as React.CSSProperties}
    >
      {title.lines.map((line, index) => (
        <span className="title__mask" key={line.text}>
          <span className="title__line" style={{ fontStretch: `${line.width}%`, '--i': index } as React.CSSProperties}>
            {line.text}
            {index < title.lines.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}

/** A poster title whose lines are all stretched to one length. See FittedTitle. */
export function Title({ as: Tag = 'h2', className = '', wide, narrow, id }: Props) {
  return (
    <Tag className={`title ${className}`} id={id} tabIndex={id ? -1 : undefined}>
      {same(wide, narrow) ? (
        <Lines title={wide} />
      ) : (
        <>
          <Lines title={wide} only="wide" />
          <Lines title={narrow} only="narrow" />
        </>
      )}
    </Tag>
  );
}
