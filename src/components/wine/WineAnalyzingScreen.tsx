"use client";

import { useEffect, useState } from "react";
import StatusBar from "@/components/StatusBar";

const steps = ["라벨 인식하는 중", "빈티지·품종 확인하는 중", "테이스팅 데이터 매칭하는 중"];

export default function WineAnalyzingScreen({ imageUrl }: { imageUrl: string }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, steps.length - 1));
    }, 700);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col h-full bg-black">
      <StatusBar dark />
      <div className="flex-1 relative overflow-hidden">
        <img src={imageUrl} alt="촬영한 와인 라벨" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-10">
          <div className="w-14 h-14 rounded-full border-[3px] border-white/25 border-t-white animate-spin" />
          <p className="text-white text-[15px] font-semibold text-center">{steps[stepIndex]}</p>
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i <= stepIndex ? "w-6 bg-white" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
