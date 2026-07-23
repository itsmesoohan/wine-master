"use client";

import { useState } from "react";
import WineCaptureScreen from "@/components/wine/WineCaptureScreen";
import WineAnalyzingScreen from "@/components/wine/WineAnalyzingScreen";
import WineResultScreen from "@/components/wine/WineResultScreen";
import type { WineResult } from "@/components/wine/mockWine";

type Step = "capture" | "analyzing" | "result";

export default function WineScanPage() {
  const [step, setStep] = useState<Step>("capture");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [wine, setWine] = useState<WineResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = async (file: File) => {
    setImageUrl(URL.createObjectURL(file));
    setError(null);
    setStep("analyzing");

    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/analyze-wine", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error ?? "분석에 실패했어요.");
      }

      setWine(data as WineResult);
      setStep("result");
    } catch {
      setError("분석에 실패했어요. 라벨이 잘 보이도록 다시 찍어주세요.");
      setStep("capture");
    }
  };

  const restart = () => {
    setStep("capture");
    setImageUrl(null);
    setWine(null);
    setError(null);
  };

  return (
    <div className="relative">
      {step === "capture" && <WineCaptureScreen onCapture={handleCapture} error={error} />}
      {step === "analyzing" && imageUrl && <WineAnalyzingScreen imageUrl={imageUrl} />}
      {step === "result" && imageUrl && wine && (
        <WineResultScreen imageUrl={imageUrl} wine={wine} onRestart={restart} />
      )}
    </div>
  );
}
