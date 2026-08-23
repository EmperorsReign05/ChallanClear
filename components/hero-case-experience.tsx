"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/badge";
import { HeroCaseWorkbench } from "@/components/hero-case-workbench";
import { Timeline } from "@/components/timeline";
import { getHeroTimeline } from "@/lib/hero-case-flow";
import { CaseRecord, HeroCaseFlowStage } from "@/lib/types";

type HeroCaseExperienceProps = {
  heroCase: CaseRecord;
};

function getStageLabel(stage: HeroCaseFlowStage) {
  switch (stage) {
    case "BUILDING":
      return { label: "Building case", tone: "warning" as const };
    case "REVIEW":
      return { label: "Ready for review", tone: "warning" as const };
    case "SUBMITTED":
      return { label: "Submitted", tone: "warning" as const };
    case "UNDER_REVIEW":
      return { label: "Authority review", tone: "warning" as const };
    case "RESOLVED":
      return { label: "Case closed", tone: "success" as const };
  }
}

export function HeroCaseExperience({ heroCase }: HeroCaseExperienceProps) {
  const [stage, setStage] = useState<HeroCaseFlowStage>("BUILDING");
  const timeline = useMemo(() => getHeroTimeline(stage), [stage]);
  const stageMeta = getStageLabel(stage);

  return (
    <>
      <section
        id="build-case"
        className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8"
      >
        <HeroCaseWorkbench heroCase={heroCase} stage={stage} onStageChange={setStage} />

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case progress</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                {stage === "RESOLVED" ? "Dispute resolved" : "Your case is moving forward"}
              </h2>
            </div>
            <Badge tone={stageMeta.tone}>{stageMeta.label}</Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">What happens next?</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {stage === "BUILDING" &&
                "Upload supporting evidence, review the AI-extracted details, and prepare the dispute."}
              {stage === "REVIEW" &&
                "Check the grievance draft carefully. The citizen should approve the final wording before submission."}
              {stage === "SUBMITTED" &&
                "The case is ready to be forwarded to the issuing authority in the synthetic workflow."}
              {stage === "UNDER_REVIEW" &&
                "The authority is reviewing the discrepancy. The citizen does not need to do anything right now."}
              {stage === "RESOLVED" &&
                "The synthetic authority accepted the mismatch and corrected the vehicle information."}
            </p>
          </div>

          {stage === "SUBMITTED" ? (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setStage("UNDER_REVIEW")}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
              >
                Send to authority review
              </button>
            </div>
          ) : null}

          {stage === "UNDER_REVIEW" ? (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setStage("RESOLVED")}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
              >
                Simulate authority correction
              </button>
            </div>
          ) : null}

          {stage === "RESOLVED" ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="text-sm font-semibold">Vehicle information corrected</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Before
                  </p>
                  <p className="mt-2 text-lg font-semibold text-rose-700">Bus</p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    After
                  </p>
                  <p className="mt-2 text-lg font-semibold text-emerald-700">Motor Car</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Challan amount
                </p>
                <p className="mt-2 text-lg font-semibold text-ink">Rs 2,000 to Rs 0</p>
              </div>
              <p className="mt-4 text-sm leading-6">
                What changed? The vehicle classification in the synthetic record was
                corrected after review, and the case was closed.
              </p>
            </div>
          ) : null}
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case timeline</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                {stage === "RESOLVED" ? "Case closed" : "Authority review"}
              </h2>
            </div>
            <Badge tone={stageMeta.tone}>{stageMeta.label}</Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Each case event explains what happened, what it means, and what you need to do
            next so the citizen is not left guessing.
          </p>
          <div className="mt-6">
            <Timeline events={timeline} />
          </div>
        </article>
      </section>
    </>
  );
}
