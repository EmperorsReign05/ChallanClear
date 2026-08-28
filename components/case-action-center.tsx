"use client";

import { useState } from "react";
import { CaseRecord } from "@/lib/types";
import { Badge } from "@/components/badge";
import { draftFollowUp } from "@/app/actions/ai";
import { sendFollowUp } from "@/app/actions/support";

type CaseActionCenterProps = {
  caseRecord: CaseRecord;
};

export function CaseActionCenter({ caseRecord }: CaseActionCenterProps) {
  const [isDrafting, setIsDrafting] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [followUpMessage, setFollowUpMessage] = useState("");
  const [showDraft, setShowDraft] = useState(false);
  const [error, setError] = useState("");

  const needsFollowUp =
    caseRecord.state === "FOLLOW_UP_REQUIRED" ||
    ((caseRecord.state === "UNDER_REVIEW" || caseRecord.state === "FORWARDED") &&
      (caseRecord.ageInDays || 0) >= 7);

  const isActionRequired = caseRecord.state === "MORE_EVIDENCE_REQUIRED";
  const isResolved =
    caseRecord.state === "RESOLVED" ||
    caseRecord.state === "UPHELD" ||
    caseRecord.state === "CLOSED";

  async function handlePrepareFollowUp() {
    setIsDrafting(true);
    setError("");
    try {
      const draft = await draftFollowUp(caseRecord);
      setFollowUpMessage(draft.message);
      setShowDraft(true);
    } catch (err) {
      setError("Failed to draft follow-up. Please try again.");
    } finally {
      setIsDrafting(false);
    }
  }

  async function handleSendFollowUp() {
    setIsSending(true);
    setError("");
    try {
      const res = await sendFollowUp(caseRecord.caseNumber, { message: followUpMessage });
      if (!res.success) throw new Error(res.error);
      setShowDraft(false);
    } catch (err) {
      setError("Failed to send follow-up. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  if (caseRecord.state === "DRAFT" || caseRecord.state === "BUILDING" as any) {
    return (
      <article className="rounded-2xl border border-line bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-ink">What do I need to do?</h2>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-semibold text-amber-900">Prepare your grievance</p>
          <p className="mt-1 text-sm text-amber-900 leading-6">
            Review the findings and build your case below before submitting.
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-2xl border border-line bg-white p-6 shadow-sm mb-6">
      <h2 className="text-xl font-bold text-ink">What do I need to do?</h2>

      {isResolved ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Nothing right now.</span>
            <Badge tone="success">Closed</Badge>
          </div>
          <p className="mt-2 text-sm leading-6">
            Your case has been resolved and closed.
          </p>
        </div>
      ) : isActionRequired ? (
        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Action required</span>
            <Badge tone="danger">Waiting on you</Badge>
          </div>
          <p className="mt-2 text-sm leading-6">
            The authority requested additional evidence to continue your grievance.
            Please scroll down to upload the requested documents.
          </p>
        </div>
      ) : needsFollowUp ? (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <div className="flex items-center gap-2">
            <span className="font-semibold">No movement detected</span>
            <Badge tone="warning">{`${caseRecord.ageInDays || 0} days dormant`}</Badge>
          </div>
          <p className="mt-2 text-sm leading-6">
            Your case has not changed in several days. We can prepare a follow-up using the information already in your case.
          </p>
          {!showDraft ? (
            <button
              onClick={handlePrepareFollowUp}
              disabled={isDrafting}
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:opacity-50"
            >
              {isDrafting ? "Drafting..." : "Prepare follow-up →"}
            </button>
          ) : (
            <div className="mt-4 rounded-xl border border-amber-200 bg-white p-4">
              <label className="text-sm font-semibold text-slate-700">
                Review follow-up message
              </label>
              <textarea
                value={followUpMessage}
                onChange={(e) => setFollowUpMessage(e.target.value)}
                rows={3}
                className="mt-2 w-full rounded-lg border border-line p-3 text-sm text-ink focus:border-amber-500 focus:outline-none"
              />
              <div className="mt-3 flex items-center justify-between">
                <button
                  onClick={() => setShowDraft(false)}
                  className="text-sm font-medium text-slate-600 hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendFollowUp}
                  disabled={isSending}
                  className="inline-flex items-center justify-center rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                  {isSending ? "Sending..." : "Submit follow-up"}
                </button>
              </div>
            </div>
          )}
          {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-900">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Nothing required right now</span>
            <Badge tone="neutral">Waiting on authority</Badge>
          </div>
          <p className="mt-2 text-sm leading-6">
            Your case is currently under review by the authority. We will notify you if any action is needed.
          </p>
        </div>
      )}
    </article>
  );
}
