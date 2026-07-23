"use client";

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-neutral-100 py-8">
      <div className="relative w-[390px] h-[844px] bg-black rounded-[55px] p-[14px] shadow-2xl">
        <div className="relative w-full h-full bg-white rounded-[42px] overflow-hidden flex flex-col">
          {children}
        </div>
        {/* notch */}
        <div className="absolute top-[14px] left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-2xl z-50" />
      </div>
    </div>
  );
}
