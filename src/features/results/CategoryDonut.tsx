import { useState } from 'react';
import { InfoButton } from '../../components/InfoButton';
import { copy } from '../../content/copy';
import { categories } from '../../data/categories';
import type { CategoryVector } from '../../types';

interface Props {
  shares: CategoryVector;
  /** compact = live band (legend under donut); wide = results (legend in 2 columns next to it, with (i)). */
  variant: 'compact' | 'wide';
  centerLabel: string;
  title?: string;
  hint?: string;
}

/** Donut of the recipient's interests + legend. Labelled in the centre so it's clear what it shows. */
export function CategoryDonut({ shares, variant, centerLabel, title, hint }: Props) {
  const [showHint, setShowHint] = useState(false);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const parts = categories.filter((c) => shares[c.id] > 0);
  const legendItems = variant === 'compact' ? parts : categories;

  let offset = 0;
  const segments = parts.map((c) => {
    const length = shares[c.id] * circumference;
    const seg = { c, length, offset };
    offset += length;
    return seg;
  });

  return (
    <figure className={`donut donut--${variant}`}>
      {title && <h2 className="visually-hidden">{title}</h2>}
      <svg viewBox="0 0 160 160" className="donut__chart" role="img" aria-label={title ?? centerLabel}>
        <circle cx="80" cy="80" r={radius} fill="none" stroke="var(--track)" strokeWidth="22" />
        {segments.map(({ c, length, offset }) => (
          <circle
            key={c.id}
            className="donut__segment"
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={c.color}
            strokeWidth="22"
            strokeDasharray={`${length} ${circumference - length}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 80 80)"
          >
            <title>{`${c.label}: ${Math.round(shares[c.id] * 100)}%`}</title>
          </circle>
        ))}
        <text x="80" y="84" textAnchor="middle" className="donut__center">{centerLabel}</text>
      </svg>

      <ul className="legend donut__legend">
        {legendItems.map((c) => (
          <li key={c.id}>
            <span className="legend__swatch" style={{ background: c.color }} />
            <span className="legend__label">{c.label}</span>
            {variant === 'wide' && <span className="legend__value">{Math.round(shares[c.id] * 100)}%</span>}
          </li>
        ))}
      </ul>

      {variant === 'wide' && hint && (
        <>
          <InfoButton className="donut__info" label={copy.results.profileInfo} onClick={() => setShowHint(!showHint)} active={showHint} />
          {showHint && <figcaption className="donut__hint">{hint}</figcaption>}
        </>
      )}
    </figure>
  );
}
