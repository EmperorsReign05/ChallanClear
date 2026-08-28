"use client";

import { ChangeEvent, useMemo, useState } from "react";

import { Badge } from "@/components/badge";
import { explainFinding, interpretCitizenDescription } from "@/lib/ai";
import { extractEvidence, draftDispute } from "@/app/actions/ai";
import { CaseRecord, DraftDispute, EvidenceExtraction, HeroCaseFlowStage } from "@/lib/types";

type HeroCaseWorkbenchProps = {
  heroCase: CaseRecord;
  stage: HeroCaseFlowStage;
  onStageChange: (stage: HeroCaseFlowStage) => void;
};

export function HeroCaseWorkbench({
  heroCase,
  stage,
  onStageChange
}: HeroCaseWorkbenchProps) {
  const finding = heroCase.findings[0];
  const [selectedFileName, setSelectedFileName] = useState("");
  const [extraction, setExtraction] = useState<EvidenceExtraction | null>(null);
  const [citizenDescription, setCitizenDescription] = useState(
    "My car is listed as a bus and this challan looks incorrect."
  );
  const [dispute, setDispute] = useState<DraftDispute | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);
  const [fileObject, setFileObject] = useState<File | null>(null);

  const issueSuggestions = useMemo(
    () => interpretCitizenDescription(citizenDescription),
    [citizenDescription]
  );

  const aiExplanation = useMemo(() => {
    if (!finding) {
      return "";
    }

    return explainFinding(finding, heroCase.challan, heroCase.vehicle, extraction ?? undefined);
  }, [extraction, finding, heroCase.challan, heroCase.vehicle]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setFileObject(file ?? null);
    setSelectedFileName(file?.name ?? "");
    setExtraction(null);
    setDispute(null);
  }

  async function handleAnalyzeDocument() {
    if (!selectedFileName || !fileObject) {
      return;
    }

    setIsAnalyzing(true);
    try {
      // 1. Upload file
      const formData = new FormData();
      formData.append("file", fileObject);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      
      // 2. Extract evidence using AI action
      const extracted = await extractEvidence(selectedFileName, heroCase.vehicle);
      setExtraction(extracted);
      onStageChange("REVIEW");
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleGenerateDraft() {
    if (!finding) {
      return;
    }

    setIsDrafting(true);
    try {
      const draft = await draftDispute(
        citizenDescription,
        finding,
        heroCase.challan,
        heroCase.vehicle,
        extraction ?? undefined
      );
      setDispute(draft);
      onStageChange("REVIEW");
    } catch (err) {
      console.error(err);
    } finally {
      setIsDrafting(false);
    }
  }

  return (
    <article className="rounded-[1.75rem] border border-line bg-white p-6 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">Let&apos;s prepare your grievance</p>
          <h2 className="mt-1 text-2xl font-semibold text-ink">
            Evidence should support a claim
          </h2>
        </div>
        <Badge>Interactive prototype</Badge>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
        <p className="text-sm font-semibold text-ink">What we found</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          The challan identifies the vehicle as a Bus, while the vehicle record identifies it as a Motor Car.
        </p>
      </div>

      <div className="mt-4 space-y-3">
        {heroCase.evidence.map((item) => (
          <article key={item.id} className="rounded-2xl border border-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">{item.name}</p>
                <p className="mt-1 text-sm text-slate-600">{item.reason}</p>
              </div>
              <Badge
                tone={
                  item.status === "uploaded"
                    ? "success"
                    : item.status === "recommended"
                      ? "warning"
                      : "neutral"
                }
              >
                {item.status === "uploaded"
                  ? "Ready"
                  : item.status === "recommended"
                    ? "Recommended"
                    : item.status === "missing"
                      ? "Missing"
                      : "Optional"}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-slate-700">
              <span className="font-semibold">Supports:</span> {item.supports}
            </p>
            {item.extractedValue ? (
              <p className="mt-2 text-sm text-slate-700">
                <span className="font-semibold">Available now:</span> {item.extractedValue}
              </p>
            ) : null}
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-line p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink">What could support your grievance?</p>
            <p className="mt-1 text-sm text-slate-600">
              Recommended because it directly supports the vehicle classification in the
              vehicle record.
            </p>
          </div>
          <Badge tone="warning">AI-assisted extraction</Badge>
        </div>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Choose a file</span>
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
            onClick={handleAnalyzeDocument}
            disabled={!selectedFileName || isAnalyzing}
            className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {isAnalyzing ? "Analyzing..." : "Analyze with AI"}
          </button>
          <p className="text-sm text-slate-600">
            {selectedFileName ? `Selected: ${selectedFileName}` : "No file selected yet."}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
        <p className="text-sm font-semibold">Evidence coverage</p>
        <div className="mt-3 space-y-3">
           <div>
              <p className="text-xs uppercase tracking-wide text-emerald-700 font-semibold">Claim</p>
              <p className="font-medium">Vehicle is a Motor Car.</p>
           </div>
           <div>
              <p className="text-xs uppercase tracking-wide text-emerald-700 font-semibold">Supported by</p>
              <p className="font-medium">Vehicle record &rarr; Motor Car ✓</p>
              {extraction && <p className="font-medium mt-1">RC &rarr; {extraction.vehicleClass} ✓</p>}
           </div>
           <div>
              <p className="text-xs uppercase tracking-wide text-emerald-700 font-semibold">Conflicts with</p>
              <p className="font-medium">Challan &rarr; Bus ✕</p>
           </div>
           <p className="mt-3 text-sm leading-6 font-semibold">
              Evidence supports the reported mismatch.
           </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-4">
        <p className="text-sm font-semibold text-ink">Tell us what happened</p>
        <p className="mt-1 text-sm text-slate-600">
          You do not need to know the official grievance category before starting.
        </p>
        <textarea
          value={citizenDescription}
          onChange={(event) => setCitizenDescription(event.target.value)}
          rows={4}
          className="mt-4 w-full rounded-2xl border border-line px-4 py-3 text-sm text-ink outline-none transition focus:border-blue-500"
          placeholder="Describe the problem in your own words..."
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {issueSuggestions.map((item) => (
            <Badge key={item.issue} tone={item.confidence === "high" ? "danger" : "warning"}>
              {item.issue}
            </Badge>
          ))}
        </div>
      </div>

      {extraction ? (
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-blue-950">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">AI extracted</p>
              <p className="mt-1 text-sm">AI extracted this information from your uploaded document.</p>
            </div>
            <Badge tone="warning">Review before use</Badge>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1 block font-medium">Vehicle number</span>
              <input
                value={extraction.vehicleNumber ?? ""}
                onChange={(event) =>
                  setExtraction((current) =>
                    current ? { ...current, vehicleNumber: event.target.value } : current
                  )
                }
                className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-ink"
              />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium">Vehicle class</span>
              <input
                value={extraction.vehicleClass ?? ""}
                onChange={(event) =>
                  setExtraction((current) =>
                    current ? { ...current, vehicleClass: event.target.value } : current
                  )
                }
                className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-ink"
              />
            </label>
            <label className="text-sm sm:col-span-2">
              <span className="mb-1 block font-medium">Model</span>
              <input
                value={extraction.model ?? ""}
                onChange={(event) =>
                  setExtraction((current) =>
                    current ? { ...current, model: event.target.value } : current
                  )
                }
                className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-ink"
              />
            </label>
          </div>
          <p className="mt-4 text-sm leading-6">{aiExplanation}</p>
        </div>
      ) : null}

      <div className="mt-6 rounded-2xl border border-line bg-slate-900 p-4 text-white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">Generate structured grievance</p>
            <p className="mt-1 text-sm text-slate-300">
              The application structures the facts. AI helps draft the requested action.
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerateDraft}
            disabled={isDrafting}
            className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-50"
          >
            {isDrafting ? "Drafting..." : "Generate draft"}
          </button>
        </div>
      </div>

      {dispute ? (
        <div className="mt-6 rounded-2xl border border-line p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">Review before submitting</p>
              <p className="mt-1 text-sm text-slate-600">
                Review and edit the structured fields before submission.
              </p>
            </div>
            <Badge tone="success">Citizen review required</Badge>
          </div>
          
          <label className="mt-4 block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Issue</span>
            <input
              value={dispute.issue}
              onChange={(event) =>
                setDispute((current) =>
                  current ? { ...current, issue: event.target.value } : current
                )
              }
              className="w-full rounded-xl border border-line px-3 py-2 text-ink"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="mb-1 block font-medium text-slate-700">What happened</span>
            <textarea
              value={dispute.whatHappened}
              onChange={(event) =>
                setDispute((current) =>
                  current ? { ...current, whatHappened: event.target.value } : current
                )
              }
              rows={2}
              className="w-full rounded-xl border border-line px-3 py-2 text-ink"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="mb-1 block font-medium text-slate-700">What the records show</span>
            <textarea
              value={dispute.whatRecordsShow}
              onChange={(event) =>
                setDispute((current) =>
                  current ? { ...current, whatRecordsShow: event.target.value } : current
                )
              }
              rows={2}
              className="w-full rounded-xl border border-line px-3 py-2 text-ink"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Evidence attached</span>
            <input
              value={dispute.evidenceAttached}
              onChange={(event) =>
                setDispute((current) =>
                  current ? { ...current, evidenceAttached: event.target.value } : current
                )
              }
              className="w-full rounded-xl border border-line px-3 py-2 text-ink"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Requested action</span>
            <textarea
              value={dispute.requestedAction}
              onChange={(event) =>
                setDispute((current) =>
                  current ? { ...current, requestedAction: event.target.value } : current
                )
              }
              rows={3}
              className="w-full rounded-xl border border-line px-3 py-2 text-ink"
            />
          </label>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Review the wording carefully before sending it into the case timeline.
            </p>
            <button
              type="button"
              onClick={() => onStageChange("SUBMITTED")}
              className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-white"
            >
              Submit grievance
            </button>
          </div>
        </div>
      ) : null}

      {stage === "SUBMITTED" ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <p className="text-sm font-semibold">Case submitted</p>
          <p className="mt-2 text-sm leading-6">
            Your dispute draft, supporting explanation, and attached evidence are ready
            for the synthetic authority workflow.
          </p>
        </div>
      ) : null}
    </article>
  );
}
