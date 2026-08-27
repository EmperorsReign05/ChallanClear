"use client";

import { Badge } from "@/components/badge";
import { generateFollowUp, getEscalationOptions } from "@/lib/case-support";
import { CaseRecord } from "@/lib/types";

type DormantCasePanelProps = {
  caseRecord: CaseRecord;
};

export function DormantCasePanel({ caseRecord }: DormantCasePanelProps) {
  const followUpDraft =
    caseRecord.state === "FOLLOW_UP_REQUIRED" ? generateFollowUp(caseRecord) : null;
  const escalationOptions =
    caseRecord.state === "ESCALATION_REQUIRED"
      ? getEscalationOptions(caseRecord)
      : [];

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-600">{caseRecord.caseNumber}</p>
            <h2 className="mt-1 text-2xl font-semibold text-ink">{caseRecord.title}</h2>
          </div>
          <Badge tone={caseRecord.state === "ESCALATION_REQUIRED" ? "danger" : "warning"}>
            {caseRecord.state === "ESCALATION_REQUIRED"
              ? "Needs your attention"
              : "Follow-up recommended"}
          </Badge>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
          <p className="text-sm font-semibold">
            {caseRecord.state === "ESCALATION_REQUIRED"
              ? "Your case needs attention"
              : "No movement detected"}
          </p>
          <p className="mt-2 text-sm leading-6">
            {caseRecord.state === "ESCALATION_REQUIRED"
              ? "The case remained unresolved after a prior follow-up in this synthetic workflow."
              : `Your case has remained under review for ${caseRecord.ageInDays ?? 0} days.`}
          </p>
        </div>

        {followUpDraft ? (
          <div className="mt-6 rounded-2xl border border-line p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">Generated follow-up</p>
                <p className="mt-1 text-sm text-slate-600">
                  Prototype draft for the citizen to review before sending.
                </p>
              </div>
              <Badge>Mock follow-up</Badge>
            </div>
            <p className="mt-4 text-sm font-medium text-slate-700">{followUpDraft.subject}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{followUpDraft.body}</p>
          </div>
        ) : null}

        {escalationOptions.length > 0 ? (
          <div className="mt-6 space-y-3">
            <div>
              <p className="text-sm font-semibold text-ink">Escalation options</p>
              <p className="mt-1 text-sm text-slate-600">
                These are synthetic guidance steps, not legal advice.
              </p>
            </div>
            {escalationOptions.map((option) => (
              <article key={option.title} className="rounded-2xl border border-line p-4">
                <p className="font-semibold text-ink">{option.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{option.description}</p>
                <p className="mt-2 text-sm text-slate-700">
                  <span className="font-semibold">Next step:</span> {option.nextStep}
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </article>
    </section>
  );
}
