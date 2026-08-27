"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/badge";
import { Timeline } from "@/components/timeline";
import { explainFinding } from "@/lib/ai";
import { extractEvidence } from "@/app/actions/ai";
import { getMoreEvidenceTimeline } from "@/lib/more-evidence-flow";
import {
  CaseFlowState,
  CaseRecord,
  EvidenceExtraction,
  MoreEvidenceFlowStage
} from "@/lib/types";

type MoreEvidencePanelProps = {
  caseRecord: CaseRecord;
};

export function MoreEvidencePanel({ caseRecord }: MoreEvidencePanelProps) {
  const [stage, setStage] = useState<MoreEvidenceFlowStage>("REQUESTED");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [extraction, setExtraction] = useState<EvidenceExtraction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [error, setError] = useState("");

  const finding = caseRecord.findings[0];
  const timeline = useMemo(() => getMoreEvidenceTimeline(stage), [stage]);
  const explanation = finding
    ? explainFinding(finding, caseRecord.challan, caseRecord.vehicle, extraction ?? undefined)
    : "The authority requested additional evidence before it can continue reviewing the mismatch.";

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

        if (!cancelled && flow.kind === "moreEvidence") {
          setStage(flow.stage as MoreEvidenceFlowStage);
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

  async function persistStage(nextStage: MoreEvidenceFlowStage) {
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
    setFileObject(file ?? null);
    setSelectedFileName(file?.name ?? "");
    setExtraction(null);
    void persistStage("REQUESTED");
  }

  async function handleAnalyze() {
    if (!selectedFileName || !fileObject) {
      return;
    }

    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append("file", fileObject);
      await fetch("/api/upload", { method: "POST", body: formData });

      const extracted = await extractEvidence(selectedFileName, caseRecord.vehicle);
      setExtraction(extracted);
      void persistStage("UPLOADED");
    } catch (err) {
      console.error(err);
      setError("Failed to analyze document.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleContinue() {
    void persistStage("RESUBMITTED");
  }

  function handleReturnToReview() {
    void persistStage("BACK_IN_REVIEW");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">More evidence requested</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Continue case {caseRecord.caseNumber}
              </h2>
            </div>
            <Badge tone="danger">Needs your action</Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <p className="text-sm font-semibold">Why the authority asked for more evidence</p>
            <p className="mt-2 text-sm leading-6">
              The authority needs a Registration Certificate before it can finish reviewing the
              vehicle-class mismatch in this synthetic case.
            </p>
          </div>
          {isLoading ? <p className="mt-4 text-sm text-slate-600">Loading case state...</p> : null}
          {isSaving ? <p className="mt-4 text-sm text-slate-600">Saving case state...</p> : null}
          {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}

          <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Requested document</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Upload your RC because it directly supports the vehicle classification recorded in
              the vehicle record.
            </p>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Choose RC</span>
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
                onClick={handleAnalyze}
                disabled={!selectedFileName || isAnalyzing}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze RC with AI"}
              </button>
              <p className="text-sm text-slate-600">
                {selectedFileName ? `Selected: ${selectedFileName}` : "No file selected yet."}
              </p>
            </div>
          </div>

          {extraction ? (
            <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-blue-950">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">AI extracted</p>
                  <p className="mt-1 text-sm">{extraction.sourceLabel}.</p>
                </div>
                <Badge tone="warning">Review before continuing</Badge>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-3 text-sm">
                  <p className="font-medium text-slate-700">Vehicle number</p>
                  <p className="mt-1 text-ink">{extraction.vehicleNumber}</p>
                </div>
                <div className="rounded-xl bg-white p-3 text-sm">
                  <p className="font-medium text-slate-700">Vehicle class</p>
                  <p className="mt-1 text-ink">{extraction.vehicleClass}</p>
                </div>
                <div className="rounded-xl bg-white p-3 text-sm sm:col-span-2">
                  <p className="font-medium text-slate-700">Model</p>
                  <p className="mt-1 text-ink">{extraction.model}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6">{explanation}</p>
            </div>
          ) : null}

          {stage === "UPLOADED" ? (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
              >
                Continue case review
              </button>
            </div>
          ) : null}

          {stage === "RESUBMITTED" ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="text-sm font-semibold">Evidence added to case</p>
              <p className="mt-2 text-sm leading-6">
                The requested RC has been added to the synthetic case bundle and is ready to go
                back to the authority.
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleReturnToReview}
                  className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
                >
                  Return case to review
                </button>
              </div>
            </div>
          ) : null}

          {stage === "BACK_IN_REVIEW" ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="text-sm font-semibold">Case back in review</p>
              <p className="mt-2 text-sm leading-6">
                The authority has the requested RC and the case is no longer blocked on missing
                evidence.
              </p>
            </div>
          ) : null}
        </article>

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case timeline</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Evidence continuation
              </h2>
            </div>
            <Badge tone={stage === "BACK_IN_REVIEW" ? "success" : "warning"}>
              {stage === "BACK_IN_REVIEW" ? "Back in review" : "Needs action"}
            </Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            This flow shows how ChallanClear continues helping after the authority asks for more
            evidence, instead of leaving the citizen with a dead-end status.
          </p>
          <div className="mt-6">
            <Timeline events={timeline} />
          </div>
        </article>
      </div>
    </section>
  );
}
