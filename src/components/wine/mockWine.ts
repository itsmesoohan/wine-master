import type { Balance } from "./BalanceBars";

export type WineResult = {
  name: string;
  englishName: string;
  winery: string;
  region: string;
  vintage: string;
  grape: string;
  priceRange: string;
  rating: number;
  balance: Balance;
  tastingTags: string[];
  tastingNote: string;
  story: string;
  pairings: { emoji: string; name: string }[];
};
