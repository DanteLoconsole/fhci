import { ApiGiftRepository } from './ApiGiftRepository';
import type { GiftRepository } from './GiftRepository';
import { LocalGiftRepository } from './LocalGiftRepository';

const apiUrl = import.meta.env.VITE_GIFTS_API_URL as string | undefined;

/** The single place that decides where gifts come from. */
export const giftRepository: GiftRepository = apiUrl ? new ApiGiftRepository(apiUrl) : new LocalGiftRepository();

export type { GiftRepository } from './GiftRepository';
export { parseGifts } from './validateGift';
