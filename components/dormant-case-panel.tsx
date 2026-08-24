"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/badge";
import { generateFollowUp, getEscalationOptions } from "@/lib/case-support";
import { CaseRecord } from "@/lib/types";

type DormantCasePanelProps = {
  cases: CaseRecord[];
};

export function DormantCasePanel({ cases }: DormantCasePanelProps) {
  const [selectedCaseId, setSelectedCaseId] = useState(cases[0]?.id ?? "");

  const selectedCase = useMemo(
    () => cases.find((entry) => entry.id === selectedCaseId) ?? cases[0],
    [cases, selectedCaseId]
  );

  const followUpDraft =
    selectedCase?.state === "FOLLOW_UP_REQUIRED" ? generateFollowUp(selectedCase) : null;
  const escalationOptions =
    selectedCase?.state === "ESCALATION_REQUIRED"
      ? getEscalationOptions(selectedCase)
      : [];

  if (!selectedCase) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case health</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                No movement should not be a dead end
              </h2>
            </div>
            <Badge tone="warning">Dormant case support</Badge>
          </div>

          <div className="mt-6 space-y-3">
            {cases.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedCaseId(entry.id)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  entry.id === selectedCase.id
                    ? "border-blue-300 bg-blue-50"
                    : "border-line bg-surface hover:border-blue-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{entry.caseNumber}</p>
                    <p className="text-sm text-slate-600">{entry.title}</p>
                  </div>
                  <Badge tone={entry.state === "ESCALATION_REQUIRED" ? "danger" : "warning"}>
                    {entry.state === "ESCALATION_REQUIRED"
                      ? "Needs escalation"
                      : "Follow-up recommended"}
                  </Badge>
                </div>
                <p className="mt-3 text-sm text-slate-700">{entry.summary}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {entry.ageInDays ? `${entry.ageInDays} days without movement.` : ""}
                </p>
              </button>
            ))}
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">{selectedCase.caseNumber}</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">{selectedCase.title}</h2>
            </div>
            <Badge tone={selectedCase.state === "ESCALATION_REQUIRED" ? "danger" : "warning"}>
              {selectedCase.state === "ESCALATION_REQUIRED"
                ? "Needs your attention"
                : "Follow-up recommended"}
            </Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <p className="text-sm font-semibold">
              {selectedCase.state === "ESCALATION_REQUIRED"
                ? "Your case needs attention"
                : "No movement detected"}
            </p>
            <p className="mt-2 text-sm leading-6">
              {selectedCase.state === "ESCALATION_REQUIRED"
                ? "The case remained unresolved after a prior follow-up in this synthetic workflow."
                : `Your case has remained under review for ${selectedCase.ageInDays ?? 0} days.`}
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
      </div>
    </section>
  );
}
