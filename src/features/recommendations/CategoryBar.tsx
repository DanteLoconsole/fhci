import { categories } from '../../data/categories';
import { copy } from '../../content/copy';
import type { CategoryWeights } from '../../types';

/** Stacked colour bar: what the gift is made of, per category (colours match the donut legend). */
export function CategoryBar({ weights }: { weights: CategoryWeights }) {
  const parts = categories.filter((c) => (weights[c.id] ?? 0) > 0);
  const description = parts.map((c) => `${c.label} ${Math.round((weights[c.id] ?? 0) * 100)}%`).join(', ');

  return (
    <div className="category-bar" role="img" aria-label={`${copy.gift.compositionLabel}: ${description}`}>
      {parts.map((c) => (
        <span
          key={c.id}
          className="category-bar__part"
          style={{ flexGrow: weights[c.id], background: c.color }}
          title={`${c.label} ${Math.round((weights[c.id] ?? 0) * 100)}%`}
        />
      ))}
    </div>
  );
}

/** Legend with percentages for one gift (back of the flip card on the results screen). */
export function CategoryBreakdown({ weights }: { weights: CategoryWeights }) {
  return (
    <ul className="legend">
      {categories
        .filter((c) => (weights[c.id] ?? 0) > 0)
        .sort((a, b) => (weights[b.id] ?? 0) - (weights[a.id] ?? 0))
        .map((c) => (
          <li key={c.id}>
            <span className="legend__swatch" style={{ background: c.color }} />
            <span className="legend__label">{c.label}</span>
            <span className="legend__value">{Math.round((weights[c.id] ?? 0) * 100)}%</span>
          </li>
        ))}
    </ul>
  );
}
