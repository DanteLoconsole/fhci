import rawGifts from '../../data/gifts.json';
import type { Gift } from '../../types';
import type { GiftRepository } from './GiftRepository';
import { parseGifts } from './validateGift';

/** Reads the gifts bundled in src/data/gifts.json. */
export class LocalGiftRepository implements GiftRepository {
  async getAll(): Promise<Gift[]> {
    const { gifts, errors } = parseGifts(rawGifts);
    if (errors.length) console.warn('[gifts] Skipped invalid gifts:', errors);
    return gifts;
  }
}
