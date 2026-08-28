import { CaseRecord } from "@/lib/types";
import { Badge } from "@/components/badge";

type CaseSummaryProps = {
  caseRecord: CaseRecord;
};

export function CaseSummary({ caseRecord }: CaseSummaryProps) {
  const issue = caseRecord.findings[0]?.title || "Multiple issues";
  const evidenceCount = caseRecord.evidence.filter((e) => e.status === "uploaded").length;

  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
        Your case at a glance
      </h2>

      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Case ID</p>
          <p className="font-medium text-ink">{caseRecord.caseNumber}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Challan</p>
          <p className="font-medium text-ink">
            ₹{caseRecord.challan.amount} &middot; {caseRecord.challan.offence}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Issue</p>
          <p className="font-medium text-ink">{issue}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Evidence</p>
          <p className="font-medium text-ink">
            {evidenceCount} document{evidenceCount !== 1 && "s"} attached
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Status</p>
          <div className="mt-1">
            <Badge tone="neutral">{caseRecord.state.replace(/_/g, " ")}</Badge>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Next action</p>
          <p className="text-sm font-medium text-slate-700 mt-1">
            {caseRecord.nextActionDetail}
          </p>
        </div>
      </div>
    </article>
  );
}
