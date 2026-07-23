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

export const mockWineResult: WineResult = {
  name: "샤토 몽텔레나 카베르네 소비뇽",
  englishName: "Chateau Montelena Cabernet Sauvignon",
  winery: "Chateau Montelena",
  region: "미국 · 나파 밸리",
  vintage: "2019",
  grape: "카베르네 소비뇽 85%, 메를로 10%, 기타 5%",
  priceRange: "8만 원 ~ 11만 원대",
  rating: 4.4,
  balance: { sweetness: 1, acidity: 3, tannin: 4, body: 4 },
  tastingTags: ["블랙커런트", "카시스", "삼나무", "다크초콜릿", "은은한 스모키"],
  tastingNote:
    "잘 익은 블랙베리와 카시스 향이 먼저 올라오고, 뒤이어 삼나무와 바닐라의 오크 뉘앙스가 느껴져요. 타닌이 단단하지만 거칠지 않고, 여운이 길게 남는 묵직한 스타일이에요.",
  story:
    "1976년 '파리의 심판' 블라인드 테이스팅에서 프랑스 최고급 와인들을 제치고 1위를 차지하며 나파 밸리를 세계지도에 올린 바로 그 와이너리예요. 이후에도 전통 방식을 고수하며 나파를 대표하는 프리미엄 와이너리로 자리잡았어요.",
  pairings: [
    { emoji: "🥩", name: "스테이크 · 등심구이" },
    { emoji: "🧀", name: "숙성 체다치즈" },
    { emoji: "🍫", name: "다크 초콜릿" },
  ],
};
