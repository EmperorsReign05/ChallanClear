import { CaseFlowState } from "@/lib/types";

const initialFlowState: Record<string, CaseFlowState> = {
  "CC-28491": {
    caseNumber: "CC-28491",
    kind: "hero",
    stage: "BUILDING",
    updatedAt: "2026-08-24T10:00:00+05:30"
  },
  "CC-39102": {
    caseNumber: "CC-39102",
    kind: "moreEvidence",
    stage: "REQUESTED",
    updatedAt: "2026-08-24T10:05:00+05:30"
  }
};

const flowStore = new Map<string, CaseFlowState>(
  Object.values(initialFlowState).map((entry) => [entry.caseNumber, entry])
);

export function getCaseFlowState(caseNumber: string) {
  return flowStore.get(caseNumber) ?? null;
}

export function updateCaseFlowState(caseNumber: string, stage: CaseFlowState["stage"]) {
  const current = flowStore.get(caseNumber);

  if (!current) {
    return null;
  }

  const next: CaseFlowState = {
    ...current,
    stage,
    updatedAt: "2026-08-24T10:15:00+05:30"
  };

  flowStore.set(caseNumber, next);
  return next;
}
