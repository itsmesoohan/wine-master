"use client";

const LABELS: { key: keyof Balance; label: string; lowText: string; highText: string }[] = [
  { key: "sweetness", label: "당도", lowText: "드라이", highText: "스위트" },
  { key: "acidity", label: "산도", lowText: "부드러움", highText: "상큼함" },
  { key: "tannin", label: "타닌", lowText: "부드러움", highText: "떫음" },
  { key: "body", label: "바디", lowText: "가벼움", highText: "묵직함" },
];

export type Balance = {
  sweetness: number;
  acidity: number;
  tannin: number;
  body: number;
};

export default function BalanceBars({ balance }: { balance: Balance }) {
  return (
    <div className="flex flex-col gap-4">
      {LABELS.map(({ key, label, lowText, highText }) => (
        <div key={key}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[13px] font-semibold text-neutral-800">{label}</span>
            <span className="text-[12px] text-neutral-400">{balance[key]}/5</span>
          </div>
          <div className="h-2 rounded-full bg-neutral-100 relative overflow-hidden">
            <div
              className="h-full rounded-full bg-[#7b1e3a]"
              style={{ width: `${(balance[key] / 5) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[11px] text-neutral-400">{lowText}</span>
            <span className="text-[11px] text-neutral-400">{highText}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
