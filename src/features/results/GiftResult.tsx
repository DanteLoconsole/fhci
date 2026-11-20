import { useState } from 'react';
import { FlipCard } from '../../components/FlipCard';
import { InfoButton } from '../../components/InfoButton';
import { copy } from '../../content/copy';
import type { RankedGift } from '../../types';
import { CategoryBar, CategoryBreakdown } from '../recommendations/CategoryBar';
import { GiftImage } from '../recommendations/GiftImage';
import { MatchBadge } from '../recommendations/MatchBadge';
import { ReasonList } from '../recommendations/ReasonList';

/**
 * Result row from the prototype:
 *  ①            ▬▬▬▬▬▬▬▬ (colour bar)
 *  [image (i)]  TITEL            €€€
 *               [ description box   ]
 */
export function GiftResult({ item }: { item: RankedGift }) {
  const [flipped, setFlipped] = useState(false);
  const { gift } = item;

  return (
    <article className="gift-result">
      <span className="rank-circle rank-circle--lg gift-result__rank">{item.rank}</span>

      <div className="gift-result__image-wrap">
        <FlipCard
          flipped={flipped}
          className="gift-result__image"
          front={<GiftImage gift={gift} />}
          back={<div className="gift-result__breakdown"><CategoryBreakdown weights={gift.categories} /></div>}
        />
        <InfoButton className="gift-result__info" label={copy.results.giftInfo(gift.name)} onClick={() => setFlipped(!flipped)} active={flipped} />
      </div>

      <CategoryBar weights={gift.categories} />

      <div className="gift-result__title">
        <h3>{gift.name}</h3>
        <span className="gift-result__price">{copy.gift.price(gift.price)}</span>
      </div>

      <div className="gift-result__description">
        <MatchBadge percent={item.matchPercent} />
        <p>{gift.description}</p>
        <ReasonList reasons={item.reasons} />
      </div>
    </article>
  );
}
