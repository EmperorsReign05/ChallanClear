import { VerificationItem as VerificationItemType } from "@/lib/types";

type VerificationItemProps = {
  item: VerificationItemType;
};

const statusStyles: Record<VerificationItemType["status"], string> = {
  match: "bg-emerald-50 text-emerald-800 border-emerald-200",
  mismatch: "bg-rose-50 text-rose-800 border-rose-200",
  review: "bg-amber-50 text-amber-800 border-amber-200"
};

const statusSymbols: Record<VerificationItemType["status"], string> = {
  match: "Match",
  mismatch: "Mismatch",
  review: "Needs review"
};

export function VerificationItem({ item }: VerificationItemProps) {
  return (
    <li className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-white p-4">
      <div>
        <p className="font-semibold text-ink">{item.label}</p>
        <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
      </div>
      <span
        className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
      >
        {statusSymbols[item.status]}
      </span>
    </li>
  );
}
