"use client";

import { useRef, useState } from "react";
import StatusBar from "@/components/StatusBar";

export default function WineCaptureScreen({
  onCapture,
}: {
  onCapture: (imageUrl: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  return (
    <div className="flex flex-col h-full bg-black">
      <StatusBar dark />

      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {preview ? (
          <img src={preview} alt="와인 라벨 미리보기" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-neutral-800 to-black flex items-center justify-center">
            <div className="w-[260px] h-[380px] border-2 border-dashed border-white/30 rounded-2xl flex flex-col items-center justify-center gap-3 px-6">
              <span className="text-[40px]">🍷</span>
              <p className="text-white/70 text-[13px] text-center leading-relaxed">
                와인 라벨이 잘 보이도록
                <br />
                프레임 안에 맞춰주세요
              </p>
            </div>
          </div>
        )}

        <div className="absolute top-5 left-0 right-0 flex justify-center">
          <span className="bg-black/50 text-white text-[13px] px-4 py-2 rounded-full backdrop-blur">
            와인 라벨을 촬영해보세요
          </span>
        </div>
      </div>

      <div className="shrink-0 bg-black px-8 pt-5 pb-9 flex items-center justify-between">
        <button
          onClick={() => inputRef.current?.click()}
          className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-white text-[18px]"
          aria-label="앨범에서 선택"
        >
          🖼️
        </button>

        <button
          onClick={() => (preview ? onCapture(preview) : inputRef.current?.click())}
          className="w-[74px] h-[74px] rounded-full bg-white ring-4 ring-white/30 active:scale-95 transition-transform"
          aria-label="촬영"
        />

        <div className="w-11 h-11" />
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
