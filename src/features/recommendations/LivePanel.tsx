import { copy } from '../../content/copy';
import type { CategoryVector, RankedGift } from '../../types';
import { CategoryDonut } from '../results/CategoryDonut';
import { ChangeSummary } from './ChangeSummary';
import { GiftRow } from './GiftRow';

interface Props {
  top: RankedGift[];
  profile: CategoryVector;
  lastOptionLabel: string | null;
  updateKey: string;
}

/**
 * The band between the progress bar and the this/that cards (only in /live):
 * donut + legend on the left, top 3 on the right.
 */
export function LivePanel({ top, profile, lastOptionLabel, updateKey }: Props) {
  return (
    <section className="live-panel" aria-label={copy.live.title}>
      <div className="live-panel__band">
        <div className="live-panel__profile">
          <CategoryDonut shares={profile} variant="compact" centerLabel={copy.results.profileCenter} />
        </div>

        <div className="live-panel__top">
          <h2 className="live-panel__title">
            <span className="live-dot" aria-hidden /> {copy.live.title}
            <span className="live-panel__subtitle">· {copy.live.subtitle}</span>
          </h2>
          {top.length === 0 ? (
            <ol className="gift-rows">
              {[1, 2, 3].map((n) => (
                <li key={n} className="gift-row is-placeholder">
                  <div className="gift-row__rank"><span className="rank-circle">{n}</span></div>
                  <div className="gift-image gift-row__image" />
                  <div className="gift-row__main"><div className="category-bar" /></div>
                </li>
              ))}
              <p className="live-panel__empty">{copy.live.empty}</p>
            </ol>
          ) : (
            // key = updateKey: remount so the "just changed" animations replay after each answer
            <ol key={updateKey} className="gift-rows">
              {top.map((item) => (
                <GiftRow key={item.gift.id} item={item} />
              ))}
            </ol>
          )}
        </div>
      </div>
      <ChangeSummary key={updateKey} lastOptionLabel={lastOptionLabel} top={top} />
    </section>
  );
}
