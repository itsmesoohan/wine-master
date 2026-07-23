"use client";

import { useState } from "react";
import PhoneFrame from "@/components/PhoneFrame";
import WineCaptureScreen from "@/components/wine/WineCaptureScreen";
import WineAnalyzingScreen from "@/components/wine/WineAnalyzingScreen";
import WineResultScreen from "@/components/wine/WineResultScreen";

type Step = "capture" | "analyzing" | "result";

export default function WineScanPage() {
  const [step, setStep] = useState<Step>("capture");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleCapture = (url: string) => {
    setImageUrl(url);
    setStep("analyzing");
    setTimeout(() => setStep("result"), 2200);
  };

  const restart = () => {
    setStep("capture");
    setImageUrl(null);
  };

  return (
    <div className="relative">
      <p className="fixed top-4 right-4 z-50 text-[13px] bg-white shadow px-3 py-1.5 rounded-full text-[#7b1e3a] font-semibold">
        와인 스캔
      </p>

      <PhoneFrame>
        {step === "capture" && <WineCaptureScreen onCapture={handleCapture} />}
        {step === "analyzing" && imageUrl && <WineAnalyzingScreen imageUrl={imageUrl} />}
        {step === "result" && imageUrl && <WineResultScreen imageUrl={imageUrl} onRestart={restart} />}
      </PhoneFrame>
    </div>
  );
}
