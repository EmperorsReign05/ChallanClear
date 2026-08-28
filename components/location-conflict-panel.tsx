"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/badge";
import { Timeline } from "@/components/timeline";
import { explainFinding } from "@/lib/ai";
import { getLocationConflictTimeline } from "@/lib/location-conflict-flow";
import {
  CaseFlowState,
  CaseRecord,
  LocationConflictFlowStage
} from "@/lib/types";

type LocationConflictPanelProps = {
  caseRecord: CaseRecord;
};

export function LocationConflictPanel({ caseRecord }: LocationConflictPanelProps) {
  const [stage, setStage] = useState<LocationConflictFlowStage>("REVIEW_REQUIRED");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const finding = caseRecord.findings[0];
  const timeline = useMemo(() => getLocationConflictTimeline(stage), [stage]);
  const explanation = finding
    ? explainFinding(finding, caseRecord.challan, caseRecord.vehicle)
    : "Evidence suggests the vehicle was in a different location at the time of the offence.";

  useEffect(() => {
    let cancelled = false;

    async function loadFlow() {
      try {
        const response = await fetch(`/api/cases/${caseRecord.caseNumber}/flow`, {
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("Unable to load case state.");
        }

        const flow = (await response.json()) as CaseFlowState;

        if (!cancelled && flow.kind === "locationConflict") {
          setStage(flow.stage as LocationConflictFlowStage);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load case state.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadFlow();

    return () => {
      cancelled = true;
    };
  }, [caseRecord.caseNumber]);

  async function persistStage(nextStage: LocationConflictFlowStage) {
    setStage(nextStage);
    setIsSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/cases/${caseRecord.caseNumber}/flow`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ stage: nextStage })
      });

      if (!response.ok) {
        throw new Error("Unable to update case state.");
      }
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to update case state.");
    } finally {
      setIsSaving(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setSelectedFileName(file?.name ?? "");
    void persistStage("REVIEW_REQUIRED");
  }

  function handleUpload() {
    if (!selectedFileName) {
      return;
    }
    // Location mock just skips AI extraction and uploads directly as proof
    void persistStage("EVIDENCE_UPLOADED");
  }

  function handleContinue() {
    void persistStage("SUBMITTED");
  }

  function handleResolve() {
    void persistStage("RESOLVED");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Location conflict</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Continue case {caseRecord.caseNumber}
              </h2>
            </div>
            <Badge tone="warning">Location proof required</Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <p className="text-sm font-semibold">Location conflict detected</p>
            <p className="mt-2 text-sm leading-6">
              The challan was issued in {caseRecord.challan.location}, but your records indicate you were somewhere else.
            </p>
          </div>
          {isLoading ? <p className="mt-4 text-sm text-slate-600">Loading case state...</p> : null}
          {isSaving ? <p className="mt-4 text-sm text-slate-600">Saving case state...</p> : null}
          {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}

          <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Provide proof of location</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Upload a toll receipt, GPS log, parking ticket, or FASTag statement from {caseRecord.challan.date} showing your vehicle&apos;s alternative location.
            </p>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Choose document</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleFileChange}
                className="block w-full rounded-2xl border border-line px-4 py-3 text-sm text-slate-700 file:mr-4 file:rounded-xl file:border-0 file:bg-ink file:px-4 file:py-2 file:font-semibold file:text-white"
              />
            </label>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleUpload}
                disabled={!selectedFileName}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Upload proof
              </button>
              <p className="text-sm text-slate-600">
                {selectedFileName ? `Selected: ${selectedFileName}` : "No file selected yet."}
              </p>
            </div>
          </div>

          {stage === "EVIDENCE_UPLOADED" ? (
            <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-blue-950">
               <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Document attached</p>
                  <p className="mt-1 text-sm">{selectedFileName}</p>
                </div>
                <Badge tone="warning">Review before continuing</Badge>
              </div>
              <p className="mt-4 text-sm leading-6">{explanation}</p>
              
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
                >
                  Submit location dispute
                </button>
              </div>
            </div>
          ) : null}

          {stage === "SUBMITTED" ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="text-sm font-semibold">Dispute submitted</p>
              <p className="mt-2 text-sm leading-6">
                The proof of alternative location has been sent to the authority for review.
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleResolve}
                  className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
                >
                  (Mock) Simulate resolution
                </button>
              </div>
            </div>
          ) : null}

          {stage === "RESOLVED" ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="text-sm font-semibold">Case resolved</p>
              <p className="mt-2 text-sm leading-6">
                The authority confirmed the location conflict and has cancelled the challan.
              </p>
            </div>
          ) : null}
        </article>

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case timeline</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Location conflict flow
              </h2>
            </div>
            <Badge tone={stage === "RESOLVED" ? "success" : stage === "SUBMITTED" ? "neutral" : "warning"}>
              {stage === "RESOLVED" ? "Resolved" : stage === "SUBMITTED" ? "Under review" : "Needs action"}
            </Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            This flow demonstrates how a citizen can dispute a challan when their vehicle was provably elsewhere.
          </p>
          <div className="mt-6">
            <Timeline events={timeline} />
          </div>
        </article>
      </div>
    </section>
  );
}
