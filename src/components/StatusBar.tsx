"use client";

export default function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "text-white" : "text-black";
  return (
    <div className={`flex items-center justify-between px-7 pt-4 pb-1 text-[15px] font-semibold ${color} shrink-0`}>
      <span>13:25</span>
      <div className="flex items-center gap-1.5">
        <span className="text-[13px]">●●●● LTE</span>
        <span className="bg-yellow-400 text-black text-[11px] px-1 rounded font-bold">89</span>
      </div>
    </div>
  );
}
