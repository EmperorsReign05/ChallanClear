import { CaseRecord, CaseState } from "@/lib/types";

type CaseStatePresentation = {
  badgeTone: "neutral" | "success" | "warning" | "danger";
  label: string;
  section: "needsAttention" | "inProgress" | "resolved";
};

const caseStatePresentation: Record<CaseState, CaseStatePresentation> = {
  DRAFT: {
    badgeTone: "neutral",
    label: "Draft",
    section: "inProgress"
  },
  SUBMITTED: {
    badgeTone: "warning",
    label: "Submitted",
    section: "inProgress"
  },
  EVIDENCE_RECEIVED: {
    badgeTone: "warning",
    label: "Evidence received",
    section: "inProgress"
  },
  FORWARDED: {
    badgeTone: "warning",
    label: "Forwarded",
    section: "inProgress"
  },
  UNDER_REVIEW: {
    badgeTone: "warning",
    label: "Authority review",
    section: "inProgress"
  },
  MORE_EVIDENCE_REQUIRED: {
    badgeTone: "danger",
    label: "Needs your action",
    section: "needsAttention"
  },
  RESOLVED: {
    badgeTone: "success",
    label: "Resolved",
    section: "resolved"
  },
  UPHELD: {
    badgeTone: "neutral",
    label: "Upheld",
    section: "resolved"
  },
  FOLLOW_UP_REQUIRED: {
    badgeTone: "danger",
    label: "Follow-up recommended",
    section: "needsAttention"
  },
  ESCALATION_REQUIRED: {
    badgeTone: "danger",
    label: "Needs escalation",
    section: "needsAttention"
  },
  CLOSED: {
    badgeTone: "success",
    label: "Closed",
    section: "resolved"
  }
};

export function getCaseStatePresentation(state: CaseState) {
  return caseStatePresentation[state];
}

export function groupCasesByAttention(cases: CaseRecord[]) {
  return {
    needsAttention: cases.filter(
      (entry) => getCaseStatePresentation(entry.state).section === "needsAttention"
    ),
    inProgress: cases.filter(
      (entry) => getCaseStatePresentation(entry.state).section === "inProgress"
    ),
    resolved: cases.filter(
      (entry) => getCaseStatePresentation(entry.state).section === "resolved"
    )
  };
}
