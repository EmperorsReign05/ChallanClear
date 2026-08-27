"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/badge";
import { Timeline } from "@/components/timeline";
import { explainFinding } from "@/lib/ai";
import { extractEvidence } from "@/app/actions/ai";
import { getWrongVehicleTimeline } from "@/lib/wrong-vehicle-flow";
import {
  CaseFlowState,
  CaseRecord,
  EvidenceExtraction,
  WrongVehicleFlowStage
} from "@/lib/types";

type WrongVehiclePanelProps = {
  caseRecord: CaseRecord;
};

export function WrongVehiclePanel({ caseRecord }: WrongVehiclePanelProps) {
  const [stage, setStage] = useState<WrongVehicleFlowStage>("REVIEW_REQUIRED");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [extraction, setExtraction] = useState<EvidenceExtraction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [error, setError] = useState("");

  const finding = caseRecord.findings[0];
  const timeline = useMemo(() => getWrongVehicleTimeline(stage), [stage]);
  const explanation = finding
    ? explainFinding(finding, caseRecord.challan, caseRecord.vehicle, extraction ?? undefined)
    : "A mismatch between the vehicle in the challan image and the government record was detected.";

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

        if (!cancelled && flow.kind === "wrongVehicle") {
          setStage(flow.stage as WrongVehicleFlowStage);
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

  async function persistStage(nextStage: WrongVehicleFlowStage) {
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
    void persistStage("REVIEW_REQUIRED");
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
      void persistStage("EVIDENCE_UPLOADED");
    } catch (err) {
      console.error(err);
      setError("Failed to analyze document.");
    } finally {
      setIsAnalyzing(false);
    }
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
              <p className="text-sm font-medium text-slate-600">Wrong vehicle detected</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Continue case {caseRecord.caseNumber}
              </h2>
            </div>
            <Badge tone="danger">Needs your action</Badge>
          </div>

          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-950">
            <p className="text-sm font-semibold">Mismatch detected in evidence</p>
            <p className="mt-2 text-sm leading-6">
              The number plate visible in the challan image does not seem to match the
              vehicle expected for this case. Upload clearer evidence to clarify.
            </p>
          </div>
          {isLoading ? <p className="mt-4 text-sm text-slate-600">Loading case state...</p> : null}
          {isSaving ? <p className="mt-4 text-sm text-slate-600">Saving case state...</p> : null}
          {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}

          <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Provide clearer evidence</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Upload a clear photo of your vehicle or RC to prove your registration details.
            </p>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Choose evidence</span>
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
                {isAnalyzing ? "Analyzing..." : "Analyze evidence with AI"}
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
              </div>
              <p className="mt-4 text-sm leading-6">{explanation}</p>
            </div>
          ) : null}

          {stage === "EVIDENCE_UPLOADED" ? (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
              >
                Submit dispute
              </button>
            </div>
          ) : null}

          {stage === "SUBMITTED" ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="text-sm font-semibold">Dispute submitted</p>
              <p className="mt-2 text-sm leading-6">
                The evidence clarifying the vehicle identity has been sent to the authority for review.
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
                The authority confirmed the wrong vehicle was cited and has closed the case.
              </p>
            </div>
          ) : null}
        </article>

        <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Case timeline</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                Wrong vehicle flow
              </h2>
            </div>
            <Badge tone={stage === "RESOLVED" ? "success" : stage === "SUBMITTED" ? "neutral" : "warning"}>
              {stage === "RESOLVED" ? "Resolved" : stage === "SUBMITTED" ? "Under review" : "Needs action"}
            </Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            This flow demonstrates how a citizen can clarify a wrong-vehicle citation by submitting clearer evidence.
          </p>
          <div className="mt-6">
            <Timeline events={timeline} />
          </div>
        </article>
      </div>
    </section>
  );
}
