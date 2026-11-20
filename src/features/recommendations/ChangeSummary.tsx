import { copy } from '../../content/copy';
import type { RankedGift } from '../../types';

/**
 * One slim line under the live band: "After 'Playing outside': ▲ Kite +2 · ★ Ball".
 * In testing nobody noticed the top 3 updating; this makes it explicit.
 */
export function ChangeSummary({ lastOptionLabel, top }: { lastOptionLabel: string | null; top: RankedGift[] }) {
  if (!lastOptionLabel) return null;

  const lines: { key: string; text: string; kind: string }[] = [];
  for (const item of top) {
    const name = item.gift.name;
    if (item.movement === 'new') lines.push({ key: name, kind: 'new', text: copy.live.entered(name) });
    else if (item.movement === 'up' && item.previousRank)
      lines.push({ key: name, kind: 'up', text: copy.live.movedUp(name, item.previousRank - item.rank) });
    else if (item.movement === 'down' && item.previousRank)
      lines.push({ key: name, kind: 'down', text: copy.live.movedDown(name, item.rank - item.previousRank) });
  }

  return (
    <div className="change-summary" role="status" aria-live="polite">
      <strong>{copy.live.changesAfter(lastOptionLabel)}</strong>{' '}
      {lines.length ? (
        lines.map((l) => (
          <span key={l.key} className={`change-summary__item is-${l.kind}`}>
            {l.text}
          </span>
        ))
      ) : (
        <span className="change-summary__item">{copy.live.noChanges}</span>
      )}
    </div>
  );
}
