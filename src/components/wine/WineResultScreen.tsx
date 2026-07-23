"use client";

import StatusBar from "@/components/StatusBar";
import BalanceBars from "@/components/wine/BalanceBars";
import { mockWineResult } from "@/components/wine/mockWine";

export default function WineResultScreen({
  imageUrl,
  onRestart,
}: {
  imageUrl: string;
  onRestart: () => void;
}) {
  const wine = mockWineResult;

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="relative h-[220px]">
          <img src={imageUrl} alt={wine.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <p className="text-white/70 text-[12px] mb-1">{wine.region} · {wine.vintage}</p>
            <h1 className="text-white text-[20px] font-bold leading-snug">{wine.name}</h1>
            <p className="text-white/60 text-[12px] mt-0.5">{wine.englishName}</p>
          </div>
        </div>

        <div className="px-5 -mt-4 relative z-10">
          <div className="bg-white rounded-2xl shadow-md border border-neutral-100 px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-neutral-400 mb-0.5">적정 구매 가격대</p>
              <p className="text-[16px] font-bold text-neutral-900">{wine.priceRange}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-neutral-400 mb-0.5">평점</p>
              <p className="text-[16px] font-bold text-[#7b1e3a]">★ {wine.rating}</p>
            </div>
          </div>
        </div>

        <div className="px-5 mt-6">
          <h2 className="text-[15px] font-bold text-neutral-900 mb-4">밸런스</h2>
          <BalanceBars balance={wine.balance} />
        </div>

        <div className="px-5 mt-7">
          <h2 className="text-[15px] font-bold text-neutral-900 mb-3">테이스팅 노트</h2>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {wine.tastingTags.map((tag) => (
              <span
                key={tag}
                className="text-[12px] font-medium text-[#7b1e3a] bg-[#7b1e3a]/8 px-2.5 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
          <p className="text-[13px] text-neutral-600 leading-relaxed">{wine.tastingNote}</p>
        </div>

        <div className="px-5 mt-7">
          <h2 className="text-[15px] font-bold text-neutral-900 mb-3">히스토리</h2>
          <div className="bg-neutral-50 rounded-2xl p-4">
            <p className="text-[13px] text-neutral-600 leading-relaxed">{wine.story}</p>
            <p className="text-[11px] text-neutral-400 mt-3">{wine.winery} · {wine.grape}</p>
          </div>
        </div>

        <div className="px-5 mt-7 mb-8">
          <h2 className="text-[15px] font-bold text-neutral-900 mb-3">이런 음식과 잘 어울려요</h2>
          <div className="flex gap-2.5">
            {wine.pairings.map((p) => (
              <div
                key={p.name}
                className="flex-1 bg-white border border-neutral-100 shadow-sm rounded-2xl py-4 flex flex-col items-center gap-1.5"
              >
                <span className="text-[24px]">{p.emoji}</span>
                <span className="text-[11px] font-medium text-neutral-600 text-center leading-tight">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-neutral-100 px-5 py-4">
        <button
          onClick={onRestart}
          className="w-full bg-[#7b1e3a] text-white text-[14px] font-semibold py-3.5 rounded-xl active:scale-[0.98] transition-transform"
        >
          다른 와인 스캔하기
        </button>
      </div>
    </div>
  );
}
