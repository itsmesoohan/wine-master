"use client";

import { useState } from "react";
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
      {step === "capture" && <WineCaptureScreen onCapture={handleCapture} />}
      {step === "analyzing" && imageUrl && <WineAnalyzingScreen imageUrl={imageUrl} />}
      {step === "result" && imageUrl && <WineResultScreen imageUrl={imageUrl} onRestart={restart} />}
    </div>
  );
}
