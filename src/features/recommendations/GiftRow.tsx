import { useState } from 'react';
import { FlipCard } from '../../components/FlipCard';
import { InfoButton } from '../../components/InfoButton';
import { copy } from '../../content/copy';
import type { RankedGift } from '../../types';
import { CategoryBar } from './CategoryBar';
import { GiftImage } from './GiftImage';
import { MatchBadge } from './MatchBadge';
import { RankChange } from './RankChange';
import { ReasonList } from './ReasonList';

/**
 * One row of the live top 3: ① [image] colour bar / TITEL (i).
 * (i) flips the row to show price + why it is recommended.
 */
export function GiftRow({ item }: { item: RankedGift }) {
  const [open, setOpen] = useState(false);
  const { gift } = item;
  const changed = item.movement !== 'same';

  return (
    <li className={`gift-row ${changed ? `is-changed is-${item.movement}` : ''}`}>
      <div className="gift-row__rank">
        <span className="rank-circle">{item.rank}</span>
        <RankChange movement={item.movement} />
      </div>
      <GiftImage gift={gift} className="gift-row__image" />
      <FlipCard
        flipped={open}
        className="gift-row__main"
        front={
          <>
            <CategoryBar weights={gift.categories} />
            <div className="gift-row__title">
              <span className="gift-row__name">{gift.name}</span>
              <InfoButton label={copy.live.giftInfo(gift.name)} onClick={() => setOpen(true)} />
            </div>
            <MatchBadge percent={item.matchPercent} delta={item.matchDelta} />
          </>
        }
        back={
          <div className="gift-row__back">
            <ReasonList reasons={item.reasons} compact />
            <InfoButton label={copy.quiz.flipBack} onClick={() => setOpen(false)} active />
          </div>
        }
      />
    </li>
  );
}
